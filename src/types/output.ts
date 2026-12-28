export type Tone =
  | 'command'
  | 'directory'
  | 'file'
  | 'error'
  | 'muted';

export type Segment = {
  text: string;
  tone?: Tone;
  /** Makes the text clickable: runs this command. */
  command?: string;
  /** Put the command in the input instead of running it. */
  insert?: boolean;
};

export type Output =
  | { type: 'banner'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'text'; segments: Segment[] }
  | { type: 'list'; items: Segment[] }
  | { type: 'table'; rows: { label: Segment; description: string }[] };

export type OutputEntry = {
  /** Missing for output that no command produced, like the welcome. */
  prompt?: string;
  currentDirectory: string;
  output: Output[];
};
