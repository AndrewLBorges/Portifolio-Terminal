import { createDisks } from './disks';

const setup = () => {
  // jsdom has no canvas to draw the labels on
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  const inserted = vi.fn();
  const disks = createDisks(
    [
      { slug: 'one', name: 'One' },
      { slug: 'two', name: 'Two' },
    ],
    inserted
  );
  disks.place(false);
  const settle = () => {
    let frames = 0;
    while (disks.update(0.016) && frames < 1000) frames += 1;
    expect(frames).toBeLessThan(1000);
  };
  const [one, , two] = disks.group.children;
  return { disks, inserted, settle, one, two };
};

afterEach(() => vi.restoreAllMocks());

describe('disks', () => {
  it('reports a disk once, when it is in the drive', () => {
    const { disks, inserted, settle } = setup();
    disks.toggle('one');
    disks.update(0.016);
    expect(inserted).not.toHaveBeenCalled();
    settle();
    settle();
    expect(inserted.mock.calls).toEqual([['one']]);
  });

  it('ejects the disk in the drive before taking another', () => {
    const { disks, inserted, settle, one, two } = setup();
    const home = one.position.clone();
    disks.toggle('one');
    settle();
    const slot = one.position.clone();
    disks.toggle('two');
    settle();
    expect(one.position.distanceTo(home)).toBeLessThan(0.001);
    expect(two.position.distanceTo(slot)).toBeLessThan(0.001);
    expect(inserted.mock.calls).toEqual([['one'], ['two']]);
  });

  it('ejects a disk when it is picked again', () => {
    const { disks, inserted, settle, one } = setup();
    const home = one.position.clone();
    disks.toggle('one');
    settle();
    disks.toggle('one');
    settle();
    expect(one.position.distanceTo(home)).toBeLessThan(0.001);
    expect(inserted).toHaveBeenCalledTimes(1);
  });
});
