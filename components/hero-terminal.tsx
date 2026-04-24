'use client';

import { useEffect, useState } from 'react';

const SEQUENCE = [
  { prompt: 'whoami', output: 'Isaac Lilly · Mechatronics @ Memorial' },
  { prompt: 'pwd', output: "~/st-johns-nl" },
  { prompt: 'cat current.txt', output: 'Looking for my next engineering co-op term.' },
];

const TYPE_SPEED = 45;
const PAUSE_AFTER_LINE = 650;

export default function HeroTerminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    if (lineIndex >= SEQUENCE.length) return;

    const line = SEQUENCE[lineIndex];

    if (typed.length < line.prompt.length) {
      const t = setTimeout(() => setTyped(line.prompt.slice(0, typed.length + 1)), TYPE_SPEED);
      return () => clearTimeout(t);
    }

    if (!showOutput) {
      const t = setTimeout(() => setShowOutput(true), 250);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setCompleted((prev) => [...prev, `$ ${line.prompt}\n${line.output}`]);
      setTyped('');
      setShowOutput(false);
      setLineIndex((i) => i + 1);
    }, PAUSE_AFTER_LINE);
    return () => clearTimeout(t);
  }, [lineIndex, typed, showOutput]);

  const done = lineIndex >= SEQUENCE.length;
  const active = !done ? SEQUENCE[lineIndex] : null;

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-muted-bg)]">
      <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-4 py-2">
        <span className="h-3 w-3 rounded-full bg-red-400/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
        <span className="h-3 w-3 rounded-full bg-green-400/70" />
        <span className="ml-auto font-mono text-xs text-[var(--color-muted)]">
          ~/isaaclilly
        </span>
      </div>
      <div className="p-5 font-mono text-sm leading-7">
        {completed.map((block, i) => (
          <pre key={i} className="whitespace-pre-wrap text-[var(--color-foreground)]">
            {block.split('\n').map((l, j) => (
              <span
                key={j}
                className={
                  j === 0
                    ? 'text-[var(--color-foreground)]'
                    : 'block text-[var(--color-muted)]'
                }
              >
                {j === 0 ? (
                  <>
                    <span className="text-[var(--color-accent)]">$</span> {l.slice(2)}
                  </>
                ) : (
                  l
                )}
              </span>
            ))}
          </pre>
        ))}
        {active && (
          <div>
            <span className="text-[var(--color-accent)]">$</span>{' '}
            <span className={!showOutput ? 'caret' : ''}>{typed}</span>
            {showOutput && (
              <div className="text-[var(--color-muted)]">{active.output}</div>
            )}
          </div>
        )}
        {done && (
          <div>
            <span className="text-[var(--color-accent)]">$</span>{' '}
            <span className="caret" />
          </div>
        )}
      </div>
    </div>
  );
}
