// Run from the maintainer checkout with PLUGIN_ROOT pointing to the plugin under test.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

if (!process.env.PLUGIN_ROOT) throw new Error('Set PLUGIN_ROOT to the plugin checkout.');
const root = resolve(process.env.PLUGIN_ROOT);
const read = path => readFileSync(join(root, path), 'utf8');
const json = path => JSON.parse(read(path));
const endpoint = 'https://connect.conviviera.com/mcp/sessions';
const issuer = new URL(endpoint).origin;
const skills = { save: 'conviviera_save_session', resume: 'conviviera_recall_sessions' };

function inventory(directory = '') {
  const files = [];
  for (const entry of readdirSync(join(root, directory), { withFileTypes: true })) {
    if (!directory && entry.name === '.git') continue;
    const path = directory ? `${directory}/${entry.name}` : entry.name;
    assert.ok(!entry.isSymbolicLink(), `Unexpected link: ${path}`);
    if (entry.isDirectory()) files.push(...inventory(path));
    else {
      assert.ok(entry.isFile(), `Unexpected file type: ${path}`);
      files.push(path);
    }
  }
  return files.sort();
}

const expected = [
  '.claude-plugin/marketplace.json', '.claude-plugin/plugin.json', '.mcp.json',
  '.github/workflows/claude-audit.yml', '.github/workflows/claude-review.yml',
  '.github/workflows/validate.yml', '.gitignore', 'CHANGELOG.md', 'LICENSE', 'README.md', 'SECURITY.md',
  ...Object.keys(skills).map(name => `skills/${name}/SKILL.md`),
];
assert.deepEqual(inventory(), expected.sort(), 'Only reviewed files may enter the directory package.');
assert.deepEqual(json('.mcp.json'), { mcpServers: { conviviera: { type: 'http', url: endpoint } } });

const plugin = json('.claude-plugin/plugin.json');
const market = json('.claude-plugin/marketplace.json');
const [entry] = market.plugins;
assert.equal(market.plugins.length, 1);
assert.equal(market.name, 'conviviera');
assert.equal(plugin.name, 'conviviera');
assert.equal(entry.name, plugin.name);
assert.equal(entry.source, './');
assert.match(plugin.version, /^3\.\d+\.\d+$/);
assert.equal(market.metadata.version, plugin.version);
assert.equal(entry.version, plugin.version);
assert.equal(entry.description, plugin.description);
const sharedFields = ['name', 'description', 'version', 'author', 'homepage', 'repository', 'license', 'keywords'];
function onlyFields(object, allowed) {
  for (const key of Object.keys(object)) assert.ok(allowed.includes(key), `Unexpected manifest field: ${key}`);
}
onlyFields(plugin, [...sharedFields, 'displayName', 'privacyPolicyUrl', 'documentationUrl', 'termsOfServiceUrl', 'supportUrl']);
onlyFields(market, ['$schema', 'name', 'owner', 'metadata', 'plugins']);
onlyFields(entry, [...sharedFields, 'source', 'category', 'tags']);

for (const [name, tool] of Object.entries(skills)) {
  const skill = read(`skills/${name}/SKILL.md`);
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(skill);
  assert.ok(frontmatter, `${name} needs skill frontmatter`);
  assert.match(frontmatter[1], new RegExp(`^name: ${name}\\s*$`, 'm'));
  assert.doesNotMatch(frontmatter[1], /^(?:allowed-tools|hooks|context|agent):/m);
  const references = [...new Set(skill.match(/conviviera_[a-z][a-z_]+/g) ?? [])];
  assert.deepEqual(references, [tool], `${name} should call only its own session tool`);
  assert.doesNotMatch(skill, /https?:\/\/|\b(?:Bash|WebFetch)\s*\(/i, 'Keep the skill inside its own connector.');
}
const save = read('skills/save/SKILL.md');
assert.match(save, /\bretry_key\b/);
assert.match(save, /exact note[^.!?]*current request/i, 'Save requires a member-supplied note.');
assert.match(save, /never compose[^.!?]*history[^.!?]*files/i, 'Save must not extract a note from Claude history or files.');
assert.match(save, /ask[^\n]*exact note/i, 'A request without note text must prompt for it.');
assert.match(read('skills/resume/SKILL.md'), /\bref\b/i);
console.log('Passed sessions package, manifest, connector and skill checks.');

if (process.env.SMOKE_LIVE === '1') {
  // This opt-in check uses only public metadata and an unauthenticated initialization.
  const metadataURL = issuer + '/.well-known/oauth-protected-resource/mcp/sessions';
  const options = { redirect: 'error', signal: AbortSignal.timeout(15000) };
  const meta = await fetch(metadataURL, options);
  assert.equal(meta.status, 200, 'Sessions discovery is unavailable on this deployment.');
  const resource = await meta.json();
  assert.equal(resource.resource, endpoint);
  assert.ok(resource.authorization_servers?.includes(issuer));
  assert.deepEqual(resource.scopes_supported, ['convi:sessions:write']);
  const response = await fetch(endpoint, {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {
      protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'conviviera-plugin-smoke', version: plugin.version },
    } }),
  });
  assert.equal(response.status, 401);
  const challenge = response.headers.get('www-authenticate') ?? '';
  assert.match(challenge, /^Bearer\s/i);
  assert.ok(challenge.includes(`resource_metadata="${metadataURL}"`));
  console.log('Passed deployed sessions discovery and OAuth challenge checks.');
}
