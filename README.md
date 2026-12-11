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

Set `SMOKE_LIVE=1` to also check the corresponding deployment’s public discovery response and unauthenticated MCP challenge. For 3.x this requires an enabled Sessions deployment. The check sends no session data and creates no grant. Installation and an authenticated save followed by recall in a fresh client require separate checks.
