# ServiceNow Team Incidents for VS Code

Adds a reusable Copilot custom agent that:

- uses the signed-in teammate's browser SSO session;
- discovers active ServiceNow assignment groups for that user;
- performs bounded, read-only Table API GET requests;
- never stores or exposes credentials, cookies, MFA codes, or session tokens.

## Requirements

- VS Code 1.101 or newer
- GitHub Copilot / Copilot Chat
- Node.js and npx
- Chrome
- Access to the configured ServiceNow instance

## Install

1. Package the extension with `npm install && npm run package`.
2. In VS Code, run **Extensions: Install from VSIX**.
3. Select the generated `.vsix` file.
4. Open Copilot Chat and select **ServiceNow Team Incidents**.

## Teammate authentication

Open the default ServiceNow instance, complete Okta/SSO/MFA directly in Chrome, then confirm authentication in Copilot Chat. Each teammate uses their own browser session.

## Publish to Marketplace

Replace `publisher` in `package.json` with an approved Marketplace publisher ID, add a publisher repository and license, then run:

```bash
npx @vscode/vsce login <publisher>
npx @vscode/vsce publish
```

Do not publish secrets or personal instance data.
