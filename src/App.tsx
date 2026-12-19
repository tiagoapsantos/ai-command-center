import { useState } from 'react';
import { CommandBar } from './components/CommandBar';
import { BeforeAfterGrid } from './components/BeforeAfterGrid';
import { AutomationSandbox } from './components/AutomationSandbox';
import { EndToEndPipeline } from './components/EndToEndPipeline';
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
            <span className="font-editorial text-base">Workflow Lab</span>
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
            <a href="#pipeline" className="transition hover:text-stone-900">
              Fluxo E2E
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
        <EndToEndPipeline />
      </main>

      <footer className="border-t border-stone-300 py-8 text-center text-xs text-stone-500">
        Workflow Lab — Prova de Conceito desenvolvida para portfólio.
      </footer>
    </div>
  );
}

export default App;
