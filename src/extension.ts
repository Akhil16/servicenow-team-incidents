import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext): void {
	const provider = vscode.lm.registerMcpServerDefinitionProvider('chromeDevTools', {
		provideMcpServerDefinitions: async () => [
			new vscode.McpStdioServerDefinition(
				'Chrome DevTools',
				'npx',
				['-y', 'chrome-devtools-mcp@latest'],
				undefined
			)
		]
	});

	context.subscriptions.push(provider);
}

export function deactivate(): void {}
