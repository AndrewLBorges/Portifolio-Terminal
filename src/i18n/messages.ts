import { CommandName } from '../core/commandNames';

export const languages = ['en', 'pt'] as const;

export type Language = (typeof languages)[number];

export type Messages = {
  /** `Backticks` mark clickable commands. */
  welcome: string[];
  inputLabel: string;
  outputLabel: string;
  quickCommandsLabel: string;
  commands: Record<CommandName, { usage: string; description: string }>;
  shortcuts: string;
  commandNotFound: string;
  commandNotFoundHint: string;
  notFound: string;
  notADirectory: string;
  isADirectory: string;
  missingFile: string;
  noAction: string;
  opening: (name: string) => string;
  languageChanged: string;
  currentLanguage: string;
  unknownLanguage: string;
};

export const messages: Record<Language, Messages> = {
  en: {
    welcome: [
      'Welcome to my portfolio. It works like a terminal: type a command, or select any underlined one.',
      'Start with `about` to meet me, `ls` to look around, or `help` to see every command.',
      'Prefere português? `lang pt`',
    ],
    inputLabel: 'Terminal input',
    outputLabel: 'Terminal output',
    quickCommandsLabel: 'Quick commands',
    commands: {
      help: { usage: 'help', description: 'Show this list' },
      about: { usage: 'about', description: 'Who I am' },
      skills: { usage: 'skills', description: 'What I work with' },
      experience: { usage: 'experience', description: 'Where I have worked' },
      contact: { usage: 'contact', description: 'How to reach me' },
      ls: { usage: 'ls [folder]', description: 'List what is in a folder' },
      cd: { usage: 'cd <folder>', description: 'Go to a folder' },
      cat: { usage: 'cat <file>', description: 'Read a file' },
      open: { usage: 'open <file>', description: 'Open a file or link' },
      lang: { usage: 'lang [en|pt]', description: 'Change the language' },
      clear: { usage: 'clear', description: 'Clear the screen' },
    },
    shortcuts: 'Tab completes, ↑ and ↓ browse past commands, Ctrl+L clears.',
    commandNotFound: 'command not found',
    commandNotFoundHint: 'Type `help` to see every command.',
    notFound: 'No such file or folder',
    notADirectory: 'Not a folder',
    isADirectory: 'Is a folder',
    missingFile: 'missing file name',
    noAction: 'Nothing to open',
    opening: (name) => `Opening ${name}...`,
    languageChanged: 'Language set to English. Type `help` to see every command.',
    currentLanguage: 'Current language: English. Switch with `lang pt`',
    unknownLanguage: 'Unknown language. Available: en, pt',
  },
  pt: {
    welcome: [
      'Boas-vindas ao meu portfólio. Ele funciona como um terminal: digite um comando ou selecione qualquer um sublinhado.',
      'Comece com `about` para me conhecer, `ls` para explorar, ou `help` para ver todos os comandos.',
      'Prefer English? `lang en`',
    ],
    inputLabel: 'Entrada do terminal',
    outputLabel: 'Saída do terminal',
    quickCommandsLabel: 'Comandos rápidos',
    commands: {
      help: { usage: 'help', description: 'Mostra esta lista' },
      about: { usage: 'about', description: 'Quem eu sou' },
      skills: { usage: 'skills', description: 'Com o que eu trabalho' },
      experience: { usage: 'experience', description: 'Onde já trabalhei' },
      contact: { usage: 'contact', description: 'Como falar comigo' },
      ls: { usage: 'ls [pasta]', description: 'Lista o conteúdo de uma pasta' },
      cd: { usage: 'cd <pasta>', description: 'Entra em uma pasta' },
      cat: { usage: 'cat <arquivo>', description: 'Lê um arquivo' },
      open: { usage: 'open <arquivo>', description: 'Abre um arquivo ou link' },
      lang: { usage: 'lang [en|pt]', description: 'Muda o idioma' },
      clear: { usage: 'clear', description: 'Limpa a tela' },
    },
    shortcuts:
      'Tab completa, ↑ e ↓ percorrem os comandos anteriores, Ctrl+L limpa.',
    commandNotFound: 'comando não encontrado',
    commandNotFoundHint: 'Digite `help` para ver todos os comandos.',
    notFound: 'Arquivo ou pasta não encontrado',
    notADirectory: 'Não é uma pasta',
    isADirectory: 'É uma pasta',
    missingFile: 'falta o nome do arquivo',
    noAction: 'Nada para abrir',
    opening: (name) => `Abrindo ${name}...`,
    languageChanged:
      'Idioma alterado para português. Digite `help` para ver todos os comandos.',
    currentLanguage: 'Idioma atual: português. Mude com `lang en`',
    unknownLanguage: 'Idioma desconhecido. Disponíveis: en, pt',
  },
};
