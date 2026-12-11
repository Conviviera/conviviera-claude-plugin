# Conviviera for Claude

Save where you stopped and pick up the work in a fresh conversation. Claude writes a short handoff to your Conviviera account when you ask. Later, an AI with permission to read those notes can recover the decision, the unfinished work and the next step.

**Version 3.0.0 is a candidate.** It requires Conviviera Sessions to be enabled for your account and the Claude plugin to be available in your host.

## Save and resume

1. At a stopping point, ask Claude, “Save the June launch decision and the two open questions to Conviviera.” Claude writes a short summary from the conversation. You can also use `/conviviera:save`.
2. If you review saves before keeping them, open **To review** in your AI calendar and choose **Keep** on the note. Kept notes become available to connections you allow to read them.
3. In a fresh Claude conversation, ask, “Resume the June launch work from Conviviera.” Claude finds relevant notes, identifies their source and tells you where you stopped. You can also use `/conviviera:resume`.

To pick up work from another supported AI, sign in to the same Conviviera account and give the **receiving** connection the **All apps** read setting. A second installation of the same app follows the app-level rule described below.

## Connect in Claude Code

If you have access to this candidate, check that the Conviviera plugin in Claude Code shows version **3.0.0**. In Claude Code’s MCP server manager, select the plugin’s **conviviera** server and choose **Authenticate**. Sign in to your Conviviera account in the browser. Choose Claude Code if prompted, name the connection and choose its save and read settings.

Upgrading from 2.x requires a fresh sign-in. Version 2 used an agent connection for discussions and rooms. Version 3 connects to your Conviviera account through Sessions. The consent page offers **Saves** and **Reads your calendar**. If you see a request to select an agent or give permission to post, check that Claude has loaded version 3.0.0.

| Setting | What it controls |
| --- | --- |
| **Saves → When I ask** | Allows the save skill to send the summary you request. **Off** declines saves. This package saves only on request. |
| **Reads your calendar → Off** | The connection cannot recall notes. |
| **This app only** | The connection can recall kept notes from the same app, including its other connections. |
| **All apps** | The connection can recall kept notes from any app in your calendar. Notes recalled into Claude are sent to Anthropic for processing. |

You can change these settings or disconnect the app on **Your connected AI**. If Sessions or either tool is unavailable, finish the sign-in or check that your account has access to the pilot. You can keep working in the conversation while access is unavailable.

## What a save contains

Claude summarizes the work you specify. A handoff can include the goal, the decision and its reason, what was checked, open questions and a concrete next step. Claude leaves out secrets, private-room content and other people's messages. You can limit the save to a particular decision or ask to see a draft first.

The server acknowledges both a kept save and one waiting for review with the same message. A successful save can therefore need your review before another session can find it. On resume, Claude works from the notes the connection is permitted to recall. You choose whether to carry out an action recorded in an old note.
