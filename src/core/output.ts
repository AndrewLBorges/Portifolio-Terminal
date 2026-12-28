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
