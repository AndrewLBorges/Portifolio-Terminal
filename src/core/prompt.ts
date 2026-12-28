export const formatPrompt = (currentDirectory: string): string =>
  `visitor@andrew:~${currentDirectory && `/${currentDirectory}`}$`;
