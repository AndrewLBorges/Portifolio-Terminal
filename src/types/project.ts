import { Language } from '../i18n/messages';

export type Project = {
  /** File name in the projects folder. */
  slug: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  tech: string[];
  code?: string;
  /** Where to try it. When there is one, `open` goes here, not to the code. */
  demo?: string;
  /** The client's website, when the work itself can't be seen there. */
  site?: string;
};
