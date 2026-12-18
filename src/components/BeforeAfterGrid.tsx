import type { WorkflowCase } from '../data/commandData';

interface BeforeAfterGridProps {
  workflows: WorkflowCase[];
}

export function BeforeAfterGrid({ workflows }: BeforeAfterGridProps) {
  return (
    <section id="workflows" className="border-b border-stone-300 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#c2410c]">
              01 / Antes vs. Depois
            </span>
            <h2 className="font-editorial mt-1 text-3xl text-stone-900">
              Impacto Operacional ({workflows.length})
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            Comparação direta entre processo manual e workflow assistido por IA.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {workflows.map((wf) => (
            <article
              key={wf.id}
              className="rounded-md border border-stone-300 bg-[#fffdf9] p-6 transition hover:border-stone-900"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-editorial text-xl text-stone-900">{wf.title}</h3>
                <span className="shrink-0 rounded bg-orange-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#c2410c]">
                  {wf.impactMetric}
                </span>
              </div>

              <div className="mt-4 grid gap-3 border-t border-stone-200 pt-4 sm:grid-cols-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
                    Antes
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">{wf.before}</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-700">
                    Depois
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-stone-800">{wf.after}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-stone-200 pt-3">
                {wf.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-stone-200 bg-[#f6f4ef] px-2 py-0.5 font-mono text-[11px] text-stone-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
