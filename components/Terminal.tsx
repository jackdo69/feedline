// components/Terminal.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { useTerminal } from '@/hooks/useTerminal';
import { TerminalLine } from '@/lib/types';

export default function Terminal() {
  const { mode, lines, loading, executeCommand } = useTerminal();
  const [input, setInput] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !loading) {
      executeCommand(input);
      setInput('');
    }
  };

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const renderLine = (line: TerminalLine) => {
    const isLink = line.content.includes('http://') || line.content.includes('https://');

    if (isLink) {
      const urlMatch = line.content.match(/(https?:\/\/[^\s]+)/);
      if (urlMatch) {
        const url = urlMatch[1];
        const beforeUrl = line.content.substring(0, line.content.indexOf(url));

        return (
          <div key={line.id} className={getLineClass(line.type)}>
            {beforeUrl}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 underline"
            >
              {url}
            </a>
          </div>
        );
      }
    }

    return (
      <div key={line.id} className={getLineClass(line.type)}>
        {line.content}
      </div>
    );
  };

  const getLineClass = (type: TerminalLine['type']) => {
    const base = 'font-mono text-sm md:text-base leading-relaxed';
    switch (type) {
      case 'input':
        return `${base} text-white font-semibold`;
      case 'error':
        return `${base} text-red-400`;
      case 'system':
        return `${base} text-yellow-400`;
      default:
        return `${base} text-green-400`;
    }
  };

  return (
    <div
      className="terminal-container w-full h-screen bg-gray-900 overflow-hidden flex flex-col"
      onClick={handleTerminalClick}
    >
      {/* Mode indicator */}
      <div className="terminal-header bg-gray-800 px-4 py-2 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-gray-400 text-sm ml-2">NewsReader v1.0</span>
        </div>
        <div
          className={`px-3 py-1 rounded text-xs font-bold ${
            mode === 'news' ? 'bg-blue-600 text-white' : 'bg-purple-600 text-white'
          }`}
        >
          {mode.toUpperCase()} MODE
        </div>
      </div>

      {/* Terminal output */}
      <div className="terminal-body flex-1 overflow-y-auto p-4 space-y-1">
        {lines.map(renderLine)}

        {loading && (
          <div className="text-green-400 font-mono text-sm animate-pulse">Loading...</div>
        )}

        <div ref={terminalEndRef} />
      </div>

      {/* Input area */}
      <div className="terminal-input bg-gray-800 border-t border-gray-700 p-4">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <span className="text-green-400 font-mono text-sm md:text-base">[{mode}] &gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={loading}
            className="flex-1 bg-transparent text-green-400 font-mono text-sm md:text-base outline-none border-none"
            placeholder="Type a command..."
            spellCheck={false}
            autoComplete="off"
          />
        </form>
      </div>
    </div>
  );
}
