import { RefObject, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import type { Room as RoomControls } from './createRoom';
import type { DiskInfo } from './disks';

const Host = styled.div`
    position: fixed;
    inset: 0;
    overflow: hidden;
`

type RoomProps = {
  screenRef: RefObject<HTMLElement | null>;
  leaving: boolean;
  /** One floppy disk each. Memoize it: a new list redraws the labels. */
  disks: DiskInfo[];
  onDiskInserted: (slug: string) => void;
  onReady: () => void;
  onLeft: () => void;
  onFail: () => void;
};

/** The 3D view. Its code is only downloaded when it is first shown. */
const Room = ({
  screenRef,
  leaving,
  disks,
  onDiskInserted,
  onReady,
  onLeft,
  onFail,
}: RoomProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<RoomControls>();
  const latest = useRef({ disks, onDiskInserted, onReady, onLeft, onFail });

  useEffect(() => {
    latest.current = { disks, onDiskInserted, onReady, onLeft, onFail };
  });

  useEffect(() => {
    let cancelled = false;
    let created: RoomControls | undefined;

    import('./createRoom')
      .then(({ createRoom }) => {
        if (cancelled || !hostRef.current || !screenRef.current) return;
        created = createRoom(
          hostRef.current,
          screenRef.current,
          latest.current.disks,
          (slug) => latest.current.onDiskInserted(slug)
        );
        setRoom(created);
        latest.current.onReady();
      })
      .catch(() => {
        if (!cancelled) latest.current.onFail();
      });

    return () => {
      cancelled = true;
      created?.dispose();
    };
  }, [screenRef]);

  useEffect(() => {
    if (leaving) room?.leave(() => latest.current.onLeft());
    else room?.enter();
  }, [room, leaving]);

  useEffect(() => room?.renameDisks(disks), [room, disks]);

  return <Host ref={hostRef} aria-hidden="true" />;
};

export default Room;
