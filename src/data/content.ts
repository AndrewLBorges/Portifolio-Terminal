import { Language } from '../i18n/messages';

// "# " starts a heading, "- " a list item, and `backticks` a clickable command.
// Text still to be written is marked [PLACEHOLDER].
type Content = Record<Language, string>;

export const about: Content = {
  en: `
    # About me
    [PLACEHOLDER] Who I am and what I do.
    [PLACEHOLDER] What I am looking for.
    See also: \`skills\`, \`experience\`, \`contact\`
  `,
  pt: `
    # Sobre mim
    [PLACEHOLDER] Quem eu sou e o que eu faço.
    [PLACEHOLDER] O que estou buscando.
    Veja também: \`skills\`, \`experience\`, \`contact\`
  `,
};

export const skills: Content = {
  en: `
    # Skills
    - [PLACEHOLDER] Languages
    - [PLACEHOLDER] Frameworks
    - [PLACEHOLDER] Tools
  `,
  pt: `
    # Habilidades
    - [PLACEHOLDER] Linguagens
    - [PLACEHOLDER] Frameworks
    - [PLACEHOLDER] Ferramentas
  `,
};

export const experience: Content = {
  en: `
    # [PLACEHOLDER] Role, Company (start - end)
    - [PLACEHOLDER] What I did and what came of it.
    # [PLACEHOLDER] Role, Company (start - end)
    - [PLACEHOLDER] What I did and what came of it.
  `,
  pt: `
    # [PLACEHOLDER] Cargo, Empresa (início - fim)
    - [PLACEHOLDER] O que eu fiz e qual foi o resultado.
    # [PLACEHOLDER] Cargo, Empresa (início - fim)
    - [PLACEHOLDER] O que eu fiz e qual foi o resultado.
  `,
};

export const contact: Content = {
  en: `
    # Contact
    - GitHub: \`open ~/socials/github\`
    - LinkedIn: \`open ~/socials/linkedin\`
    - [PLACEHOLDER] Email
  `,
  pt: `
    # Contato
    - GitHub: \`open ~/socials/github\`
    - LinkedIn: \`open ~/socials/linkedin\`
    - [PLACEHOLDER] E-mail
  `,
};

export const terminalPortfolio: Content = {
  en: `
    # Terminal portfolio
    This site: a portfolio you explore like a terminal, in English and Portuguese.
    Built with React, TypeScript and Vite.
  `,
  pt: `
    # Portfólio em terminal
    Este site: um portfólio que você explora como um terminal, em português e inglês.
    Feito com React, TypeScript e Vite.
  `,
};
