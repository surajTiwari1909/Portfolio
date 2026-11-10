import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiTerminal } from 'react-icons/fi';
import { commands, runCommand } from './terminalCommands';
import './PortfolioTerminal.css';

export default function PortfolioTerminal() {
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState([]);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [announcement, setAnnouncement] = useState('');
  const draft = useRef('');
  const inputRef = useRef(null);
  const outputRef = useRef(null);
  const nextId = useRef(0);

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [entries]);

  function execute(value, focusInput = false) {
    const command = value.trim();
    const result = command.toLowerCase() === 'history'
      ? { lines: [...history, command].map((item, index) => ({ text: `${String(index + 1).padStart(4)}  ${item}` })) }
      : runCommand(command);
    if (!result) return;
    setHistory(previous => [...previous, command].slice(-50));
    setHistoryIndex(null);
    draft.current = '';
    setInput('');
    if (result.clear) setShowWelcome(false);
    const id = nextId.current++;
    setEntries(previous => result.clear ? [] : [...previous, { id, command, ...result }].slice(-40));
    setAnnouncement(result.clear ? 'Terminal cleared.' : `${command}: ${result.lines.map(line => line.text).join('\n')}`);
    if (focusInput) inputRef.current?.focus({ preventScroll: true });
  }

  function handleKeyDown(event) {
    if (event.nativeEvent.isComposing) return;
    if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault();
      setEntries([]);
      setShowWelcome(false);
      setAnnouncement('Terminal cleared.');
      return;
    }
    if (event.ctrlKey && event.key.toLowerCase() === 'c') {
      // Preserve the browser's copy shortcut when text is selected.
      if (window.getSelection()?.toString() || event.currentTarget.selectionStart !== event.currentTarget.selectionEnd) return;
      event.preventDefault();
      const id = nextId.current++;
      setEntries(previous => [...previous, { id, command: `${input}^C`, lines: [] }].slice(-40));
      setInput('');
      setHistoryIndex(null);
      draft.current = '';
      return;
    }
    if (event.key === 'Tab' && input.trim() && !/\s/.test(input)) {
      const matches = commands.map(([name]) => name).filter(name => name.startsWith(input.toLowerCase()));
      if (matches.length === 1) {
        event.preventDefault();
        setInput(matches[0] === 'echo' ? 'echo ' : matches[0]);
        setHistoryIndex(null);
        setAnnouncement(`Completed ${matches[0]}.`);
      }
      return;
    }
    if (!history.length) return;
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (historyIndex === null) draft.current = input;
      const index = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(index);
      setInput(history[index]);
    } else if (event.key === 'ArrowDown' && historyIndex !== null) {
      event.preventDefault();
      const index = historyIndex + 1;
      setHistoryIndex(index < history.length ? index : null);
      setInput(index < history.length ? history[index] : draft.current);
    }
  }

  return (
    <aside className="hero-terminal" id="terminal" aria-label="Interactive portfolio terminal">
      <div className="portfolio-terminal">
        <div className="terminal-titlebar">
          <span className="terminal-window-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="terminal-window-title"><FiTerminal aria-hidden="true" /> suraj — portfolio</span>
          <span className="terminal-window-size" aria-hidden="true">~</span>
        </div>
        <div className="terminal-output" ref={outputRef} tabIndex={0} role="region" aria-label="Terminal output"
          onClick={event => {
            if (!event.target.closest('a, button, input') && !window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
          }}>
          {showWelcome && <div className="terminal-welcome">
            <p><span className="terminal-welcome-title">Portfolio Shell</span> <span className="terminal-version">1.0.0</span></p>
            <p>Welcome, guest. Type <strong>help</strong> to get started.</p>
            <p className="terminal-welcome-hint">Tab to complete · ↑ ↓ for history · Ctrl+L to clear</p>
          </div>}
          {entries.map(entry => (
            <div className="terminal-entry" key={entry.id}>
              <p className="terminal-command"><span className="terminal-prompt" aria-hidden="true"><span>suraj@portfolio</span><span className="terminal-prompt-path">:~</span><span className="terminal-prompt-dollar">$</span></span> {entry.command}</p>
              <div className={entry.error ? 'terminal-result terminal-error' : 'terminal-result'}>
                {entry.lines.map((line, index) => (
                  <p key={index}>{line.href ? (
                    <a href={line.href} download={line.download || undefined} target={line.href.startsWith('https://') ? '_blank' : undefined} rel={line.href.startsWith('https://') ? 'noreferrer' : undefined}>{line.text}</a>
                  ) : line.text}</p>
                ))}
              </div>
            </div>
          ))}
          <form className="terminal-input-row" onSubmit={event => { event.preventDefault(); execute(input, true); }}>
            <label htmlFor="terminal-input"><span className="sr-only">Terminal command</span><span className="terminal-prompt" aria-hidden="true"><span>suraj@portfolio</span><span className="terminal-prompt-path">:~</span><span className="terminal-prompt-dollar">$</span></span></label>
            <input id="terminal-input" ref={inputRef} value={input} onChange={event => { setInput(event.target.value); setHistoryIndex(null); }} onKeyDown={handleKeyDown} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={200} enterKeyHint="go" aria-describedby="terminal-instructions" />
            <button type="submit" aria-label="Run command" disabled={!input.trim()}><FiArrowRight /></button>
          </form>
        </div>
        <div className="terminal-statusbar"><span><span className="terminal-session-dot" /> portfolio-shell</span><span>UTF-8 <span aria-hidden="true">·</span> local session</span></div>
      </div>
      <div className="terminal-suggestions" role="group" aria-label="Try a terminal command">
        {commands.slice(0, 8).map(([command, description]) => (
          <button key={command} type="button" onClick={() => execute(command)} title={description} aria-label={`${command}: ${description}`}>
            <span aria-hidden="true">$</span> {command}
          </button>
        ))}
      </div>
      <p className="terminal-keyboard-hint" id="terminal-instructions"><kbd>Enter</kbd> to run <span>·</span> <kbd>↑</kbd> <kbd>↓</kbd> history <span>·</span> <kbd>Tab</kbd> complete</p>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</span>
    </aside>
  );
}
