# Conviviera

Stop explaining the same project to every new AI chat.

Conviviera is a private memory for your project decisions across Claude and ChatGPT. It saves short notes about what you decided, why and the next step, so a new chat can pick up where you left off. It’s separate from Claude’s own memory.

**What you get**

- **Saved notes:** say “Save this” and Claude writes a short note. You see the exact text first, and it’s saved only after you say yes. New connections start with **Ask me before saving**, so Claude can also offer a note when you settle an important decision.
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

## Choose when Claude saves

A new connection with Save on starts with **Ask me before saving**. You can change the option for each connection in **Connections**.

- **Ask me before saving.** Claude can offer a note once when you settle an important decision with a next step. It also writes one when you ask. Either way you see the preview and approve it once.
- **Only save when I ask.** Claude never offers. It writes a note only when you ask, and you approve the preview once.

Conviviera has a third option, **Automatically save important conversations**. It is not tested in Claude or Claude Code yet, so don’t rely on it here. If you choose it anyway, Claude may send a short note of a decision without a preview, or it may send nothing. An automatic note gets the title you gave or the chat’s own title. If there is none, Claude Code gives it a short title and tells you. The Claude app saves nothing yet and asks you for the chat’s exact title. Nothing watches your chats or runs in the background. When you ask for a note yourself, you still get a preview.

The plugin follows the option Conviviera reports for the connection each time. In the Claude app, Claude asks for it before each note. In Claude Code it reads the option from the Save tool, so a changed option applies after you refresh the tools list or start a new session. A connection made before these options existed keeps its earlier rules until you choose one. Until then Claude saves only when you ask.

Once a connection has one of these options, a note you approve is kept straight away and appears on your Calendar. A connection on its earlier rules may hold the note in **Review** until you choose **Keep**. Claude tells you which. Pending notes expire after 30 days.

For a connection on its earlier rules, you can change which notes wait in **Connections**. On newer accounts, choose **Review all of these notes** to check them all first. On earlier accounts, turning review off may also let your other connections and automatic captures keep notes without review.

Claude normally asks before it uses the Save tool. If you choose to always allow it, only Claude checks that you said yes before a note is sent. Don’t choose that if Claude works with files or web pages you don’t trust.

If you also use Grok Build, it can load this plugin from Claude Code. A small file in the plugin gives Grok Build its own Conviviera address, so you can sign in there. Claude doesn’t use that file. The Save and Resume steps on this page are for Claude. For Grok Build, install Conviviera there too.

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

The title is the one you give or confirm, or the chat’s own title when Claude can see it. If there is none, Claude suggests a short title in the preview and says it is a suggestion. You can change it before you say yes. Claude never calls its suggestion the chat’s title. The plugin gives Claude this rule in the Claude app and in Claude Code alike. Where Conviviera asks for the chat’s exact title instead, Claude leaves the title blank and asks you for it. The note itself carries the project name, so you can still resume by project.

To pick the decision or its name, say so, as in “Save this decision as Kitchen renovation.” You can also give your own wording. Claude uses it as written or asks you to revise it, and never changes it silently.

The plugin tells Claude to leave out secrets, email addresses, phone numbers, file paths and other people’s messages. It also tells Claude to leave out health and other sensitive personal details, unless you ask for one. Conviviera also checks for email addresses, phone numbers and file paths and refuses a note when it finds one. It can miss some, so check the preview before you say yes.

Whether Claude offers a note depends on the option you chose. With **Only save when I ask** it never offers. Claude does not take a note from its memory, your earlier chats, conversation summaries or files. Notes are not used to build a profile of you or to change how Claude behaves in other chats.

If the note is kept, Claude says so and shows the link to it on your Calendar. If the note is pending, open **Review** in Conviviera and choose **Keep**. Until then, Claude can’t retrieve it. Unsure after a retry? Check **History** in **Notes** before saving again.

If saving isn’t available, Claude explains how to sign in or turn Save on before it writes a note.

## Resume in a new chat

With Read on, open a fresh chat and use the name alone.

> Resume Kitchen renovation.

Use the project name or the note’s title as it was saved. Claude looks for it as written, then for notes that hold its words, so a reworded name may find nothing. If Read is off, Claude can’t look up notes and points you to **Connections**.

Claude reports the saved decision, source and next step under **From your kept note**, with any key details, finished work and open questions the note holds. Anything it drafts next appears under **Proposed by Claude**. If several notes match, choose which one to resume. If notes disagree, Claude points that out and asks. It doesn’t assume the newer one is right.

If you see no match, try the app that saved the note on the same account. **This app only** hides notes from other apps, even kept ones, and notes you wrote on Notes. If a search finds nothing and notes from this connection still wait for **Keep**, Claude tells you how many and links to **Review**. It can’t tell whether one of them is the note you want.

## Copy a handoff

To switch apps yourself, ask in the chat that has the details.

> Turn our decision into a handoff I can paste into another AI. Include the source and next step. Don’t save it.

Claude writes the handoff in the chat and sends nothing. Check the text and paste it yourself.

To take a kept note to another AI, open it in **Notes** on Conviviera, choose **Copy handoff** and paste the text into the other AI. Pasting does not give that AI access to your saved work.

## Share a project with hosted Claude

Where available, open the project in **Projects**. Under **AI access**, choose a Claude connection with Read enabled. Choose the fields, preview the details and approve that version. Ask Claude to read the current project brief by its exact name. Refresh the tools list if needed.

Each approval includes the project name, version, save time and the fields you selected. Updating the brief or revoking access stops future reads. Claude may retain earlier copies. For Claude Code or when direct access is unavailable, use **Copy handoff** to preview the text and paste only what you wish to share.

## Privacy

The plugin installs no automatic hooks. Conviviera receives a note you approve, a short search or a project name. If you chose the automatic saving option, which is not tested in Claude yet, it may also receive short notes Claude sends in a chat. It does not receive the conversation a note came from. Claude writes a note from the current conversation alone, when you ask or as your saving option allows. Check each preview for secrets and other people’s messages before you say yes.

**This app only** includes other connections from the same app. To read across apps, you can choose **All apps** on the receiving connection in **Connections**. That allows it to read kept notes from every connected app and notes you write yourself on Notes. Projects still need separate approval. Text retrieved in Claude goes to Anthropic for processing. Change permissions or disconnect in **Connections**.
