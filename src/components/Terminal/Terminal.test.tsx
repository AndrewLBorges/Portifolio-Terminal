import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Terminal from '.';
import { detectLanguage } from '../../i18n/language';

beforeEach(() => localStorage.clear());

const setup = () => {
  render(<Terminal />);
  return {
    user: userEvent.setup(),
    input: screen.getByRole('textbox', { name: 'Terminal input' }),
    log: screen.getByRole('log'),
  };
};

describe('Terminal', () => {
  it('echoes commands with the directory they ran in', async () => {
    const { user, input, log } = setup();
    await user.type(input, 'cd socials{Enter}ls{Enter}');
    expect(log).toHaveTextContent(
      'visitor@andrew:~$ cd socialsvisitor@andrew:~/socials$ lsgithublinkedin'
    );
    expect(input).toHaveValue('');
  });

  it('echoes an empty line without adding it to the history', async () => {
    const { user, input, log } = setup();
    await user.type(input, 'ls{Enter}{Enter}');
    expect(log.children).toHaveLength(3);
    await user.keyboard('{ArrowUp}');
    expect(input).toHaveValue('ls');
    await user.keyboard('{ArrowDown}');
    expect(input).toHaveValue('');
  });

  it('clears with the command and with Ctrl+L', async () => {
    const { user, input, log } = setup();
    await user.type(input, 'ls{Enter}clear{Enter}');
    expect(log).toBeEmptyDOMElement();
    await user.type(input, 'ls{Enter}{Control>}l{/Control}');
    expect(log).toBeEmptyDOMElement();
    expect(
      screen.getByRole('heading', { name: 'Andrew Borges' })
    ).toBeInTheDocument();
  });

  it('completes with Tab and lists ambiguous matches', async () => {
    const { user, input, log } = setup();
    await user.type(input, 'cd so{Tab}');
    expect(input).toHaveValue('cd socials/');
    await user.clear(input);
    await user.type(input, 'c{Tab}');
    expect(input).toHaveValue('c');
    expect(log).toHaveTextContent('contactcdcatclear');
  });

  it('lets the keyboard leave, and a click bring focus back', async () => {
    const { user, input, log } = setup();
    expect(input).toHaveFocus();
    await user.tab();
    expect(input).not.toHaveFocus();
    await user.click(log);
    expect(input).toHaveFocus();
    await user.keyboard('ls');
    await user.tab({ shift: true });
    expect(input).not.toHaveFocus();
  });

  describe('on touch screens', () => {
    beforeEach(() => {
      vi.stubGlobal('matchMedia', (query: string) => ({
        matches: query === '(pointer: coarse)',
      }));
    });
    afterEach(() => vi.unstubAllGlobals());

    const getNoteButton = () =>
      screen.getByRole('button', { name: 'Cheat sheet', hidden: true });

    it('keeps the keyboard closed while the note is used', async () => {
      const { user, input, log } = setup();
      expect(input).not.toHaveFocus();
      await user.click(getNoteButton());
      expect(getNoteButton()).toHaveAttribute('aria-expanded', 'true');
      expect(input).not.toHaveFocus();
      await user.click(log);
      expect(getNoteButton()).toHaveAttribute('aria-expanded', 'false');
      expect(input).not.toHaveFocus();
      await user.click(log);
      expect(input).toHaveFocus();
    });

    it('closes the keyboard for the note and for quick commands', async () => {
      const { user, input } = setup();
      await user.click(input);
      await user.click(getNoteButton());
      expect(input).not.toHaveFocus();
      await user.click(input);
      const bar = screen.getByRole('navigation', { hidden: true });
      await user.click(
        within(bar).getByRole('button', { name: 'ls', hidden: true })
      );
      expect(input).not.toHaveFocus();
    });
  });

  it('opens links in a new tab', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const { user, input } = setup();
    await user.type(input, './socials/github{Enter}');
    expect(open).toHaveBeenCalledWith(
      'https://github.com/AndrewLBorges',
      '_blank',
      'noopener,noreferrer'
    );
    open.mockRestore();
  });

  it('greets visitors, and runs commands they click', async () => {
    const { user, input, log } = setup();
    expect(
      screen.getByRole('heading', { name: 'Andrew Borges' })
    ).toBeInTheDocument();
    await user.click(within(log).getByRole('button', { name: 'ls' }));
    await user.click(within(log).getByRole('button', { name: 'socials/' }));
    expect(log).toHaveTextContent('visitor@andrew:~$ ls ~/socialsgithub');
    expect(input).toHaveFocus();
  });

  it('types commands that need an argument instead of running them', async () => {
    const { user, input, log } = setup();
    await user.type(input, 'help{Enter}');
    await user.click(within(log).getByRole('button', { name: 'cd <folder>' }));
    expect(input).toHaveValue('cd ');
  });

  it('keeps a half-typed command when another one is clicked', async () => {
    const { user, input, log } = setup();
    await user.type(input, 'open soc');
    await user.click(within(log).getByRole('button', { name: 'ls' }));
    expect(input).toHaveValue('open soc');
  });

  it('switches language and remembers it', async () => {
    const { user, input, log } = setup();
    await user.type(input, 'lang pt{Enter}nada{Enter}');
    expect(log).toHaveTextContent('Idioma alterado para português');
    expect(log).toHaveTextContent('nada: comando não encontrado');
    expect(document.documentElement.lang).toBe('pt');
    expect(detectLanguage()).toBe('pt');
  });

  it("starts in the browser's language", () => {
    const languages = vi
      .spyOn(navigator, 'languages', 'get')
      .mockReturnValue(['fr-FR', 'pt-BR', 'en-US']);
    render(<Terminal />);
    expect(screen.getByRole('log')).toHaveTextContent('Oi, sou Andrew');
    languages.mockRestore();
  });

  it.each(['about', 'skills', 'experience', 'contact'])(
    '%s shows its page from any folder, in both languages',
    async (command) => {
      const { user, input } = setup();
      await user.type(input, `cd socials{Enter}${command}{Enter}`);
      await user.type(input, `lang pt{Enter}${command}{Enter}`);
      expect(
        screen.getAllByRole('heading', { level: 2 }).length
      ).toBeGreaterThanOrEqual(2);
      expect(screen.queryByText(/No such file|não encontrado/)).toBeNull();
    }
  );

  it('runs commands from the sticky note', async () => {
    const { user, input, log } = setup();
    const note = screen.getByRole('complementary', { hidden: true });
    await user.click(
      within(note).getByRole('button', { name: /^contact/, hidden: true })
    );
    expect(log).toHaveTextContent('visitor@andrew:~$ contact');
    expect(input).toHaveFocus();
  });

  it('greets returning visitors with their last visit', () => {
    const first = render(<Terminal />);
    expect(screen.getByRole('log')).toHaveTextContent('First login');
    first.unmount();
    render(<Terminal />);
    expect(screen.getByRole('log')).toHaveTextContent('Last login: ');
  });

  it.each(['projects', 'cat projects/terminal-portfolio'])(
    '%s shows the project card in the current language',
    async (command) => {
      const { user, input } = setup();
      await user.type(input, `${command}{Enter}`);
      expect(
        screen.getByRole('link', { name: 'View code: Terminal portfolio' })
      ).toHaveAttribute(
        'href',
        'https://github.com/AndrewLBorges/Portifolio-Terminal'
      );
      await user.type(input, `lang pt{Enter}${command}{Enter}`);
      expect(
        screen.getByRole('link', { name: 'Ver código: Portfólio em terminal' })
      ).toBeInTheDocument();
    }
  );

  it('stays in 2D, and says so, when 3D is not available', async () => {
    // What a browser without WebGL does
    const getContext = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(null);
    const logged = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { user, input } = setup();
    await user.type(input, 'view 3d{Enter}');
    expect(
      await screen.findByText(/could not show the 3D view/, {}, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'View in 3D' })
    ).toBeInTheDocument();
    getContext.mockRestore();
    logged.mockRestore();
  });
});
