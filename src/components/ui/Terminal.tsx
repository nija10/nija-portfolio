import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TerminalIcon, X } from 'lucide-react';
import { terminal } from '../../data/content';
import { scrollToSection } from '../../lib/scroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Line {
  kind: 'input' | 'output';
  text: string;
}

/**
 * Secondary easter-egg terminal (not primary navigation). A `>_` button
 * bottom-right expands a 360×240 panel supporting a small command set.
 */
export default function Terminal() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<Line[]>([
    { kind: 'output', text: terminal.greeting },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, open]);

  const print = (lines: Line[]) => setHistory((h) => [...h, ...lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const echo: Line = { kind: 'input', text: `${terminal.prompt} ${raw}` };

    if (cmd === '') {
      print([echo]);
      return;
    }

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cmd === 'help') {
      print([
        echo,
        ...terminal.help.map<Line>((h) => ({
          kind: 'output',
          text: `  ${h.cmd.padEnd(9)} — ${h.desc}`,
        })),
      ]);
      return;
    }

    if (cmd === 'whoami') {
      print([echo, { kind: 'output', text: terminal.whoami }]);
      return;
    }

    const nav = terminal.nav[cmd];
    if (nav) {
      print([echo, { kind: 'output', text: nav.confirm }]);
      scrollToSection(nav.target);
      return;
    }

    print([
      echo,
      {
        kind: 'output',
        text: `command not found: ${raw}. Try 'help'.`,
      },
    ]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    run(value);
    setValue('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-[70] hidden md:block">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : 12, scale: reduced ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduced ? 0 : 12, scale: reduced ? 1 : 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex h-60 w-[360px] flex-col overflow-hidden rounded-lg border border-accent-magenta bg-bg-surface shadow-glow-magenta"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-accent-magenta/30 px-3 py-2">
              <span className="font-mono text-xs text-accent-cyan">
                {terminal.prompt}
              </span>
              <button
                onClick={() => setOpen(false)}
                className="text-text-muted transition-colors hover:text-accent-magenta"
                aria-label="Close terminal"
              >
                <X size={14} />
              </button>
            </div>

            {/* Output */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-1 overflow-y-auto px-3 py-2 font-mono text-xs leading-relaxed"
            >
              {history.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.kind === 'input'
                      ? 'text-accent-cyan'
                      : 'whitespace-pre-wrap text-text-primary/90'
                  }
                >
                  {line.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-accent-magenta/30 px-3 py-2"
            >
              <span className="font-mono text-xs text-accent-cyan">
                {terminal.prompt}
              </span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                spellCheck={false}
                autoComplete="off"
                className="flex-1 bg-transparent font-mono text-xs text-text-primary outline-none placeholder:text-text-muted"
                placeholder="type a command..."
                aria-label="Terminal command input"
              />
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="ml-auto flex h-11 w-11 items-center justify-center rounded-lg border border-accent-magenta/50 bg-bg-surface font-mono text-accent-magenta transition-all duration-200 hover:border-accent-magenta hover:shadow-glow-magenta"
        aria-label={open ? 'Close terminal' : 'Open terminal'}
        aria-expanded={open}
      >
        {open ? <X size={18} /> : <TerminalIcon size={18} />}
      </button>
    </div>
  );
}
