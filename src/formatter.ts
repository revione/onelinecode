export interface OneLineOptions {
  collapseWhitespace: boolean;
  trimSelection: boolean;
}

export function formatToOneLine(text: string, options: OneLineOptions): string {
  let formatted = text.replace(/\r\n|\r|\n/g, " ");

  if (options.collapseWhitespace) {
    formatted = formatted.replace(/[ \t\f\v]+/g, " ");
  }

  if (options.trimSelection) {
    formatted = formatted.trim();
  }

  return formatted;
}
