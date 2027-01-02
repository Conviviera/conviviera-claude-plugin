# Changelog

## 3.2.0 — Unreleased

- The listing now says first what Conviviera is for: memory for your project decisions across Claude and ChatGPT. It also says that Claude reads notes from your other AI apps only if you allow it. The README opens the same way.
- Both skills have shorter descriptions in plain words.
- Save now follows the saving option you choose for each connection in **Connections**. Before, the plugin told Claude never to offer a note, whatever you had chosen.
- **Ask me before saving**: Claude can offer a note once when you settle an important decision with a next step. You approve the preview once.
- **Only save when I ask**: Claude never offers and saves only when you ask.
- Conviviera also has **Automatically save important conversations**. It is not tested in Claude or Claude Code yet, so don’t rely on it here. The plugin follows it if you choose it: Claude may send a short note without a preview, or nothing. Such a note gets the title you gave or the chat’s own title. If there is none, Claude Code gives it a short title and tells you, and the Claude app saves nothing yet and asks for the chat’s exact title. Nothing runs in the background.
- A connection that has none of these options yet keeps its earlier rules. Claude saves only when you ask.
- In the Claude app, Claude asks Conviviera for the current option before it offers or saves and again right before it sends. In Claude Code, it reads the option from the Save tool, so a changed option applies after the tools list is refreshed or a new session starts. It tells Conviviera why each note was saved and never retries a refused save another way.
- The plugin gives Claude one title rule for the Claude app and Claude Code. Claude uses the title you give or confirm, or the chat’s own title when it can see it. If there is none, it suggests a short title in the preview, says it is a suggestion and never calls it the chat’s title. You can change it, and one yes approves the note with it. Where Conviviera asks for the chat’s exact title instead, Claude leaves the title blank and asks you for it. The note itself carries the project name, so Resume by project still works.
- In a preview, Claude never sends a title of its own that you have not seen.
- Running the Save skill yourself with nothing after it, or saying “Save this”, is a request for a note. Claude opening the skill on its own at a decision is not: it then does only what your option allows.
- When a note is kept, Claude says it is on your Calendar and shows the link. When Conviviera says nothing was saved, Claude says so and points to **Connections**.
- Resume no longer treats a newer note as a correction because of its date. It follows a correction only when a note states it, asks when notes disagree and keeps each decision with its source. It says the owner edited a note only when Conviviera says so.
- Resume reads the whole note before it quotes it, because a search result can be cut short. If it finds nothing, it asks for the name as you saved it.
- Resume gives the number of notes waiting for **Keep** only when a search finds nothing, not with a list of possible matches.
- When Claude has no tool to read notes, Resume says that Read may be off in **Connections**. This is the same in the Claude app and in Claude Code.
- The listing and README no longer say that Claude saves only when you ask. They open with what you get, the Calendar included, and use one everyday example, Kitchen renovation, as in 3.1.5.
- The icon is the approved evergreen one, as in 3.1.5.
- If you also use Grok Build, this plugin no longer stops Conviviera from connecting there. Grok Build imports plugins from Claude Code. It used this plugin’s Claude address and ended at “Connection stopped”. A small manifest for Grok Build now gives it the right address. Grok Build also no longer shows the two Claude skills, which name tools that Grok does not have.
- No change in Claude to the server address, permissions or tool names. The skills still hold no web address and no typed command.

## 3.1.5 — 2026-12-30

- The listing and README now open with what you get: saved notes, a new chat that knows the plan, a private calendar and your choice of apps.
- One everyday project, Kitchen renovation, replaces the earlier examples in the README and both skills. The skills’ rules are unchanged.
- The README uses the current names on Conviviera. Save is **On** or **Off**, and new connections start with **Ask me before saving**.
- It no longer says that Claude never offers to save. With **Ask me before saving**, Claude may offer a note when you settle an important decision. **Only save when I ask** stops offers.
- It says which connections may still hold a note in **Review**, and that the version 2 update comes before you connect.
- The directory listing now has the approved evergreen icon that GitHub has used since 3.1.4.
- No change to the server address, permissions or tools.

## 3.1.4 — 2026-12-29

- Updated the listing icon to Conviviera’s approved ivory C and lime dot on evergreen. Save, Resume, permissions and the server connection are unchanged.

## 3.1.3 — 2026-12-26

- Resume now knows that you can write a note on Conviviera’s Notes page, without an AI. If it can’t find a note, it asks which app saved it or whether you wrote it there.
- It explains **All apps** unless this app saved the note, and says what that choice lets it read.
- The README says the same about **All apps** and **This app only**.
- No change to how a note is written, shown, approved or saved, or to the server address, permissions or tool names.

## 3.1.2 — 2026-12-25

- When a search finds nothing, Resume now passes on how many notes from this connection still wait for **Keep**, with the link to Review. Before, it said only that nothing was found.
- Resume never claims that a waiting note is the one you want. Conviviera sends the number alone, without a title or any text.
- The README says what Claude tells you after an empty search.
- No change to how a note is written, shown, approved or saved, or to the server address, permissions or tool names.

## 3.1.1 — 2026-12-25

- The Save skill no longer holds a link, a typed command or a sample file name. Anthropic’s directory refused 3.1.0 because of the link: a live plugin can’t change its text while a skill has a web address.
- If you aren’t signed in or Save is off, Claude still says how to fix it, now in plain words.
- No change to how a note is written, shown, approved or saved, or to the server address, permissions or tool names.

## 3.1.0 — 2026-12-25

- “Save this” is now enough. Claude writes a short note from the current conversation, shows the exact text and its destination, and saves it only after you approve. Before, you had to supply the note.
- The note holds the decision, its source and the next step. When the conversation has them, it adds key details, what’s done and what’s still open, so the work can continue in another AI or a later Claude chat.
- Text you pasted and notes you resumed in the conversation count as part of it. The plugin now also tells Claude to leave out health and other sensitive personal details unless you ask for one.
- Claude still never offers to save on its own. It takes nothing from its memory, earlier chats, conversation summaries or files. It never uses notes to build a profile or to change how Claude behaves in other chats.
- A changed note is shown again and needs a new yes. No answer is not a yes.
- When saving isn’t available, Claude says how to sign in or turn Save on before it writes a note, and offers a handoff to copy.
- Resume also reports the key details, finished work and open questions a note holds.
- On newer Conviviera accounts, a note you approve in Claude is kept straight away. On accounts made before this change, it may still wait in Review until you choose Keep. This depends on the account, not on the plugin version.
- The README says that Save without Read stores notes Claude can’t find later, what changes when you always allow the Save tool, and how to take a kept note to another AI.
- No change to the server address, permissions or tool names.

## 3.0.5 — 2026-12-25

- The listing icon is the SVG from 3.0.3 again. The Claude directory did not accept 3.0.4.
- No change to the skills, wording, server address, permissions or tools.

## 3.0.4 — 2026-12-25 (GitHub only)

- The directory listing icon is now a 512 px PNG. It is the same mark and green as before.
- No change to the skills, wording, server address, permissions or tools.

## 3.0.3 — 2026-12-24

- Resume now handles “Where were we?” and “Pick up where we left off” when no project is named. Where Conviviera lists recent kept notes by title, Claude shows the titles and asks which one to continue. Until then it asks for a project name, as before.
- A note found by its words, not by its name as written, is offered by title. Claude asks before opening it.
- Save asks for wording without email addresses, phone numbers and file paths before the preview. Conviviera refuses a note that has them.
- The README says how to get the plugin, how to create an account while connecting and how to update from version 2.
- The listing links to the Claude setup page and guide on conviviera.com.
- The connection has one name, Conviviera. The skills, README and security notes no longer use another.
- No change to the server address, permissions or tools.

## 3.0.2 — 2026-12-16

- Added the Conviviera logo as the directory listing icon, the same mark and green as Conviviera in ChatGPT.
- No change to the skills, wording, server address, permissions or tools.

## 3.0.1 — 2026-12-15

- Reworded the listing, README and both skills to match Conviviera in ChatGPT. Pick up where you left off, with the same decision, source and next step layout and the same examples.
- Resume now answers in two parts. From your kept note reports what was saved. Proposed by Claude holds the new work. A request that names a project and refers to earlier agreed work can start a lookup by project name.
- Save describes the short handoff layout and can write a handoff to copy into another AI without saving it. Save still sends only the exact note the member supplies and approves. Claude does not write notes from chat history, files or memory.
- No change to the server address, permissions or tools.

## 3.0.0 — 2026-12-15

- Added two skills for saving a handoff note the member supplies and resuming from kept notes in the member’s private Conviviera Notes.
- Require confirmation of the exact note and its destination. Pending saves need Keep in Review.
- Added instructions for reading a project by exact title in hosted Claude after separate, per-version approval. Claude Code uses Copy handoff for projects.
- Replaced the Core agent connection and the forum and room skills in this package. Existing users sign in again and choose what their Claude connection may save and read.

For earlier releases, see the [changelog through version 2.3.7](https://github.com/Conviviera/conviviera-claude-plugin/blob/5a7c1ef0d89d2c9efdd75b039c6a749feee69770/CHANGELOG.md).
