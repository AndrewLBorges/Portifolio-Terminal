import { DirectoryType } from '../types/directory';

export const directoryTree: DirectoryType = {
  name: '',
  subDir: [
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
