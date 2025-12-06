// hooks/useTerminal.ts

import { useState, useCallback } from 'react';
import { AppMode, TerminalLine, CommandResult, NewsItem } from '@/lib/types';
import { NEWS_TOPICS, SUBSTACK_SOURCES, HELP_TEXT } from '@/lib/constants';

export function useTerminal() {
  const [mode, setMode] = useState<AppMode>('news');
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: '0',
      content: 'Welcome to NewsReader v1.0',
      type: 'system',
      timestamp: new Date(),
    },
    {
      id: '1',
      content: "Type 'help' for commands or 'fetch <topic>' to begin",
      type: 'system',
      timestamp: new Date(),
    },
  ]);
  const [loading, setLoading] = useState(false);

  const addLine = useCallback((content: string, type: TerminalLine['type'] = 'output') => {
    setLines(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        content,
        type,
        timestamp: new Date(),
      },
    ]);
  }, []);

  const clearLines = useCallback(() => {
    setLines([
      {
        id: Date.now().toString(),
        content: 'Terminal cleared',
        type: 'system',
        timestamp: new Date(),
      },
    ]);
  }, []);

  const handleFetch = useCallback(
    async (topic: string): Promise<CommandResult> => {
      const endpoint = mode === 'news' ? '/api/news' : '/api/articles';
      const validTopics =
        mode === 'news' ? Object.keys(NEWS_TOPICS) : Object.keys(SUBSTACK_SOURCES);

      if (!validTopics.includes(topic)) {
        return {
          success: false,
          output: [],
          error: `Invalid topic. Available: ${validTopics.join(', ')}`,
        };
      }

      setLoading(true);
      addLine(
        `Fetching ${mode === 'news' ? 'latest news' : 'articles'} about ${topic}...`,
        'system'
      );

      try {
        const response = await fetch(`${endpoint}?topic=${topic}`);
        const data = await response.json();

        if (!response.ok) {
          return {
            success: false,
            output: [],
            error: data.error || 'Failed to fetch content',
          };
        }

        const items: NewsItem[] = data.items || [];
        const output: string[] = [];

        if (items.length === 0) {
          output.push('No items found.');
        } else {
          items.forEach((item, index) => {
            const prefix = mode === 'news' ? '[NEWS]' : '[ARTICLE]';
            output.push(`\n${prefix} ${item.source} - ${item.title}`);
            output.push(`  └─ ${item.summary || item.snippet}`);
            output.push(`  └─ ${item.url}`);
          });
        }

        if (data.errors && data.errors.length > 0) {
          output.push(`\n⚠️  Warnings: ${data.errors.join(', ')}`);
        }

        return { success: true, output };
      } catch (error) {
        return {
          success: false,
          output: [],
          error: 'Network error. Please check your connection.',
        };
      } finally {
        setLoading(false);
      }
    },
    [mode, addLine]
  );

  const handleMode = useCallback((newMode: string): CommandResult => {
    if (newMode !== 'news' && newMode !== 'articles') {
      return {
        success: false,
        output: [],
        error: "Invalid mode. Use 'mode news' or 'mode articles'",
      };
    }

    setMode(newMode as AppMode);
    return {
      success: true,
      output: [`Switched to ${newMode.toUpperCase()} mode`],
    };
  }, []);

  const handleTopics = useCallback((): CommandResult => {
    const topics = mode === 'news' ? Object.keys(NEWS_TOPICS) : Object.keys(SUBSTACK_SOURCES);

    return {
      success: true,
      output: [`\nAvailable topics for ${mode.toUpperCase()} mode:`, topics.join(', ')],
    };
  }, [mode]);

  const handleHelp = useCallback((): CommandResult => {
    return {
      success: true,
      output: [HELP_TEXT[mode]],
    };
  }, [mode]);

  const executeCommand = useCallback(
    async (input: string) => {
      const trimmed = input.trim();
      if (!trimmed) return;

      addLine(`> ${trimmed}`, 'input');

      const [command, ...args] = trimmed.split(' ');
      let result: CommandResult;

      switch (command.toLowerCase()) {
        case 'fetch':
          if (args.length === 0) {
            result = {
              success: false,
              output: [],
              error: 'Usage: fetch <topic>',
            };
          } else {
            result = await handleFetch(args[0]);
          }
          break;

        case 'mode':
          result = handleMode(args[0]);
          break;

        case 'topics':
          result = handleTopics();
          break;

        case 'clear':
          clearLines();
          return;

        case 'help':
          result = handleHelp();
          break;

        default:
          result = {
            success: false,
            output: [],
            error: `Unknown command: ${command}. Type 'help' for available commands.`,
          };
      }

      if (result.error) {
        addLine(result.error, 'error');
      } else {
        result.output.forEach(line => addLine(line, 'output'));
      }
    },
    [addLine, clearLines, handleFetch, handleMode, handleTopics, handleHelp]
  );

  return {
    mode,
    lines,
    loading,
    executeCommand,
  };
}
