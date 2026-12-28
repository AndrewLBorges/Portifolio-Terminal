import { messages } from '../i18n/messages';
import { DirectoryType } from '../types/directory';
import { complete } from './autocomplete';
import { executeCommand } from './commandEngine';
import { resolvePath } from './filesystem';
import { projectsOutput } from './projects';

const file = (name: string): DirectoryType => ({
  name,
  isFile: true,
  action: { type: 'external-link', url: `https://example.com/${name}` },
});
const note = (name: string): DirectoryType => ({
  name,
  isFile: true,
  content: { en: '# Hi\n- try `ls`', pt: '# Oi\n- use `ls`' },
});
const dir = (name: string, ...subDir: DirectoryType[]): DirectoryType => ({
  name,
  isFile: false,
  subDir,
});

const tree = dir(
  '',
  dir('notes', note('hello.md')),
  dir('socials', file('github'), file('linkedin')),
  dir('projects', dir('web', file('terminal')), file('web-notes'))
);

const run = (input: string, currentDirectory = '', language: 'en' | 'pt' = 'en') =>
  executeCommand(input, {
    currentDirectory,
    directoryTree: tree,
    language,
    messages: messages[language],
    view: '2d',
  });

const list = (input: string, currentDirectory = '') => {
  const output = run(input, currentDirectory).output?.[0];
  return output?.type === 'list' ? output.items : [];
};
const names = (input: string, currentDirectory = '') =>
  list(input, currentDirectory).map(({ text }) => text);

describe('resolvePath', () => {
  it.each([
    ['', 'socials', 'socials'],
    ['', 'projects/web/', 'projects/web'],
    ['', 'projects//web', 'projects/web'],
    ['socials', '../projects', 'projects'],
    ['socials', '.', 'socials'],
    ['socials', '', 'socials'],
    ['socials', '~', ''],
    ['socials', '~/projects', 'projects'],
    ['socials', '/', ''],
    ['socials', '/projects', 'projects'],
    ['projects/web', '../..', ''],
    ['', '../..', ''],
  ])('from "%s", "%s" is "%s"', (cwd, input, expected) => {
    expect(resolvePath(cwd, input, tree)?.path).toBe(expected);
  });

  it.each(['nope', 'nope/..', 'socials/github/..', '~socials'])(
    'rejects "%s"',
    (input) => {
      expect(resolvePath('', input, tree)).toBeNull();
    }
  );
});

describe('commands', () => {
  it('ls lists the given directory, at any depth', () => {
    expect(names('ls')).toEqual(['notes/', 'socials/', 'projects/']);
    expect(names('ls projects')).toEqual(['web/', 'web-notes']);
    expect(names('ls', 'projects/web')).toEqual(['terminal']);
    expect(names('ls -la socials')).toEqual(['github', 'linkedin']);
    expect(run('ls nope').error).toBe('ls: nope: No such file or folder');
  });

  it('ls entries carry commands that work from anywhere', () => {
    expect(list('ls ../projects', 'socials').map((i) => i.command)).toEqual([
      'ls ~/projects/web',
      'open ~/projects/web-notes',
    ]);
  });

  it('cat shows content in the current language', () => {
    expect(run('cat notes/hello.md').output).toEqual([
      { type: 'heading', text: 'Hi' },
      {
        type: 'text',
        segments: [
          { text: '• try ' },
          { text: 'ls', tone: 'command', command: 'ls' },
        ],
      },
    ]);
    expect(run('cat hello.md', 'notes', 'pt').output?.[0]).toEqual({
      type: 'heading',
      text: 'Oi',
    });
    expect(run('cat notes').error).toBe('cat: notes: Is a folder');
    expect(run('cat nope').error).toBe('cat: nope: No such file or folder');
  });

  it('open shows files that have text but no link', () => {
    expect(run('open notes/hello.md')).toEqual(run('cat notes/hello.md'));
    expect(list('ls notes')[0].command).toBe('cat ~/notes/hello.md');
  });

  it('cat shows where a link goes without opening it', () => {
    const result = run('cat socials/github');
    expect(result.action).toBeUndefined();
    expect(JSON.stringify(result.output)).toContain('open ~/socials/github');
  });

  it('project cards link to the demo before the code', () => {
    const card = projectsOutput(
      [
        {
          slug: 'x',
          name: { en: 'X', pt: 'X' },
          description: { en: 'Hi', pt: 'Oi' },
          tech: [],
          code: 'https://example.com/code',
          demo: 'https://example.com/demo',
        },
      ],
      'pt',
      messages.pt
    );
    expect(card).toMatchObject({
      projects: [
        {
          description: 'Oi',
          links: [
            { label: 'Ver no ar', url: 'https://example.com/demo' },
            { label: 'Ver código', url: 'https://example.com/code' },
          ],
        },
      ],
    });
  });

  it('view switches, toggles without an argument, and rejects others', () => {
    expect(run('view 3D').nextView).toBe('3d');
    expect(run('view').nextView).toBe('3d');
    expect(run('view 2d').nextView).toBe('2d');
    expect(run('view 4d').error).toContain('Unknown view');
  });

  it('lang switches language and rejects unknown ones', () => {
    expect(run('lang pt').nextLanguage).toBe('pt');
    expect(run('lang pt-BR').nextLanguage).toBe('pt');
    expect(run('lang').nextLanguage).toBeUndefined();
    expect(run('lang fr').error).toContain('Unknown language');
  });

  it('reports errors in the current language', () => {
    expect(run('cd nope', '', 'pt').error).toBe(
      'cd: nope: Arquivo ou pasta não encontrado'
    );
  });

  it('cd moves, goes home without arguments, and reports errors', () => {
    expect(run('cd ../projects', 'socials').nextDirectory).toBe('projects');
    expect(run('cd', 'socials').nextDirectory).toBe('');
    expect(run('cd nope').error).toBe('cd: nope: No such file or folder');
    expect(run('cd socials/github').error).toBe(
      'cd: socials/github: Not a folder'
    );
  });

  it('open and ./ run a file action', () => {
    const action = { type: 'external-link', url: 'https://example.com/github' };
    expect(run('open socials/github').action).toEqual(action);
    expect(run('./github', 'socials').action).toEqual(action);
    expect(run('open socials').error).toBe('open: socials: Is a folder');
  });

  it.each(['nope', 'constructor', '__proto__'])(
    'reports "%s" as not found',
    (input) => {
      expect(run(input).error).toBe(`${input}: command not found`);
    }
  );
});

describe('complete', () => {
  const tab = (input: string, cwd = '') =>
    complete(input, cwd, tree);

  it.each([
    ['o', 'open '],
    ['cl', 'clear '],
    ['cd so', 'cd socials/'],
    ['cd ~/so', 'cd ~/socials/'],
    ['open socials/g', 'open socials/github'],
    ['./so', './socials/'],
    ['open projects/w', 'open projects/web'],
    ['cd projects/w', 'cd projects/web/'],
    ['lang p', 'lang pt'],
    ['view 3', 'view 3d'],
    ['nope', 'nope'],
  ])('"%s" becomes "%s"', (input, value) => {
    expect(tab(input)).toEqual({ value, candidates: [] });
  });

  it('lists candidates when ambiguous, leaving the input alone', () => {
    expect(tab('c')).toEqual({ value: 'c', candidates: ['contact', 'cd', 'cat', 'clear'] });
    expect(tab('cd ')).toEqual({
      value: 'cd ',
      candidates: ['notes/', 'socials/', 'projects/'],
    });
  });
});
