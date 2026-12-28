import {
  MouseEvent,
  useEffect,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import { complete } from '../../core/autocomplete';
import { executeCommand } from '../../core/commandEngine';
import { errorText } from '../../core/output';
import { View } from '../../core/views';
import { directoryTree } from '../../data/dirTree';
import { projects } from '../../data/projects';
import { detectLanguage, saveLanguage } from '../../i18n/language';
import { loadLastVisit, saveVisit } from '../../visits/lastVisit';
import { messages as allMessages } from '../../i18n/messages';
import { FileAction } from '../../types/directory';
import { Output } from '../../types/output';
import Banner from '../Banner';
import CommandLine from '../CommandLine';
import HistoryLog from '../HistoryLog';
import QuickCommands from '../QuickCommands';
import Room from '../Room';
import StickyNote from '../StickyNote';
import { isTouchScreen } from '../touch';
import { useTerminalKeyboard } from './hooks/useTerminalKeyboard';
import { createInitialState, terminalReducer } from './reducer';
import {
  Container,
  Controls,
  Frame,
  Hint,
  Screen,
  ViewButton,
} from './styles';

const NOTE_ID = 'sticky-note';

const Terminal = () => {
  const [state, dispatch] = useReducer(terminalReducer, undefined, () =>
    createInitialState(detectLanguage(), loadLastVisit())
  );
  // Only matters on small screens; on wide ones the note is always visible
  const [noteOpen, setNoteOpen] = useState(false);
  const [view, setView] = useState<View>('2d');
  // The room stays while the camera moves back into the screen, and the
  // terminal only moves onto the monitor once the room has loaded
  const [roomShown, setRoomShown] = useState(false);
  const [onMonitor, setOnMonitor] = useState(false);
  const [hintShown, setHintShown] = useState(true);
  const frameRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messages = allMessages[state.language];

  const disks = useMemo(
    () =>
      projects.map(({ slug, name }) => ({ slug, name: name[state.language] })),
    [state.language]
  );

  useEffect(() => {
    document.documentElement.lang = state.language;
  }, [state.language]);

  useEffect(saveVisit, []);

  // Keep the prompt in view after new output, or when a long command wraps
  useLayoutEffect(() => {
    const screen = screenRef.current;
    if (screen) screen.scrollTop = screen.scrollHeight;
  }, [state.outputHistory, state.command, onMonitor]);

  const changeView = (next: View) => {
    setView(next);
    if (next === '3d') setRoomShown(true);
    // Nothing to move back from if it was still loading
    else if (!onMonitor) setRoomShown(false);
  };

  const closeRoom = () => {
    setView('2d');
    setRoomShown(false);
    setOnMonitor(false);
  };

  const handleRoomFail = () => {
    closeRoom();
    dispatch({
      type: 'ADD_OUTPUT',
      payload: {
        currentDirectory: state.currentDirectory,
        output: [errorText(messages.viewFailed)],
      },
    });
  };

  const setCommand = (command: string) => {
    dispatch({ type: 'SET_COMMAND', payload: command });
  };

  const addOutput = (prompt: string, output: Output[]) => {
    dispatch({
      type: 'ADD_OUTPUT',
      payload: { prompt, output, currentDirectory: state.currentDirectory },
    });
  };

  const autoComplete = () => {
    const { value, candidates } = complete(
      state.command,
      state.currentDirectory,
      directoryTree
    );

    if (candidates.length > 0) {
      addOutput(state.command, [
        { type: 'list', items: candidates.map((text) => ({ text })) },
      ]);
    }
    setCommand(value);
  };

  const handleFileAction = (action: FileAction) => {
    switch (action.type) {
      case 'external-link':
        window.open(action.url, '_blank', 'noopener,noreferrer');
        break;
    }
  };

  const runCommand = (command: string) => {
    const result = executeCommand(command, {
      currentDirectory: state.currentDirectory,
      directoryTree,
      language: state.language,
      messages,
      view,
    });

    if (command.trim()) {
      dispatch({ type: 'ADD_PROMPT_HISTORY', payload: command });
    }

    if (result.clear) {
      dispatch({ type: 'CLEAR_TERMINAL' });
      return;
    }

    addOutput(command, [
      ...(result.error ? [errorText(result.error)] : []),
      ...(result.output ?? []),
    ]);

    if (result.nextDirectory !== undefined) {
      dispatch({
        type: 'SET_CURRENT_DIRECTORY',
        payload: result.nextDirectory,
      });
    }

    if (result.nextLanguage) {
      dispatch({ type: 'SET_LANGUAGE', payload: result.nextLanguage });
      saveLanguage(result.nextLanguage);
    }

    if (result.nextView) changeView(result.nextView);

    if (result.action) handleFileAction(result.action);
  };

  // After a click outside the input. On touch screens the keyboard would cover
  // the output, and it reopens on any tap while the input has focus.
  const settleFocus = () => {
    if (isTouchScreen()) inputRef.current?.blur();
    else inputRef.current?.focus();
  };

  const selectCommand = (command: string, insert = false) => {
    if (insert) setCommand(command);
    else runCommand(command);

    setNoteOpen(false);

    // Inserted commands are there to be finished by typing
    if (insert) inputRef.current?.focus();
    else settleFocus();
  };

  const handleKeyDown = useTerminalKeyboard({
    onEnter: () => {
      runCommand(state.command);
      setCommand('');
    },
    onClear: () => dispatch({ type: 'CLEAR_TERMINAL' }),
    onAutocomplete: autoComplete,
    onHistoryDown: () => dispatch({ type: 'HISTORY_DOWN' }),
    onHistoryUp: () => dispatch({ type: 'HISTORY_UP' }),
  });

  const toggleView = () => {
    changeView(view === '2d' ? '3d' : '2d');
    settleFocus();
  };

  const toggleNote = () => {
    setNoteOpen((open) => !open);
    settleFocus();
  };

  const focusInput = (event: MouseEvent) => {
    setNoteOpen(false);
    // This tap only puts the note away
    if (noteOpen && isTouchScreen()) return;
    // Don't steal focus from text being selected to copy
    if (event.target === inputRef.current) return;
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus();
  };

  return (
    <>
      {roomShown && (
        <Room
          screenRef={frameRef}
          leaving={view === '2d'}
          disks={disks}
          onDiskInserted={(slug) => {
            setHintShown(false);
            runCommand(`cat ~/projects/${slug}`);
            settleFocus();
          }}
          onReady={() => setOnMonitor(true)}
          onLeft={closeRoom}
          onFail={handleRoomFail}
        />
      )}
      <Frame
        ref={frameRef}
        data-on-monitor={onMonitor}
        // Leaning in is what the hint teaches
        onClick={onMonitor ? () => setHintShown(false) : undefined}
      >
        <Container>
          <Screen ref={screenRef} onClick={focusInput}>
            {/* Outside the history, so clearing the terminal keeps it */}
            <Banner text="Andrew Borges" />
            <HistoryLog
              label={messages.outputLabel}
              outputHistory={state.outputHistory}
              onSelect={selectCommand}
            />
            <CommandLine
              ref={inputRef}
              label={messages.inputLabel}
              currentDirectory={state.currentDirectory}
              command={state.command}
              onCommandChange={setCommand}
              onKeyDown={handleKeyDown}
            />
          </Screen>
          <Controls>
            <StickyNote
              id={NOTE_ID}
              open={noteOpen}
              messages={messages}
              onSelect={selectCommand}
            />
            <QuickCommands
              label={messages.quickCommandsLabel}
              noteLabel={messages.noteTitle}
              noteId={NOTE_ID}
              noteOpen={noteOpen}
              onToggleNote={toggleNote}
              onSelect={selectCommand}
            />
          </Controls>
        </Container>
      </Frame>
      {onMonitor && view === '3d' && hintShown && <Hint>{messages.viewHint}</Hint>}
      <ViewButton
        type="button"
        $in3d={roomShown}
        onClick={toggleView}
      >
        {roomShown && !onMonitor
          ? messages.viewLoading
          : messages.viewButton[view]}
      </ViewButton>
    </>
  );
};

export default Terminal;
