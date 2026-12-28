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

export type ProjectCard = {
  name: string;
  description: string;
  tech: string[];
  links: { label: string; url: string }[];
};

export type Output =
  | { type: 'heading'; text: string }
  | { type: 'text'; segments: Segment[] }
  | { type: 'list'; items: Segment[] }
  | { type: 'projects'; projects: ProjectCard[] }
  | { type: 'table'; rows: { label: Segment; description: string }[] };

export type OutputEntry = {
  /** Missing for output that no command produced, like the welcome. */
  prompt?: string;
  currentDirectory: string;
  output: Output[];
};
