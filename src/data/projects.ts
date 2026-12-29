import { Project } from '../types/project';

// Each entry becomes a card in `projects` and a file in the projects folder.
export const projects: Project[] = [
  {
    slug: 'caramelos-do-vale',
    name: { en: 'Caramelos do Vale', pt: 'Caramelos do Vale' },
    description: {
      en: 'An NGO that rescues and cares for abandoned dogs on a campus of UFRGS, a university in southern Brazil. I helped develop the backend that manages its pets, adoptions, sponsorships and veterinary care, and I set up and host it in the cloud.',
      pt: 'Uma ONG que resgata e cuida de cães abandonados no Campus do Vale da UFRGS. Ajudei a desenvolver o backend que gerencia pets, adoções, apadrinhamentos e cuidados veterinários, e cuido da configuração e hospedagem na nuvem.',
    },
    tech: ['NestJS', 'PostgreSQL', 'Docker', 'Cloudinary', 'Oracle Cloud'],
    site: 'https://www.caramelosdovale.com.br/',
  },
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
