import { Language } from '../i18n/messages';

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
  subDir?: DirectoryType[];
};
