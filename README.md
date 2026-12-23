# Conviviera for Claude

Pick up where you left off.

Ask for the next piece of work without repeating the backstory. Try “Draft the store checklist we agreed for Pickup pilot.” Claude can use the decision and source you kept and show which parts of the checklist are new suggestions.

When you settle a project decision and a next step, tell Claude what to save. Claude shows that exact handoff and its private destination. Edit it, cancel or approve. If review is on, follow the link and choose **Keep**. You can also copy a handoff into any AI yourself.

You need a Conviviera account, which you can create while you connect. Choose whether Claude can save on request, read your kept notes or both. Conviviera doesn’t monitor your chats or send notes to another AI on its own.

## Get the plugin

In Claude, open [Conviviera in Anthropic’s directory](https://claude.ai/plugins/id/50c671de-4d7c-4d0c-bb29-0615b999dcfa%40anthropic-plugin-directory).

In Claude Code, run these commands.

```
claude plugin marketplace add Conviviera/conviviera-claude-plugin
claude plugin install conviviera@conviviera
```

Version 2 no longer connects. If you installed it from GitHub, run these commands, start Claude Code again and sign in.

```
claude plugin marketplace update conviviera
claude plugin update conviviera@conviviera
```

## Connect

1. In Claude, choose **Add**, then **Finish setup**. Confirm the supplied connector and choose **Connect**. In Claude Code, run `/mcp`, select the Conviviera server and choose **Authenticate**.
2. Sign in to Conviviera. No account yet? Create one on that page. If you sign up by email, open the confirmation link in the same browser and choose a password. Either way you return to the permissions page.
3. Save and Read both start **Off**. Choose **When I ask** for Save, **This app only** for Read, or both. Then choose **Connect**.

To create your account first, start on the [Claude setup page](https://conviviera.com/connect/?app=claude).

**This app only** reads notes kept from the same app. Claude and Claude Code count as separate apps. On a new account, saved notes wait in **Review** until you choose **Keep**. Pending notes expire after 30 days.

## Save this decision

Write the handoff yourself. A short name, the decision, its source and the next step make it easy to resume.

> Save this in Conviviera. Pickup pilot. Decision — Start with five invited testers. Source — My planning notes. Next step — Draft the store checklist.

Claude shows the exact note and destination before anything is sent. You can edit, cancel or approve. If the receipt says the note is pending, open **Review** in Conviviera and choose **Keep**. Until then, Claude can’t retrieve it. Unsure after a retry? Check **History** in **Notes** before saving again.

Leave out email addresses, phone numbers and file paths. Conviviera refuses a note that has them.

Claude saves only the note you supply. It does not write one from your chat history, files or memory.

## Resume in a new chat

With Read on, open a fresh chat and use the name alone.

> Resume Pickup pilot.

Claude reports the saved decision, source and next step under **From your kept note**. Anything it drafts next appears under **Proposed by Claude**. If several notes match, choose which one to resume.

If you see no match, try the app that saved the note on the same account. **This app only** hides notes from other apps even after you choose **Keep**. An empty search cannot tell you whether a note is waiting in **Review**.

## Copy a handoff

To switch apps yourself, ask in the chat that has the details.

> Turn our decision into a handoff I can paste into another AI. Include the source and next step. Don’t save it.

Claude writes the handoff in the chat and sends nothing. Check the text and paste it yourself. This does not give the other AI access to your saved work.

## Share a project with hosted Claude

Where available, open the project in **Projects**. Under **AI access**, choose a Claude connection with Read enabled. Choose the fields, preview the details and approve that version. Ask Claude to read the current project brief by its exact name. Refresh the tools list if needed.

Each approval includes the project name, version, save time and the fields you selected. Updating the brief or revoking access stops future reads. Claude may retain earlier copies. For Claude Code or when direct access is unavailable, use **Copy handoff** to preview the text and paste only what you wish to share.

## Privacy

The plugin installs no automatic hooks. Conviviera receives a note you approve, a short search or a project name. Leave out secrets and other people's messages.

**This app only** includes other connections from the same app. To read across apps, you can choose **All apps** on the receiving connection in **Connections**. That allows it to read kept notes from every connected app. Projects still need separate approval. Text retrieved in Claude goes to Anthropic for processing. Change permissions or disconnect in **Connections**.
