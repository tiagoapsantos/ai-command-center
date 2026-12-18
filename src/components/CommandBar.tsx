import { useEffect, useRef } from 'react';
import { Command, Search } from 'lucide-react';
import type { CategoryId } from '../data/commandData';

interface CommandBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  activeCategory: CategoryId;
  summary: string;
}

const QUICK_PROMPTS = [
  { label: 'Todos', value: '' },
  { label: 'Marketing & Conversão', value: 'marketing' },
  { label: 'Operações & Relatórios', value: 'operações' },
  { label: 'Design & UX', value: 'design' },
];

export function CommandBar({ query, onQueryChange, activeCategory, summary }: CommandBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section className="border-b border-stone-300 bg-[#f6f4ef] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-[#c2410c]">
            Interactive AI Command Center · PoC
          </span>
          <span className="inline-flex items-center gap-1.5 rounded border border-stone-300 bg-[#fffdf9] px-2 py-1 font-mono text-[11px] text-stone-600">
            <Command className="h-3 w-3" /> K para focar
          </span>
        </div>

        <h1 className="font-editorial text-4xl font-normal tracking-tight text-stone-900 sm:text-5xl">
          Explore workflows de IA por intenção, não por menus.
        </h1>

        <div className="mt-8 rounded-md border border-stone-300 bg-[#fffdf9] p-4 shadow-[4px_4px_0px_0px_rgba(28,25,23,0.06)]">
          <div className="flex items-center gap-3 border-b border-stone-200 pb-3">
            <Search className="h-4 w-4 text-stone-500" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder='Escreva uma intenção (ex: "marketing", "operações", "design")...'
              className="w-full bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                className="font-mono text-xs text-stone-500 hover:text-stone-900"
              >
                Limpar
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((item) => {
                const isSelected =
                  (item.value === '' && activeCategory === 'all' && !query) ||
                  query.toLowerCase() === item.value;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => onQueryChange(item.value)}
                    className={`rounded border px-2.5 py-1 text-xs font-medium transition ${
                      isSelected
                        ? 'border-stone-900 bg-stone-900 text-[#f6f4ef]'
                        : 'border-stone-300 bg-[#f6f4ef] text-stone-700 hover:border-stone-500'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-stone-600">{summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
