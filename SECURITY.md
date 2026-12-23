# Security policy

Report security problems through GitHub’s private vulnerability reporting on the **Security** tab of the Conviviera Claude plugin. Choose **Report a vulnerability**. If that option is unavailable, open an issue titled “Security contact request” with no sensitive details. A maintainer can arrange a private channel.

Include the plugin version, affected skill, observed behavior and expected result. Use your own test data and account. Keep credentials and private session notes out of reports.

Reports may cover the plugin’s skills and server declaration, the Conviviera Sessions service and account sign-in. The plugin asks for sign-in in the browser. A person never needs to put a password or access token in a chat.

Save sends the exact handoff a person supplies and approves for their private account, along with an optional title and a retry key. It does not collect chat history or build behavioral profiles. If the supplied note contains confidential credentials, private collaboration material or someone else’s messages, the skill asks the person to revise it before sending.

A hosted Claude connection needs a separate approval to read a project. The member selects the fields and approves one version. The app can also read the project name, version and save time. Changing the version or revoking that permission stops future reads. Members can disconnect an app in **Connections**.
