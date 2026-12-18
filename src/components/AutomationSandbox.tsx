import { useState } from 'react';
import { Check, Copy, Play, RotateCcw } from 'lucide-react';

interface SandboxPreset {
  id: string;
  label: string;
  inputPreview: string;
  steps: string[];
  output: string;
}

const PRESETS: SandboxPreset[] = [
  {
    id: 'brief',
    label: 'Briefing → Peças Multicanal',
    inputPreview: 'Produto: Software de faturação para PMEs | Tom: Direto e humano | Objetivo: Pedidos de demo',
    steps: [
      '1. Extrair proposta de valor e público-alvo',
      '2. Aplicar regras de tom de voz (sem jargão)',
      '3. Gerar variações para LinkedIn, Email e Landing Page',
    ],
    output: [
      '• LinkedIn: "Fature em 30 segundos, sem folhas de cálculo. Veja como 120+ PMEs poupam 4h/semana."',
      '• Email (Assunto): "Menos tempo em faturas, mais tempo no negócio"',
      '• Hero CTA: "Testar demonstração gratuita"',
    ].join('\n'),
  },
  {
    id: 'notes',
    label: 'Notas de Equipa → Relatório Semanal',
    inputPreview: 'Notas: Deploy pages concluído; falta rever copy EN; cliente pediu 2 capturas no portfólio.',
    steps: [
      '1. Agrupar notas por estado (Concluído / Em curso / Bloqueios)',
      '2. Destacar decisões e próximos passos',
      '3. Formatar resumo executivo em 30 segundos',
    ],
    output: [
      '• Concluído: Deploy automático no GitHub Pages e integração de capturas.',
      '• Em curso: Revisão final de copy em EN.',
      '• Próximo passo: Publicar atualização no portfólio principal.',
    ].join('\n'),
  },
];

export function AutomationSandbox() {
  const [selectedId, setSelectedId] = useState(PRESETS[0].id);
  const [hasRun, setHasRun] = useState(false);
  const [copied, setCopied] = useState(false);

  const preset = PRESETS.find((p) => p.id === selectedId) ?? PRESETS[0];

  function handleSelect(id: string) {
    setSelectedId(id);
    setHasRun(false);
    setCopied(false);
  }

  function handleCopy() {
    navigator.clipboard.writeText(preset.output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section id="sandbox" className="bg-[#efece6] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#c2410c]">
              02 / Sandbox ao Vivo
            </span>
            <h2 className="font-editorial mt-1 text-3xl text-stone-900">
              Simulador de Automação
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            Escolha um fluxo e execute para ver a transformação estruturada.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-md border border-stone-300 bg-[#fffdf9] p-6 lg:col-span-5">
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelect(p.id)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                    p.id === selectedId
                      ? 'border-stone-900 bg-stone-900 text-[#f6f4ef]'
                      : 'border-stone-300 bg-[#f6f4ef] text-stone-700 hover:border-stone-500'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="rounded-md border border-stone-200 bg-[#f6f4ef] p-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-stone-500">
                Input de Entrada
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-700">
                {preset.inputPreview}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setHasRun(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#c2410c] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#9a3412]"
            >
              <Play className="h-4 w-4" />
              Executar Workflow
            </button>
          </div>

          <div className="rounded-md border border-stone-300 bg-[#fffdf9] p-6 lg:col-span-7">
            {!hasRun ? (
              <div className="flex h-full min-h-[220px] flex-col items-center justify-center text-center">
                <p className="font-editorial text-xl text-stone-800">
                  Pronto para executar
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  Clique em &ldquo;Executar Workflow&rdquo; para ver as etapas e o resultado final.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                  <span className="font-mono text-xs font-semibold text-emerald-700">
                    ✓ Workflow concluído em 0.4s
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 px-2.5 py-1 text-xs font-medium text-stone-700 hover:border-stone-900"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          <span className="text-emerald-700">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setHasRun(false)}
                      className="rounded-md border border-stone-300 p-1.5 text-stone-600 hover:border-stone-900"
                      title="Reiniciar"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-stone-500">
                    Etapas Executadas
                  </span>
                  <ul className="mt-2 space-y-1 text-xs text-stone-600">
                    {preset.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md border border-stone-200 bg-[#f6f4ef] p-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-stone-500">
                    Output Gerado
                  </span>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-stone-800">
                    {preset.output}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
