import { parseLanguage } from '../../i18n/language';
import { messages as allMessages } from '../../i18n/messages';
import { richText } from '../output';
import { CommandHandler } from '../types';

export const langCommand: CommandHandler = (arg, { messages }) => {
  if (!arg) return { output: [richText(messages.currentLanguage)] };

  const language = parseLanguage(arg);
  if (!language) return { error: `lang: ${arg}: ${messages.unknownLanguage}` };

  return {
    output: [richText(allMessages[language].languageChanged)],
    nextLanguage: language,
  };
};
