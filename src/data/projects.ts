import { Project } from '../types/project';

// Each entry becomes a card in `projects` and a file in the projects folder.
export const projects: Project[] = [
  {
    slug: 'terminal-portfolio',
    name: { en: 'Terminal portfolio', pt: 'Portfólio em terminal' },
    description: {
      en: 'This site: a portfolio you explore like a terminal, by typing or by clicking, in English and Portuguese.',
      pt: 'Este site: um portfólio que você explora como um terminal, digitando ou clicando, em português e inglês.',
    },
    tech: ['React', 'TypeScript', 'Vite', 'styled-components'],
    code: 'https://github.com/AndrewLBorges/Portifolio-Terminal',
  },
];
