// Run with PLUGIN_ROOT pointing at the plugin. All HTTP requests are simulated.
import assert from 'node:assert/strict';
import { appendFileSync, cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import test from 'node:test';

const origin = 'https://claude.ai';
const issuer = 'https://connect.conviviera.com';
const endpoint = issuer + '/mcp/sessions';
const metadata = issuer + '/.well-known/oauth-protected-resource/mcp/sessions';

for (const text of ['Type /mcp.', 'Run `claude /mcp`.', 'Use `save`/`resume`.', 'Like login2.php.', 'Like my_login.php.', 'At conviviera.com.', '[Help](page)', '[help]: page']) {
  test(`a skill may not say: ${text}`, async t => {
    const plugin = process.env.PLUGIN_ROOT;
    const copy = mkdtempSync(join(tmpdir(), 'plugin-check-'));
    t.after(() => {
      process.env.PLUGIN_ROOT = plugin;
      rmSync(copy, { recursive: true, force: true });
    });
    cpSync(plugin, copy, { recursive: true, filter: path => basename(path) !== '.git' });
    appendFileSync(join(copy, 'skills/save/SKILL.md'), `\n${text}\n`);
    process.env.PLUGIN_ROOT = copy;
    await assert.rejects(import(`./sessions-smoke.mjs?text=${encodeURIComponent(text)}`), /the directory may refuse them/);
  });
}

// The owner's rules of 28 December 2026: one title rule for both apps, and automatic saving is not advertised.
for (const [name, file, text, failure] of [
  ['a skill may not bring back the fixed reply for a missing title', 'skills/save/SKILL.md', 'Ask for \u201cSave as [exact chat title]\u201d.', /no longer split by app/],
  ['the README may not promote automatic saving', 'README.md', 'Turn on **Automatically save important conversations** and Claude saves for you.', /not tested in Claude/],
  ['the changelog may not promote automatic saving', 'CHANGELOG.md', 'Claude now sends automatic notes.', /not tested in Claude/],
  ['a skill description may not mention automatic saving', 'skills/resume/SKILL.md', null, /must not advertise automatic saving/],
  ['the changelog may not say Claude saves automatically', 'CHANGELOG.md', '- Claude now saves automatically at each important decision.', /not tested in Claude/],
  ['the README may not promote a note with no preview', 'README.md', 'Claude can also save important decisions on its own, with no preview.', /not tested in Claude/],
  ['the security policy may not say automatic saving is proven', 'SECURITY.md', 'Automatic saving is proven in Claude.', /not tested in Claude/],
  ['a line that says not tested may not also say proven', 'SECURITY.md', 'Automatic saving is not tested in Claude Code, but it is proven in the Claude app.', /must not say automatic saving is proven/],
  ['the security policy may not speak of turned on automatic notes', 'SECURITY.md', 'The person turned on automatic notes, which is not tested in Claude.', /must not promote automatic saving/],
]) {
  test(name, async t => {
    const plugin = process.env.PLUGIN_ROOT;
    const copy = mkdtempSync(join(tmpdir(), 'plugin-check-'));
    t.after(() => {
      process.env.PLUGIN_ROOT = plugin;
      rmSync(copy, { recursive: true, force: true });
    });
    cpSync(plugin, copy, { recursive: true, filter: path => basename(path) !== '.git' });
    const target = join(copy, file);
    if (text) appendFileSync(target, `\n${text}\n`);
    else writeFileSync(target, readFileSync(target, 'utf8').replace(/^description: /m, 'description: Saves automatically. '));
    process.env.PLUGIN_ROOT = copy;
    await assert.rejects(import(`./sessions-smoke.mjs?rule=${encodeURIComponent(name)}`), failure);
  });
}

for (const [scenario, headers, failure] of [
  ['exposed challenge', { 'Access-Control-Expose-Headers': 'Retry-After, WWW-Authenticate' }],
  ['missing expose header', {}, /must expose WWW-Authenticate/],
  ['unrelated exposed header', { 'Access-Control-Expose-Headers': 'X-WWW-Authenticate' }, /must expose WWW-Authenticate/],
  ['wrong origin', { 'Access-Control-Allow-Origin': issuer, 'Access-Control-Expose-Headers': 'WWW-Authenticate' }, /must allow the Claude origin/],
]) {
  test(scenario, async t => {
    const calls = [];
    t.mock.method(globalThis, 'fetch', async (url, options) => {
      const method = options.method ?? 'GET';
      calls.push(method);
      if (method === 'GET') {
        assert.equal(url, metadata);
        return Response.json({ resource: endpoint, authorization_servers: [issuer], scopes_supported: ['convi:sessions:write'] });
      }
      assert.equal(url, endpoint);
      assert.equal(new Headers(options.headers).get('origin'), origin);
      if (method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Authorization, Content-Type, MCP-Protocol-Version',
        } });
      }
      assert.equal(method, 'POST');
      assert.equal(JSON.parse(options.body).method, 'initialize');
      return new Response(null, { status: 401, headers: {
        'Access-Control-Allow-Origin': origin,
        'WWW-Authenticate': `Bearer resource_metadata="${metadata}"`,
        ...headers,
      } });
    });
    const previous = process.env.SMOKE_LIVE;
    t.after(() => {
      if (previous === undefined) delete process.env.SMOKE_LIVE;
      else process.env.SMOKE_LIVE = previous;
    });
    process.env.SMOKE_LIVE = '1';
    // A separate module instance exercises the entire check for each response.
    const run = import(`./sessions-smoke.mjs?case=${encodeURIComponent(scenario)}`);
    if (failure) await assert.rejects(run, failure);
    else await run;
    assert.deepEqual(calls, ['GET', 'OPTIONS', 'POST']);
  });
}
