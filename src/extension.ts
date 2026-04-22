import * as vscode from "vscode";
import { formatToOneLine, OneLineOptions } from "./formatter";

const formatSelectionCommand = "onelinecode.formatSelection";

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand(formatSelectionCommand, async () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor) {
      vscode.window.showInformationMessage("Abre un archivo y selecciona codigo para formatearlo en una linea.");
      return;
    }

    const selections = editor.selections.filter((selection) => !selection.isEmpty);

    if (selections.length === 0) {
      vscode.window.showInformationMessage("Selecciona codigo antes de ejecutar One Line Code.");
      return;
    }

    const options = getOptions();

    await editor.edit((editBuilder) => {
      for (const selection of selections) {
        const selectedText = editor.document.getText(selection);
        editBuilder.replace(selection, formatToOneLine(selectedText, options));
      }
    });
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}

function getOptions(): OneLineOptions {
  const configuration = vscode.workspace.getConfiguration("onelinecode");

  return {
    collapseWhitespace: configuration.get<boolean>("collapseWhitespace", true),
    trimSelection: configuration.get<boolean>("trimSelection", true)
  };
}
