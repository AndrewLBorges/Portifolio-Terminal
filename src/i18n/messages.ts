import { CommandName } from '../core/commandNames';
import { View } from '../core/views';

export const languages = ['en', 'pt'] as const;

export type Language = (typeof languages)[number];

export type Messages = {
  /** `Backticks` mark clickable commands. */
  welcome: string[];
  firstVisit: string;
  lastVisit: (date: string) => string;
  noteTitle: string;
  projectDemo: string;
  projectSite: string;
  projectCode: string;
  note: Record<
    'about' | 'projects' | 'skills' | 'experience' | 'contact' | 'ls' | 'clear' | 'help',
    string
  >;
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
  unknownView: string;
  viewFailed: string;
  viewHint: string;
  viewLoading: string;
  viewButton: Record<View, string>;
};

export const messages: Record<Language, Messages> = {
  en: {
    welcome: [
      "Hi, I'm Andrew. You just logged in to my portfolio.",
      'Type a command, like `ls`, or pick anything underlined.',
      'New here? Start with `about`, then see my `projects`.',
      'Miss the 90s? Lean back with `view 3d`.',
      'Prefere português? `lang pt`',
    ],
    firstVisit: 'First login from this browser',
    lastVisit: (date) => `Last login: ${date}`,
    noteTitle: 'Cheat sheet',
    projectDemo: 'See it live',
    projectSite: 'Visit website',
    projectCode: 'View code',
    note: {
      about: 'who I am',
      projects: 'my stuff',
      skills: 'what I use',
      experience: 'past work',
      contact: 'say hi',
      ls: 'look around',
      clear: 'tidy up',
      help: 'all the rest',
    },
    inputLabel: 'Terminal input',
    outputLabel: 'Terminal output',
    quickCommandsLabel: 'Quick commands',
    commands: {
      help: { usage: 'help', description: 'Show this list' },
      about: { usage: 'about', description: 'Who I am' },
      projects: { usage: 'projects', description: 'What I have built' },
      skills: { usage: 'skills', description: 'What I work with' },
      experience: { usage: 'experience', description: 'Where I have worked' },
      contact: { usage: 'contact', description: 'How to reach me' },
      ls: { usage: 'ls [folder]', description: 'List what is in a folder' },
      cd: { usage: 'cd <folder>', description: 'Go to a folder' },
      cat: { usage: 'cat <file>', description: 'Read a file' },
      open: { usage: 'open <file>', description: 'Open a file or link' },
      lang: { usage: 'lang [en|pt]', description: 'Change the language' },
      view: { usage: 'view [2d|3d]', description: 'Switch between 2D and 3D' },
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
    unknownView: 'Unknown view. Available: 2d, 3d',
    viewFailed: 'This browser could not show the 3D view.',
    viewHint: 'Click the screen to lean in, or a floppy disk to load a project. Drag to look around.',
    viewLoading: 'Loading...',
    // Each view's button leads to the other one
    viewButton: { '2d': 'View in 3D', '3d': 'Back to 2D' },
  },
  pt: {
    welcome: [
      'Oi, sou Andrew. Você acabou de entrar no meu portfólio.',
      'Digite um comando, como `ls`, ou escolha qualquer item sublinhado.',
      'Primeira vez aqui? Comece por `about` e depois veja `projects`.',
      'Com saudade dos anos 90? Afaste a cadeira com `view 3d`.',
      'Prefer English? `lang en`',
    ],
    firstVisit: 'Primeiro acesso neste navegador',
    lastVisit: (date) => `Último acesso: ${date}`,
    noteTitle: 'Colinha',
    projectDemo: 'Ver no ar',
    projectSite: 'Visitar site',
    projectCode: 'Ver código',
    note: {
      about: 'quem eu sou',
      projects: 'o que eu fiz',
      skills: 'o que eu uso',
      experience: 'carreira',
      contact: 'dê um oi',
      ls: 'explorar',
      clear: 'limpar tudo',
      help: 'todo o resto',
    },
    inputLabel: 'Entrada do terminal',
    outputLabel: 'Saída do terminal',
    quickCommandsLabel: 'Comandos rápidos',
    commands: {
      help: { usage: 'help', description: 'Mostra esta lista' },
      about: { usage: 'about', description: 'Quem eu sou' },
      projects: { usage: 'projects', description: 'O que eu já construí' },
      skills: { usage: 'skills', description: 'Com o que eu trabalho' },
      experience: { usage: 'experience', description: 'Onde já trabalhei' },
      contact: { usage: 'contact', description: 'Como falar comigo' },
      ls: { usage: 'ls [pasta]', description: 'Lista o conteúdo de uma pasta' },
      cd: { usage: 'cd <pasta>', description: 'Entra em uma pasta' },
      cat: { usage: 'cat <arquivo>', description: 'Lê um arquivo' },
      open: { usage: 'open <arquivo>', description: 'Abre um arquivo ou link' },
      lang: { usage: 'lang [en|pt]', description: 'Muda o idioma' },
      view: { usage: 'view [2d|3d]', description: 'Alterna entre 2D e 3D' },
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
    unknownView: 'Visualização desconhecida. Disponíveis: 2d, 3d',
    viewFailed: 'Este navegador não conseguiu mostrar a versão 3D.',
    viewHint: 'Clique na tela para chegar perto, ou em um disquete para abrir um projeto. Arraste para olhar em volta.',
    viewLoading: 'Carregando...',
    viewButton: { '2d': 'Ver em 3D', '3d': 'Voltar ao 2D' },
  },
};
