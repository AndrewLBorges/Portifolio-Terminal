import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Terminal from '.';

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
    expect(log.children).toHaveLength(2);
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
  });

  it('completes with Tab and lists ambiguous matches', async () => {
    const { user, input, log } = setup();
    await user.type(input, 'cd so{Tab}');
    expect(input).toHaveValue('cd socials/');
    await user.clear(input);
    await user.type(input, 'c{Tab}');
    expect(input).toHaveValue('c');
    expect(log).toHaveTextContent('cdclear');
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
});
