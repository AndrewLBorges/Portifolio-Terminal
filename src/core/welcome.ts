import { Language, Messages } from '../i18n/messages';
import { Output } from '../types/output';
import { richText } from './output';

const formatDate = (date: Date, language: Language) =>
  new Intl.DateTimeFormat(language === 'pt' ? 'pt-BR' : 'en-US', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);

export const welcomeOutput = (
  messages: Messages,
  language: Language,
  lastVisit: Date | null
): Output[] => [
  {
    type: 'text',
    segments: [
      {
        text: lastVisit
          ? messages.lastVisit(formatDate(lastVisit, language))
          : messages.firstVisit,
        tone: 'muted',
      },
    ],
  },
  { type: 'banner', text: 'Andrew Borges' },
  ...messages.welcome.map(richText),
];
