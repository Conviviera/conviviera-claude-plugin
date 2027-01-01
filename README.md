# Maintainer tests for the Conviviera Claude plugin

These Node.js checks run against a separate plugin checkout. The scripts live on the maintainer branch so they are excluded from the package distributed by the Claude directory.

| Package | Check |
| --- | --- |
| Core plugin, 2.x | `smoke.mjs` |
| Save and resume, 3.x | `sessions-smoke.mjs` |

Set `PLUGIN_ROOT` to the directory containing the plugin manifests. Use Node 20 or later.

```sh
PLUGIN_ROOT=/path/to/plugin node sessions-smoke.mjs
```

For 3.x, set `DIRECTORY_ROOT` to a clean checkout of the branch prepared for Anthropic. The check compares the two skills, license, icon, server declaration and Grok Build manifest to the marketplace source, checks both Claude manifests and limits the payload to the expected directory files. The listing README and documentation links are specific to the directory.

Run `PLUGIN_ROOT=/path/to/plugin node --test sessions-smoke.test.mjs` to test the 3.x browser checks offline with simulated responses.

Set `SMOKE_LIVE=1` to check public discovery and the unauthenticated MCP challenge. For 3.x this requires enabled Sessions. The check sends the Claude browser origin on both the preflight and the initialization request, then verifies that the 401 response exposes the challenge to Claude. It sends no session data and creates no grant. Installation and an authenticated save followed by recall in a fresh client require separate checks.
