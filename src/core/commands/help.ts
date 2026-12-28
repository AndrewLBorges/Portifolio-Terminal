import { CommandName, commandNames } from '../commandNames';
import { CommandHandler } from '../types';

// Clicking these types them, so the visitor can add the argument
const needsArgument: CommandName[] = ['cd', 'cat', 'open'];

export const helpCommand: CommandHandler = (_, { messages }) => ({
  output: [
    {
      type: 'table',
      rows: commandNames.map((name) => {
        const insert = needsArgument.includes(name);
        return {
          label: {
            text: messages.commands[name].usage,
            tone: 'command',
            command: insert ? `${name} ` : name,
            insert,
          },
          description: messages.commands[name].description,
        };
      }),
    },
    { type: 'text', segments: [{ text: messages.shortcuts, tone: 'muted' }] },
  ],
});
