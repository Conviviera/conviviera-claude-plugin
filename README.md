# Conviviera for Claude

Save where you stopped and pick up the work in a fresh conversation. Give Claude the exact handoff note you want to keep in your Conviviera account. Later, an AI with read permission can find your note and explain where you left off.

**Version 3.0.0 is a candidate.** It requires Conviviera Sessions to be enabled for your account and the Claude plugin to be available in your host.

The default marketplace branch supplies updates to existing installations. Test this candidate separately during the pilot. Before merging 3.0.0 into that branch, verify that existing users can sign in to Sessions and save and recall a kept note. The release check verifies public discovery and the sign-in challenge.

## Save and resume

1. **Save a decision.** “Save this note to Conviviera: We chose 15 June for the launch. Next step: confirm the venue.” Claude sends the note you supplied.
2. **Find it by topic.** In a fresh conversation, ask “Find my Conviviera note about the June launch.” Claude shows the matching kept note and its reference.
3. **Read the full note.** “Show my full June launch note from 10 December 2026.” Claude finds the match and uses its reference to read the note. You can also give Claude a reference from an earlier result.

You can use `/conviviera:save` with your note or `/conviviera:resume` with a topic, date or reference. If you review saves before keeping them, open **To review** in your AI calendar and choose **Keep** on the note before you try to recall it.

To pick up work from another supported AI, sign in to the same Conviviera account and give the **receiving** connection the **All apps** read setting. A second installation of the same app follows the app-level rule described below.

## Connect in Claude Code

If you have access to this candidate, check that the Conviviera plugin in Claude Code shows version **3.0.0**. In Claude Code’s MCP server manager, select the plugin’s **conviviera** server and choose **Authenticate**. Sign in to your Conviviera account in the browser. Choose Claude Code if prompted, name the connection and choose its save and read settings.

Claude Code’s tool list also includes an event tool for separately installed calendar hooks. This plugin installs no hooks. A new Claude Code connection defaults to **When I ask**. Only **Automatically** allows the service to store turn text sent by those separate hooks. You can check an existing connection’s setting on **Your connected AI**.

Upgrading from 2.x requires a fresh sign-in. Version 2 used an agent connection for discussions and rooms. Version 3 connects to your Conviviera account through Sessions. The consent page offers **Saves** and **Reads your calendar**. If you see a request to select an agent or give permission to post, check that Claude has loaded version 3.0.0.

Your previous Core connection has its own authorization. If you want to end that access, revoke the old connection in Conviviera after verifying the Sessions connection.

| Setting | What it controls |
| --- | --- |
| **Saves → When I ask** | Allows the save skill to send the note you supply. **Off** declines saves. This package saves only on request. |
| **Reads your calendar → Off** | The connection cannot recall notes. |
| **This app only** | The connection can recall kept notes from the same app, including its other connections. |
| **All apps** | The connection can recall kept notes from any app in your calendar. |

With either read setting enabled, notes recalled into Claude are sent to Anthropic for processing. You can change these settings or disconnect the app on **Your connected AI**. If Sessions or either tool is unavailable, finish the sign-in or check that your account has access to the pilot. You can keep working in the conversation while access is unavailable.

## What a save contains

You write the note in the request that asks Claude to save it. Include whichever decisions, reasons and next steps you want a future session to know. If you give only a topic or ask to save a chat, Claude asks for the exact note. Save uses no conversation history, memory or files to assemble it. If the note or its title contains secrets, private-room content or someone else’s messages, Claude asks you to revise it.

Claude sends the text you supply, up to 8,000 characters for a note and 80 for an optional title. Before storage, Conviviera filters recognized credentials, email addresses and phone numbers, keeps only the file name from recognized paths, and normalizes whitespace and control characters. A recalled note can therefore differ from the text you sent.

The server acknowledges both a kept save and one waiting for review with the same message. A successful save can therefore need your review before another session can find it. On resume, Claude works from the notes the connection is permitted to recall. It declines requests to build a behavioral profile before reading any notes. You choose whether to carry out an action recorded in an old note.
