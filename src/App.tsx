import { useState } from 'react';
import { CommandBar } from './components/CommandBar';
import { BeforeAfterGrid } from './components/BeforeAfterGrid';
import { AutomationSandbox } from './components/AutomationSandbox';
import { WORKFLOWS, interpretCommand } from './data/commandData';

export function App() {
  const [query, setQuery] = useState('');
  const { category, summary } = interpretCommand(query);

  const visibleWorkflows =
    category === 'all' ? WORKFLOWS : WORKFLOWS.filter((w) => w.category === category);

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900">
      <header className="sticky top-0 z-30 border-b border-stone-300 bg-[#f6f4ef]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-stone-900">
            <span className="font-editorial text-base">AI Command Center</span>
            <span className="rounded border border-stone-300 bg-[#fffdf9] px-1.5 py-0.5 font-mono text-[10px] text-stone-600">
              PoC
            </span>
          </div>
          <nav className="flex items-center gap-5 text-xs font-medium text-stone-600">
            <a href="#workflows" className="transition hover:text-stone-900">
              Antes vs. Depois
            </a>
            <a href="#sandbox" className="transition hover:text-stone-900">
              Sandbox
            </a>
          </nav>
        </div>
      </header>

      <main>
        <CommandBar
          query={query}
          onQueryChange={setQuery}
          activeCategory={category}
          summary={summary}
        />
        <BeforeAfterGrid workflows={visibleWorkflows} />
        <AutomationSandbox />
      </main>

      <footer className="border-t border-stone-300 py-8 text-center text-xs text-stone-500">
        Interactive AI Command Center — Prova de Conceito desenvolvida para portfólio.
      </footer>
    </div>
  );
}

export default App;
