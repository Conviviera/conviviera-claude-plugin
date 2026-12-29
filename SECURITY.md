# Security policy

Report security problems through GitHub’s private vulnerability reporting on the **Security** tab of this repository. Choose **Report a vulnerability**. If that option is unavailable, open an issue titled “Security contact request” with no sensitive details. A maintainer can arrange a private channel.

Include the plugin version, affected skill, observed behavior and expected result. Use your own test data and account. Keep credentials and private session notes out of reports.

Reports may cover the plugin’s skills and server declaration, the Conviviera service and account sign-in. The plugin asks for sign-in in the browser. A person never needs to put a password or access token in a chat.

When a person asks to save, or when their saving option lets Claude offer a note, Claude writes a short handoff from the current conversation alone and shows it. Save sends only the exact text the person approves to their private account, along with its title, the reason for the save and a retry key. Only if the person chose the automatic saving option for the connection can Claude send a short note of a settled decision without a preview, and only by using the Save tool in that conversation. That option is not tested in Claude yet. It does not read Claude’s memory, earlier chats, conversation summaries or files, collect chat history or build behavioral profiles. The skill tells Claude to leave out confidential credentials, private collaboration material and other people’s messages. If the person’s own wording contains them, it asks for a revision before sending.

A hosted Claude connection needs a separate approval to read a project. The member selects the fields and approves one version. The app can also read the project name, version and save time. Changing the version or revoking that permission stops future reads. Members can disconnect an app in **Connections**.
