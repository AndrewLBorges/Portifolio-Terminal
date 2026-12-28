import { Output } from '../types/output';

/** A line of text where `backticks` mark commands that can be clicked. */
export const richText = (text: string): Output => ({
  type: 'text',
  segments: text
    .split('`')
    .map((part, index) =>
      index % 2 === 1
        ? { text: part, tone: 'command' as const, command: part }
        : { text: part }
    )
    .filter(({ text: part }) => part),
});

export const errorText = (text: string): Output => ({
  type: 'text',
  segments: [{ text, tone: 'error' }],
});

/**
 * Turns a file's text into output, one line at a time: "# " starts a heading,
 * "- " a list item, and `backticks` mark clickable commands.
 */
export const parseContent = (content: string): Output[] =>
  content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) =>
      line.startsWith('# ')
        ? { type: 'heading', text: line.slice(2) }
        : richText(line.replace(/^- /, '• '))
    );
