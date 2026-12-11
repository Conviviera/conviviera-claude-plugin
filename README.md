# Conviviera for Claude

Save a handoff note in Conviviera and pick up the work in a fresh conversation. You supply the note and decide which connected AI tools can read it.

## Connect your account

Sign in to Conviviera when Claude prompts you. In Claude Code, choose the Conviviera server and select **Authenticate**. Choose **When I ask** for saves and **This app only** to find notes from the same app later. Reading starts off. Access during the pilot requires an enabled account.

If you used version 2, sign in again for Sessions. You can revoke the earlier Core connection separately in Conviviera.

## Save a decision

“Save this note in Conviviera: We chose the green cover. Next, ask the printer for a proof.”

Claude sends the note you supplied, an optional title if you gave one, and a code that prevents duplicate saves if a request is retried. If you give only a topic, Claude asks you to write the note. The plugin does not read your chat history, memory or files to compose it.

If review is on, open **To review** in your Conviviera AI calendar and choose **Keep**. You can retrieve a note after it has been kept.

## Resume your work

“Find my Conviviera note about the green cover.”

Claude sends your search terms and any date or app filters to Conviviera. It can show the matching kept notes with their dates, source apps and references. If several match, choose the one you want.

“Show me the full note so I can pick up where I left off.”

Claude uses the reference to retrieve that note. You decide what to do next.

## Choose what to share

**This app only** includes other connections from the same app. Claude and Claude Code count as separate apps. To resume work from another supported app, sign in to the same Conviviera account and choose **All apps** on the receiving connection. Under either read setting, notes you retrieve in Claude go to Anthropic for processing. Change access or disconnect an app on **Your connected AI**.

You can supply up to 8,000 characters for a note and 80 for a title. Conviviera filters recognized credentials, email addresses and phone numbers, shortens file paths and normalizes text before storage. Leave out secrets, private-room content and other people's messages.

The plugin saves only on request. Claude Code can also display an event tool for separately installed calendar hooks. This plugin installs no hooks. The service stores turn text from those hooks only when you choose **Automatically**.
