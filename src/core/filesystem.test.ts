import { DirectoryType } from '../types/directory';
import { complete } from './autocomplete';
import { executeCommand } from './commandEngine';
import { commandNames } from './commands';
import { resolvePath } from './filesystem';

const file = (name: string): DirectoryType => ({
  name,
  isFile: true,
  action: { type: 'external-link', url: `https://example.com/${name}` },
});
const dir = (name: string, ...subDir: DirectoryType[]): DirectoryType => ({
  name,
  isFile: false,
  subDir,
});

const tree = dir(
  '',
  dir('socials', file('github'), file('linkedin')),
  dir('projects', dir('web', file('terminal')), file('web-notes'))
);

const run = (input: string, currentDirectory = '') =>
  executeCommand(input, { currentDirectory, directoryTree: tree });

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
    expect(run('ls').output).toEqual(['socials', 'projects']);
    expect(run('ls projects').output).toEqual(['web', 'web-notes']);
    expect(run('ls', 'projects/web').output).toEqual(['terminal']);
    expect(run('ls -la socials').output).toEqual(['github', 'linkedin']);
    expect(run('ls nope').error).toEqual([
      'ls: nope: No such file or directory',
    ]);
  });

  it('cd moves, goes home without arguments, and reports errors', () => {
    expect(run('cd ../projects', 'socials').nextDirectory).toBe('projects');
    expect(run('cd', 'socials').nextDirectory).toBe('');
    expect(run('cd nope').error).toEqual([
      'cd: nope: No such file or directory',
    ]);
    expect(run('cd socials/github').error).toEqual([
      'cd: socials/github: Not a directory',
    ]);
  });

  it('open and ./ run a file action', () => {
    const action = { type: 'external-link', url: 'https://example.com/github' };
    expect(run('open socials/github').action).toEqual(action);
    expect(run('./github', 'socials').action).toEqual(action);
    expect(run('open socials').error).toEqual(['open: socials: Is a directory']);
  });

  it.each(['nope', 'constructor', '__proto__'])(
    'reports "%s" as not found',
    (input) => {
      expect(run(input).error).toEqual([`${input}: command not found`]);
    }
  );
});

describe('complete', () => {
  const tab = (input: string, cwd = '') =>
    complete(input, cwd, tree, commandNames);

  it.each([
    ['o', 'open '],
    ['cl', 'clear '],
    ['cd so', 'cd socials/'],
    ['cd ~/so', 'cd ~/socials/'],
    ['open socials/g', 'open socials/github'],
    ['./so', './socials/'],
    ['open projects/w', 'open projects/web'],
    ['cd projects/w', 'cd projects/web/'],
    ['nope', 'nope'],
  ])('"%s" becomes "%s"', (input, value) => {
    expect(tab(input)).toEqual({ value, candidates: [] });
  });

  it('lists candidates when ambiguous, leaving the input alone', () => {
    expect(tab('c')).toEqual({ value: 'c', candidates: ['cd', 'clear'] });
    expect(tab('cd ')).toEqual({
      value: 'cd ',
      candidates: ['socials/', 'projects/'],
    });
  });
});
