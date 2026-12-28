import { RefObject, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import type { Room as RoomControls } from './createRoom';

const Host = styled.div`
    position: fixed;
    inset: 0;
    overflow: hidden;
`

type RoomProps = {
  screenRef: RefObject<HTMLElement | null>;
  leaving: boolean;
  onReady: () => void;
  onLeft: () => void;
  onFail: () => void;
};

/** The 3D view. Its code is only downloaded when it is first shown. */
const Room = ({ screenRef, leaving, onReady, onLeft, onFail }: RoomProps) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<RoomControls>();
  const callbacks = useRef({ onReady, onLeft, onFail });

  useEffect(() => {
    callbacks.current = { onReady, onLeft, onFail };
  });

  useEffect(() => {
    let cancelled = false;
    let created: RoomControls | undefined;

    import('./createRoom')
      .then(({ createRoom }) => {
        if (cancelled || !hostRef.current || !screenRef.current) return;
        created = createRoom(hostRef.current, screenRef.current);
        setRoom(created);
        callbacks.current.onReady();
      })
      .catch(() => {
        if (!cancelled) callbacks.current.onFail();
      });

    return () => {
      cancelled = true;
      created?.dispose();
    };
  }, [screenRef]);

  useEffect(() => {
    if (leaving) room?.leave(() => callbacks.current.onLeft());
    else room?.enter();
  }, [room, leaving]);

  return <Host ref={hostRef} aria-hidden="true" />;
};

export default Room;
