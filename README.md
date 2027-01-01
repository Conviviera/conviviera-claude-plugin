# Conviviera

Stop explaining the same project to every new AI chat.

Conviviera is a private memory for your project decisions across Claude and ChatGPT. It saves short notes about what you decided, why and the next step, so a new chat can pick up where you left off. It’s separate from Claude’s own memory.

**What you get**

- **Saved notes:** say “Save this” and Claude writes a short note. You see the exact text first, and it’s saved only after you say yes.
- **A new chat that knows the plan:** say “Resume Kitchen renovation” and Claude shows what you decided, why, and what’s next.
- **A private calendar:** sign in at conviviera.com to see the notes you kept, by day and by the app they came from.
- **Your other AI apps:** connect ChatGPT to the same Conviviera account and save notes there too. Claude reads only its own notes until you choose **All apps** for it. You can also copy a note into any other AI yourself.

**For example**

1. You plan a kitchen renovation with Claude and say “Save this.”
2. Next week you open a new chat and say “Resume Kitchen renovation. Write the shopping list.”
3. Claude starts from the layout you chose.

You need a Conviviera account, which you can create while you connect. Save and Read both start off, and you choose which to turn on. Conviviera doesn’t monitor your chats.

## Get the plugin

In Claude, open [Conviviera in Anthropic’s directory](https://claude.ai/plugins/id/50c671de-4d7c-4d0c-bb29-0615b999dcfa%40anthropic-plugin-directory).

In Claude Code, run these commands.

```
claude plugin marketplace add Conviviera/conviviera-claude-plugin
claude plugin install conviviera@conviviera
```

## Connect

Version 2 no longer connects. If you installed it from GitHub, run these commands, start Claude Code again and sign in.

```
claude plugin marketplace update conviviera
claude plugin update conviviera@conviviera
```

1. In Claude, choose **Add**, then **Finish setup**. Confirm the supplied connector and choose **Connect**. In Claude Code, run `/mcp`, select the Conviviera server and choose **Authenticate**.
2. Sign in to Conviviera. No account yet? Create one on that page. If you sign up by email, open the confirmation link in the same browser and choose a password. Either way you return to the permissions page.
3. Save and Read both start **Off**. Turn Save **On**, choose **This app only** for Read, or both. Then choose **Connect**.

Save alone stores notes Claude can’t find later. With both on, Claude can save now and pick up later in a new chat.

To create your account first, start on the [Claude setup page](https://conviviera.com/connect/?app=claude).

**This app only** reads notes kept from the same app. Claude and Claude Code count as separate apps.

A new connection with Save on starts with **Ask me before saving**. A note you approve is kept straight away and appears on your Calendar. Claude may also offer a note when you settle an important decision. If you don’t want offers, choose **Only save when I ask** in **Connections**.

A connection made before these options existed may hold a note in **Review** until you choose **Keep**. Claude tells you which. Pending notes expire after 30 days. Such a connection keeps its earlier rules until you choose an option for it in **Connections**.

The review setting in **Connections** covers those earlier connections and coding activity. Turning it off may also let your other connections and automatic captures keep notes without review.

Claude normally asks before it uses the Save tool. If you choose to always allow it, only Claude checks that you said yes before a note is sent. Don’t choose that if Claude works with files or web pages you don’t trust.

## Save this decision

In a chat where you’ve settled something, this is enough.

> Save this.

Claude writes a short note from that conversation alone, including text you pasted and notes you resumed there. It holds the decision, its source and the next step. When the conversation has them, it adds key details, what’s done and what’s still open, so the work can continue in another AI or a later Claude chat. A note might look like this.

> **Kitchen renovation**
>
> - Decision: Keep the current layout and replace the cabinets.
> - Source: The options compared in this chat. Moving the sink adds too much work.
> - Next step: Write the shopping list for cabinets and countertops.
> - Still open: The countertop colour.

You see the exact title, note and destination before anything is sent. Say yes to save it, ask for a change or cancel. A changed note is shown again and needs a new yes. Silence is not a yes.

To pick the decision or its name, say so, as in “Save this decision as Kitchen renovation.” You can also give your own wording. Claude uses it as written or asks you to revise it, and never changes it silently.

The plugin tells Claude to leave out secrets, email addresses, phone numbers, file paths and other people’s messages. It also tells Claude to leave out health and other sensitive personal details, unless you ask for one. Conviviera also checks for email addresses, phone numbers and file paths and refuses a note when it finds one. It can miss some, so check the preview before you say yes.

Claude writes a note when you ask. With **Ask me before saving** it may also offer one, and you can decline. It does not take a note from its memory, your earlier chats, conversation summaries or files. Notes are not used to build a profile of you or to change how Claude behaves in other chats.

If the note is pending, open **Review** in Conviviera and choose **Keep**. Until then, Claude can’t retrieve it. Unsure after a retry? Check **History** in **Notes** before saving again.

If saving isn’t available, Claude explains how to sign in or turn Save on before it writes a note.

## Resume in a new chat

With Read on, open a fresh chat and use the name alone.

> Resume Kitchen renovation.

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

The plugin installs no automatic hooks. Conviviera receives a note you approve, a short search or a project name. It does not receive the conversation the note came from. Claude writes a note from the current conversation alone, when you ask or as an offer you can decline. Only if you turn on **Automatically save important conversations** in **Connections** may Claude send a short note without asking each time. Check each preview for secrets and other people’s messages before you say yes.

**This app only** includes other connections from the same app. To read across apps, you can choose **All apps** on the receiving connection in **Connections**. That allows it to read kept notes from every connected app and notes you write yourself on Notes. Projects still need separate approval. Text retrieved in Claude goes to Anthropic for processing. Change permissions or disconnect in **Connections**.
