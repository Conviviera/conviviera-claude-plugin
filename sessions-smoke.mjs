// Run from the maintainer checkout with PLUGIN_ROOT pointing to the plugin under test.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { crc32, inflateSync } from 'node:zlib';

if (!process.env.PLUGIN_ROOT) throw new Error('Set PLUGIN_ROOT to the plugin checkout.');
const root = resolve(process.env.PLUGIN_ROOT);
const read = path => readFileSync(join(root, path), 'utf8');
const json = path => JSON.parse(read(path));
const endpoint = 'https://connect.conviviera.com/mcp/sessions';
const issuer = new URL(endpoint).origin;
const skills = { save: 'conviviera_save_session', resume: 'conviviera_recall_sessions' };

function inventory(base, directory = '') {
  const files = [];
  for (const entry of readdirSync(join(base, directory), { withFileTypes: true })) {
    if (!directory && entry.name === '.git') continue;
    const path = directory ? `${directory}/${entry.name}` : entry.name;
    assert.ok(!entry.isSymbolicLink(), `Unexpected link: ${path}`);
    if (entry.isDirectory()) files.push(...inventory(base, path));
    else {
      assert.ok(entry.isFile(), `Unexpected file type: ${path}`);
      files.push(path);
    }
  }
  return files.sort();
}

const directoryFiles = [
  '.claude-plugin/marketplace.json', '.claude-plugin/plugin.json', '.mcp.json',
  'LICENSE', 'README.md', 'assets/icon.png',
  ...Object.keys(skills).map(name => `skills/${name}/SKILL.md`),
];
const expected = [
  ...directoryFiles, '.github/workflows/claude-audit.yml', '.github/workflows/claude-review.yml',
  '.github/workflows/validate.yml', '.gitignore', 'CHANGELOG.md', 'SECURITY.md',
];
assert.deepEqual(inventory(root), expected.sort(), 'Unexpected files in the marketplace checkout.');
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
onlyFields(plugin, [...sharedFields, 'displayName', 'privacyPolicyUrl', 'documentationUrl', 'termsOfServiceUrl', 'supportUrl', 'icon']);
// The directory listing icon matches Conviviera in ChatGPT. The directory inspects images, so ship one
// complete, plain PNG: valid checksums, no metadata and nothing after the end marker.
assert.equal(plugin.icon, './assets/icon.png');
const icon = readFileSync(join(root, 'assets/icon.png'));
assert.equal(icon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'The icon must be a PNG.');
const chunks = [];
for (let at = 8; at < icon.length;) {
  const end = at + 12 + icon.readUInt32BE(at);
  assert.ok(end <= icon.length, 'The icon PNG is cut short.');
  assert.equal(crc32(icon.subarray(at + 4, end - 4)), icon.readUInt32BE(end - 4), 'The icon PNG is damaged.');
  chunks.push({ type: icon.toString('latin1', at + 4, at + 8), data: icon.subarray(at + 8, end - 4) });
  at = end;
}
assert.match(chunks.map(chunk => chunk.type).join(' '), /^IHDR(?: IDAT)+ IEND$/, 'Keep the icon PNG plain.');
const header = chunks[0].data;
assert.deepEqual([header.readUInt32BE(0), header.readUInt32BE(4)], [512, 512], 'The icon must be 512 by 512.');
assert.deepEqual([...header.subarray(8)], [8, 2, 0, 0, 0], 'Use 8-bit RGB without transparency.');
const pixels = inflateSync(Buffer.concat(chunks.filter(chunk => chunk.type === 'IDAT').map(chunk => chunk.data)));
assert.equal(pixels.length, 512 * (1 + 512 * 3), 'The icon PNG is incomplete.');
assert.equal(pixels.toString('hex', 1, 4), '214e34', 'Use the Conviviera brand colour.');
// Naming a bundled image in text can hold a version for review. Only plugin.json may name it.
for (const path of expected.filter(path => path.endsWith('.md'))) {
  assert.doesNotMatch(read(path), /icon\.(?:png|svg)/i, `${path} should not name the listing icon.`);
}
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

// The publisher scans the repository root. Compare its distribution branch to the tested source.
if (process.env.DIRECTORY_ROOT) {
  const directory = resolve(process.env.DIRECTORY_ROOT);
  const shipped = path => readFileSync(join(directory, path), 'utf8');
  assert.deepEqual(inventory(directory), directoryFiles.sort(), 'Only end-user files belong in the directory plugin.');
  for (const path of ['LICENSE', '.mcp.json', ...Object.keys(skills).map(name => `skills/${name}/SKILL.md`)]) {
    assert.equal(shipped(path).replaceAll('\r\n', '\n'), read(path).replaceAll('\r\n', '\n'), `Changed ${path}`);
  }
  assert.ok(readFileSync(join(directory, 'assets/icon.png')).equals(icon), 'Changed assets/icon.png');
  // Both listings send a newcomer to the setup page, where an account starts. The guide is the documentation.
  assert.equal(plugin.homepage, 'https://conviviera.com/connect/?app=claude');
  assert.equal(entry.homepage, plugin.homepage);
  assert.equal(plugin.documentationUrl, 'https://conviviera.com/guides/claude/');
  assert.deepEqual(JSON.parse(shipped('.claude-plugin/plugin.json')), plugin);
  assert.deepEqual(JSON.parse(shipped('.claude-plugin/marketplace.json')), market);
  const description = shipped('README.md');
  assert.ok(description.trim().split(/\s+/).length >= 40, 'Directory listing requires a description.');
  assert.doesNotMatch(description, /https?:\/\/|\x60\x60\x60|\/conviviera:/i, 'Use plain-language examples in the listing.');
  console.log('Passed directory inventory, listing, and source comparison.');
}

if (process.env.SMOKE_LIVE === '1') {
  // Public discovery, browser preflight, and unauthenticated initialization only.
  const metadataURL = issuer + '/.well-known/oauth-protected-resource/mcp/sessions';
  const options = { redirect: 'error', signal: AbortSignal.timeout(15000) };
  const meta = await fetch(metadataURL, options);
  assert.equal(meta.status, 200, 'Sessions discovery is unavailable on this deployment.');
  const resource = await meta.json();
  assert.equal(resource.resource, endpoint);
  assert.ok(resource.authorization_servers?.includes(issuer));
  assert.deepEqual(resource.scopes_supported, ['convi:sessions:write']);
  const origin = 'https://claude.ai';
  const requestedHeaders = ['authorization', 'content-type', 'mcp-protocol-version'];
  const preflight = await fetch(endpoint, {
    ...options,
    method: 'OPTIONS',
    headers: {
      Origin: origin,
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': requestedHeaders.join(', '),
    },
  });
  assert.equal(preflight.status, 204, 'The Sessions gateway did not serve the Claude browser preflight.');
  assert.equal(preflight.headers.get('access-control-allow-origin'), origin);
  const tokens = (reply, name) => (reply.headers.get(name) ?? '').toLowerCase().split(',').map(item => item.trim());
  assert.ok(tokens(preflight, 'access-control-allow-methods').includes('post'), 'The preflight must permit POST.');
  const allowedHeaders = tokens(preflight, 'access-control-allow-headers');
  for (const name of requestedHeaders) assert.ok(allowedHeaders.includes(name), `Preflight must permit ${name}.`);
  const response = await fetch(endpoint, {
    ...options,
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {
      protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'conviviera-plugin-smoke', version: plugin.version },
    } }),
  });
  assert.equal(response.status, 401);
  // Node can see the challenge even when the browser would hide it from Claude.
  assert.equal(response.headers.get('access-control-allow-origin'), origin, 'The 401 must allow the Claude origin.');
  assert.ok(tokens(response, 'access-control-expose-headers').includes('www-authenticate'),
    'The 401 must expose WWW-Authenticate to Claude.');
  const challenge = response.headers.get('www-authenticate') ?? '';
  assert.match(challenge, /^Bearer\s/i);
  assert.ok(challenge.includes(`resource_metadata="${metadataURL}"`));
  console.log('Passed Sessions discovery, Claude browser preflight and OAuth challenge header checks.');
}
