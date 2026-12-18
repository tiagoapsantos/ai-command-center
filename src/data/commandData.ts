export type CategoryId = 'all' | 'marketing' | 'operations' | 'design';

export interface WorkflowCase {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  title: string;
  before: string;
  after: string;
  impactMetric: string;
  stack: string[];
}

export const WORKFLOWS: WorkflowCase[] = [
  {
    id: 'brief-to-campaign',
    category: 'marketing',
    title: 'Briefing → Peças Multicanal',
    before: '2–3 horas a redigir variações manuais para email, LinkedIn e anúncios.',
    after: 'Estrutura validada em < 30 segundos com regras de tom de voz aplicadas.',
    impactMetric: '-80% tempo de produção',
    stack: ['Prompt Engineering', 'Regras de Marca', 'React'],
  },
  {
    id: 'notes-to-report',
    category: 'operations',
    title: 'Notas de Equipa → Relatório Executivo',
    before: 'Notas dispersas em vários canais sem formato consistente.',
    after: 'Resumo semanal estruturado por prioridades, bloqueios e próximos passos.',
    impactMetric: '4h/semana recuperadas',
    stack: ['Síntese Estruturada', 'TypeScript', 'Templates'],
  },
  {
    id: 'ai-growth-studio',
    category: 'marketing',
    title: 'Landing Page Adaptativa por Perfil',
    before: 'Página estática igual para recrutadores, fundadores e clientes.',
    after: 'Copy, CTAs e calculadora de ROI ajustados em tempo real ao visitante.',
    impactMetric: '+36% conversão simulada',
    stack: ['UX Modular', 'Tailwind CSS', 'Telemetria'],
  },
  {
    id: 'design-system-audit',
    category: 'design',
    title: 'Identidade Visual & Entrega Rápida',
    before: 'Protótipos lentos e inconsistência entre secções.',
    after: 'Sistema editorial reutilizável com componentes acessíveis e leves.',
    impactMetric: '3.4x mais rápido',
    stack: ['Design Editorial', 'Astro / Vite', 'CSS'],
  },
];

export interface CommandInterpretation {
  category: CategoryId;
  summary: string;
}

export function interpretCommand(rawQuery: string): CommandInterpretation {
  const q = rawQuery.toLowerCase().trim();
  if (!q) {
    return {
      category: 'all',
      summary: 'A mostrar todos os workflows. Experimente pesquisar "marketing", "operações" ou "design".',
    };
  }
  if (q.includes('market') || q.includes('campanha') || q.includes('copy') || q.includes('convers')) {
    return {
      category: 'marketing',
      summary: 'Foco em Marketing & Conversão: workflows desenhados para acelerar produção de peças e aumentar conversão.',
    };
  }
  if (q.includes('opera') || q.includes('relat') || q.includes('nota') || q.includes('equipa')) {
    return {
      category: 'operations',
      summary: 'Foco em Operações: automação de síntese semanal e redução de trabalho manual repetitivo.',
    };
  }
  if (q.includes('design') || q.includes('ui') || q.includes('ux') || q.includes('visual')) {
    return {
      category: 'design',
      summary: 'Foco em Design & UX: sistemas modulares com estética editorial e performance elevada.',
    };
  }
  return {
    category: 'all',
    summary: `Resumo para "${rawQuery}": o Tiago combina Design, Marketing e IA para transformar processos manuais em ferramentas rápidas e mensuráveis.`,
  };
}
