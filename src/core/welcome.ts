import { Messages } from '../i18n/messages';
import { Output } from '../types/output';
import { richText } from './output';

export const welcomeOutput = (messages: Messages): Output[] => [
  { type: 'title', text: 'Andrew Borges' },
  ...messages.welcome.map(richText),
];
