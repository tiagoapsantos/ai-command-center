import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';

type LeadScenario = {
  id: string;
  label: string;
  source: string;
  sender: string;
  message: string;
  gdprConsent: boolean;
  priority: 'Alta' | 'Média';
  category: string;
  crmStage: string;
  suggestedReply: string;
};

const SCENARIOS: LeadScenario[] = [
  {
    id: 'pme',
    label: 'PME de Serviços',
    source: 'Formulário Web → Webhook (Make/n8n)',
    sender: 'ana.costa@exemplo-pme.pt',
    message:
      'Recebemos cerca de 40 pedidos/semana por email e perdemos muito tempo a responder manualmente aos mesmos tipos de orçamento.',
    gdprConsent: true,
    priority: 'Alta',
    category: 'Automação Operacional',
    crmStage: 'Qualificado · Diagnóstico',
    suggestedReply:
      'Olá Ana, obrigado pelo contacto. Para 40 pedidos/semana, o primeiro passo é automatizar a triagem e preparar respostas-tipo com revisão humana antes do envio. Faz sentido partilhar um esquema rápido de 3 etapas?',
  },
  {
    id: 'clinica',
    label: 'Clínica / Saúde',
    source: 'Landing Page → Webhook (n8n)',
    sender: 'geral@clinica-exemplo.pt',
    message:
      'Queremos melhorar o agendamento e organizar as campanhas no Facebook sem expor dados de pacientes a ferramentas externas.',
    gdprConsent: true,
    priority: 'Alta',
    category: 'Marketing Ops & RGPD',
    crmStage: 'Qualificado · Privacidade',
    suggestedReply:
      'Olá, obrigado pela mensagem. Em contexto de saúde, separamos sempre a captação de leads (com consentimento RGPD) de qualquer dado clínico sensível. Posso mostrar como estruturamos esse fluxo com validação manual.',
  },
  {
    id: 'recrutador',
    label: 'Recrutador / Equipa',
    source: 'LinkedIn / Portfólio',
    sender: 'talent@empresa-exemplo.com',
    message:
      'Estamos a abrir uma vaga de Marketing Operations & AI Workflows e gostávamos de perceber exemplos concretos de revisão humana.',
    gdprConsent: true,
    priority: 'Média',
    category: 'Recrutamento',
    crmStage: 'Entrevista / Follow-up',
    suggestedReply:
      'Olá, obrigado pelo interesse. Todos os meus fluxos seguem a regra: a IA estrutura e acelera, mas nenhuma comunicação sai sem revisão humana de tom, factos e privacidade. Fico disponível para conversar esta semana.',
  },
];

type PipelineStage = 'idle' | 'triaged' | 'approved' | 'rejected';

export function EndToEndPipeline() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [stage, setStage] = useState<PipelineStage>('idle');
  const [draft, setDraft] = useState(SCENARIOS[0].suggestedReply);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];

  function handleSelectScenario(id: string) {
    const next = SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
    setScenarioId(id);
    setDraft(next.suggestedReply);
    setStage('idle');
  }

  function statusBadge(step: 1 | 2 | 3 | 4) {
    if (step === 1) {
      return { text: 'Recebido', cls: 'bg-stone-200 text-stone-800' };
    }
    if (step === 2) {
      if (stage === 'idle') return { text: 'Aguarda', cls: 'bg-stone-100 text-stone-500' };
      return { text: 'Classificado', cls: 'bg-orange-100 text-[#c2410c]' };
    }
    if (step === 3) {
      if (stage === 'idle') return { text: 'Bloqueado', cls: 'bg-stone-100 text-stone-500' };
      if (stage === 'triaged') return { text: 'Pendente', cls: 'bg-amber-100 text-amber-800' };
      if (stage === 'approved') return { text: 'Aprovado', cls: 'bg-emerald-100 text-emerald-800' };
      return { text: 'Descartado', cls: 'bg-red-100 text-red-800' };
    }
    if (stage === 'approved') return { text: 'Enviado + CRM', cls: 'bg-emerald-100 text-emerald-800' };
    if (stage === 'rejected') return { text: 'Cancelado', cls: 'bg-stone-200 text-stone-600' };
    return { text: 'Aguarda aprovação', cls: 'bg-stone-100 text-stone-500' };
  }

  return (
    <section id="pipeline" className="border-t border-stone-300 bg-[#f6f4ef] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#c2410c]">
              03 / Automação End-to-End (Simulação)
            </span>
            <h2 className="font-editorial mt-1 text-3xl text-stone-900">
              Do Pedido ao Follow-up com Aprovação Humana
            </h2>
          </div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-stone-600">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
            Dados fictícios · Arquitetura n8n / Make
          </p>
        </div>

        {/* Scenario Picker */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {SCENARIOS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                  item.id === scenarioId
                    ? 'border-stone-900 bg-stone-900 text-[#f6f4ef]'
                    : 'border-stone-300 bg-[#fffdf9] text-stone-700 hover:border-stone-500'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {stage !== 'idle' && (
            <button
              type="button"
              onClick={() => {
                setStage('idle');
                setDraft(scenario.suggestedReply);
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-[#fffdf9] px-2.5 py-1 text-xs font-medium text-stone-700 hover:border-stone-900"
            >
              <RotateCcw className="h-3 w-3" />
              Reiniciar fluxo
            </button>
          )}
        </div>

        {/* 4-Node Connected Pipeline */}
        <div className="grid gap-4 lg:grid-cols-4">
          {/* Node 1: Lead Intake */}
          <div className="flex flex-col rounded-md border border-stone-300 bg-[#fffdf9] p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                01 · Lead Intake
              </span>
              <span className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium ${statusBadge(1).cls}`}>
                {statusBadge(1).text}
              </span>
            </div>
            <p className="font-mono text-[11px] text-[#c2410c]">{scenario.source}</p>
            <p className="mt-2 text-xs font-medium text-stone-900">{scenario.sender}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
              &ldquo;{scenario.message}&rdquo;
            </p>
            <div className="mt-auto pt-4">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700">
                <CheckCircle2 className="h-3 w-3" />
                Consentimento RGPD: {scenario.gdprConsent ? 'Sim' : 'Não'}
              </span>
              <button
                type="button"
                onClick={() => setStage('triaged')}
                disabled={stage !== 'idle'}
                className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition ${
                  stage === 'idle'
                    ? 'bg-[#c2410c] text-white hover:bg-[#9a3412]'
                    : 'cursor-not-allowed bg-stone-200 text-stone-500'
                }`}
              >
                Correr Triagem IA
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Node 2: AI Triage */}
          <div className={`flex flex-col rounded-md border p-5 transition ${
            stage === 'idle'
              ? 'border-stone-200 bg-[#efece6]/60 opacity-75'
              : 'border-stone-300 bg-[#fffdf9]'
          }`}>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                02 · Triagem IA
              </span>
              <span className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium ${statusBadge(2).cls}`}>
                {statusBadge(2).text}
              </span>
            </div>

            {stage === 'idle' ? (
              <p className="my-auto text-xs text-stone-500">
                Clique em &ldquo;Correr Triagem IA&rdquo; no passo 01 para classificar o pedido e preparar o rascunho.
              </p>
            ) : (
              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Categoria
                  </span>
                  <p className="font-medium text-stone-900">{scenario.category}</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Prioridade
                  </span>
                  <p className="font-semibold text-[#c2410c]">{scenario.priority}</p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    Estado CRM sugerido
                  </span>
                  <p className="text-stone-700">{scenario.crmStage}</p>
                </div>
              </div>
            )}
          </div>

          {/* Node 3: Human-in-the-Loop */}
          <div className={`flex flex-col rounded-md border p-5 transition ${
            stage === 'triaged'
              ? 'border-amber-500 bg-[#fffdf9] shadow-[3px_3px_0px_0px_rgba(217,119,6,0.18)]'
              : stage === 'idle'
              ? 'border-stone-200 bg-[#efece6]/60 opacity-75'
              : 'border-stone-300 bg-[#fffdf9]'
          }`}>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                03 · Revisão Humana
              </span>
              <span className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium ${statusBadge(3).cls}`}>
                {statusBadge(3).text}
              </span>
            </div>

            {stage === 'idle' ? (
              <p className="my-auto text-xs text-stone-500">
                Nenhuma resposta sai automaticamente. A validação editorial acontece aqui.
              </p>
            ) : (
              <div className="flex flex-1 flex-col">
                <label className="mb-1 font-mono text-[10px] uppercase tracking-wider text-stone-500">
                  Rascunho editável
                </label>
                <textarea
                  rows={4}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  disabled={stage !== 'triaged'}
                  className="w-full rounded border border-stone-300 bg-[#f6f4ef]/70 p-2 text-xs leading-relaxed text-stone-800 focus:border-stone-900 focus:outline-none disabled:opacity-70"
                />
                {stage === 'triaged' && (
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setStage('approved')}
                      className="inline-flex items-center justify-center gap-1 rounded bg-emerald-700 px-2.5 py-2 text-xs font-medium text-white hover:bg-emerald-800"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Aprovar
                    </button>
                    <button
                      type="button"
                      onClick={() => setStage('rejected')}
                      className="inline-flex items-center justify-center gap-1 rounded border border-stone-300 bg-white px-2.5 py-2 text-xs font-medium text-stone-700 hover:border-red-500 hover:text-red-700"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Descartar
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Node 4: Follow-up & CRM */}
          <div className={`flex flex-col rounded-md border p-5 transition ${
            stage === 'approved'
              ? 'border-emerald-700 bg-[#fffdf9]'
              : 'border-stone-200 bg-[#efece6]/60 opacity-80'
          }`}>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                04 · Follow-up &amp; CRM
              </span>
              <span className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium ${statusBadge(4).cls}`}>
                {statusBadge(4).text}
              </span>
            </div>

            {stage === 'approved' ? (
              <div className="space-y-2.5 text-xs">
                <p className="font-medium text-emerald-800">
                  Resposta aprovada e registada (simulação):
                </p>
                <div className="rounded border border-stone-200 bg-[#f6f4ef] p-2.5 font-mono text-[11px] text-stone-700">
                  <div>→ Email: {scenario.sender}</div>
                  <div>→ CRM: {scenario.crmStage}</div>
                  <div>→ Log: Revisto por humano</div>
                </div>
              </div>
            ) : stage === 'rejected' ? (
              <p className="my-auto text-xs text-stone-600">
                Envio cancelado na revisão humana. O pedido não avançou para email nem CRM.
              </p>
            ) : (
              <p className="my-auto text-xs text-stone-500">
                O email e a atualização no CRM só disparam após aprovação manual no passo 03.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
