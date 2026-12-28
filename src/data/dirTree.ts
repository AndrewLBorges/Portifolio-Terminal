import { DirectoryType } from '../types/directory';
import {
  about,
  contact,
  experience,
  skills,
  terminalPortfolio,
} from './content';

export const directoryTree: DirectoryType = {
  name: '',
  subDir: [
    { name: 'about.md', isFile: true, content: about },
    { name: 'skills.md', isFile: true, content: skills },
    { name: 'experience.md', isFile: true, content: experience },
    { name: 'contact.md', isFile: true, content: contact },
    {
      name: 'socials',
      subDir: [
        {
          name: 'github',
          isFile: true,
          action: {
            type: 'external-link',
            url: 'https://github.com/AndrewLBorges',
          },
        },
        {
          name: 'linkedin',
          isFile: true,
          action: {
            type: 'external-link',
            url: 'https://www.linkedin.com/in/andrew-borges/',
          },
        },
      ],
      isFile: false,
    },
    {
      name: 'projects',
      subDir: [
        {
          name: 'terminal-portfolio',
          isFile: true,
          content: terminalPortfolio,
          action: {
            type: 'external-link',
            url: 'https://github.com/AndrewLBorges/Portifolio-Terminal',
          },
        },
      ],
      isFile: false,
    },
  ],
  isFile: false,
};
