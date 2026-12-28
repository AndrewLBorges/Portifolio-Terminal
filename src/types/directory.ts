import { Language } from '../i18n/messages';
import { Project } from './project';

export type FileAction = {
  type: 'external-link';
  url: string;
};

export type DirectoryType = {
  name: string;
  isFile: boolean;
  action?: FileAction;
  /** Text shown by `cat`. See parseContent for the format. */
  content?: Record<Language, string>;
  /** Shown by `cat` as a card. */
  project?: Project;
  subDir?: DirectoryType[];
};
