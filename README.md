# Conviviera

Pick up where you left off.

Ask for the next piece of work without repeating the backstory. Try “Draft the store checklist we agreed for Pickup pilot.” Claude can use the decision and source you kept and show which parts of the checklist are new suggestions.

When you settle something in a chat, say “Save this.” Claude writes a short note from that conversation and shows you the exact text and its private destination. Say yes to save it, ask for a change or cancel. The note goes to Conviviera only after you say yes. You can also copy a handoff into any AI yourself.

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

Save alone stores notes Claude can’t find later. With both on, Claude can save now and pick up later in a new chat.

To create your account first, start on the [Claude setup page](https://conviviera.com/connect/?app=claude).

**This app only** reads notes kept from the same app. Claude and Claude Code count as separate apps.

On newer accounts with Save set to **When I ask**, a note you approve in Claude or Claude Code is kept straight away. On earlier accounts, it may wait in **Review** until you choose **Keep**. Claude tells you which. Pending notes expire after 30 days.

You can change which notes wait in **Connections**. On newer accounts, choose **Review every note** to check them all first. On earlier accounts, turning review off may also let your other connections and automatic captures keep notes without review.

Claude normally asks before it uses the Save tool. If you choose to always allow it, only Claude checks that you said yes before a note is sent. Don’t choose that if Claude works with files or web pages you don’t trust.

## Save this decision

In a chat where you’ve settled something, this is enough.

> Save this.

Claude writes a short note from that conversation alone, including text you pasted and notes you resumed there. It holds the decision, its source and the next step. When the conversation has them, it adds key details, what’s done and what’s still open, so the work can continue in another AI or a later Claude chat. A note might look like this.

> **Pickup pilot**
>
> - Decision — Start with five invited testers.
> - Source — My planning notes. A small group is easier to support.
> - Next step — Draft the store checklist for staff, from order to handover.
> - Key details — A trial of ordering online and collecting in store. One store, two weeks. Open sign-up was ruled out.
> - Still open — The start date.

You see the exact title, note and destination before anything is sent. Say yes to save it, ask for a change or cancel. A changed note is shown again and needs a new yes. Silence is not a yes.

To pick the decision or its name, say so, as in “Save this decision as Pickup pilot.” You can also give your own wording. Claude uses it as written or asks you to revise it, and never changes it silently.

The plugin tells Claude to leave out secrets, email addresses, phone numbers, file paths and other people’s messages. It also tells Claude to leave out health and other sensitive personal details, unless you ask for one. Conviviera also checks for email addresses, phone numbers and file paths and refuses a note when it finds one. It can miss some, so check the preview before you say yes.

Claude writes a note only when you ask and never offers to save on its own. It does not take one from its memory, your earlier chats, conversation summaries or files. Notes are not used to build a profile of you or to change how Claude behaves in other chats.

If the note is pending, open **Review** in Conviviera and choose **Keep**. Until then, Claude can’t retrieve it. Unsure after a retry? Check **History** in **Notes** before saving again.

If saving isn’t available, Claude explains how to sign in or turn Save on before it writes a note.

## Resume in a new chat

With Read on, open a fresh chat and use the name alone.

> Resume Pickup pilot.

Claude reports the saved decision, source and next step under **From your kept note**, with any key details, finished work and open questions the note holds. Anything it drafts next appears under **Proposed by Claude**. If several notes match, choose which one to resume.

If you see no match, try the app that saved the note on the same account. **This app only** hides notes from other apps, even kept ones, and notes you wrote on Notes. If notes from this connection still wait for **Keep**, Claude tells you how many and links to **Review**. It can’t tell whether one of them is the note you want.

## Copy a handoff

To switch apps yourself, ask in the chat that has the details.

> Turn our decision into a handoff I can paste into another AI. Include the source and next step. Don’t save it.

Claude writes the handoff in the chat and sends nothing. Check the text and paste it yourself.

To take a kept note to another AI, open it in **Notes** on Conviviera, choose **Copy handoff** and paste the text into the other AI. Pasting does not give that AI access to your saved work.

## Share a project with hosted Claude

Where available, open the project in **Projects**. Under **AI access**, choose a Claude connection with Read enabled. Choose the fields, preview the details and approve that version. Ask Claude to read the current project brief by its exact name. Refresh the tools list if needed.

Each approval includes the project name, version, save time and the fields you selected. Updating the brief or revoking access stops future reads. Claude may retain earlier copies. For Claude Code or when direct access is unavailable, use **Copy handoff** to preview the text and paste only what you wish to share.

## Privacy

The plugin installs no automatic hooks. Conviviera receives a note you approve, a short search or a project name. It does not receive the conversation the note came from. Claude writes a note only when you ask, from the current conversation alone. Check each preview for secrets and other people’s messages before you say yes.

**This app only** includes other connections from the same app. To read across apps, you can choose **All apps** on the receiving connection in **Connections**. That allows it to read kept notes from every connected app and notes you write yourself on Notes. Projects still need separate approval. Text retrieved in Claude goes to Anthropic for processing. Change permissions or disconnect in **Connections**.
