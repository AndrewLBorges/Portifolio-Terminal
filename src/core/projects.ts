import { Language, Messages } from '../i18n/messages';
import { Output } from '../types/output';
import { Project } from '../types/project';

export const projectsOutput = (
  projects: Project[],
  language: Language,
  messages: Messages
): Output => ({
  type: 'projects',
  projects: projects.map(({ name, description, tech, demo, site, code }) => ({
    name: name[language],
    description: description[language],
    tech,
    links: [
      ...(demo ? [{ label: messages.projectDemo, url: demo }] : []),
      ...(site ? [{ label: messages.projectSite, url: site }] : []),
      ...(code ? [{ label: messages.projectCode, url: code }] : []),
    ],
  })),
});
