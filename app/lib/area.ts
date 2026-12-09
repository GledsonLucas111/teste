import { BookOpen, CalendarDays, ClipboardPenLine, FileCheck2, RotateCcw } from 'lucide-react'

// Conteúdo da área do estudante (baseado no documento do projeto).
// Quando um material ficar pronto, troque `status` para 'disponivel' e preencha `href`.
export type ItemArea = {
  titulo: string
  descricao: string
  icone: typeof BookOpen
  status: 'disponivel' | 'em-preparo'
  href?: string
}

export const materiais: ItemArea[] = [
  { titulo: 'Apostilas', descricao: 'Material em texto para consultar online sempre que precisar.', icone: BookOpen, status: 'em-preparo' },
  { titulo: 'Questões por assunto', descricao: 'Escolha uma matéria e resolva questões direto no site.', icone: ClipboardPenLine, status: 'em-preparo' },
  { titulo: 'Simulados', descricao: 'Treine em formato de prova e veja o resultado ao final.', icone: FileCheck2, status: 'em-preparo' },
  { titulo: 'Plano de estudos', descricao: 'Distribua as disciplinas na semana e saiba o que estudar em cada sessão.', icone: CalendarDays, status: 'em-preparo' },
  { titulo: 'Revisão dirigida', descricao: 'Retome os assuntos que exigem mais atenção antes da prova.', icone: RotateCcw, status: 'em-preparo' },
]

export const situacoesDeSuporte = [
  'Dificuldade para entrar na plataforma',
  'Pagamento feito, mas o acesso não foi liberado',
  'Problemas para abrir ou baixar apostilas',
  'Dúvidas sobre cobranças e planos',
  'Erros ou atualizações de conteúdo',
]
