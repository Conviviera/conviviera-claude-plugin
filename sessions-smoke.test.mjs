// Run with PLUGIN_ROOT pointing at the plugin. All HTTP requests are simulated.
import assert from 'node:assert/strict';
import test from 'node:test';

const origin = 'https://claude.ai';
const issuer = 'https://connect.conviviera.com';
const endpoint = issuer + '/mcp/sessions';
const metadata = issuer + '/.well-known/oauth-protected-resource/mcp/sessions';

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
