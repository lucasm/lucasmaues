// Questions of the mentorship form, shared by the form and the server action

export const CHOICE_QUESTIONS = [
  {
    id: 'moment',
    label: 'Momento',
    question: 'Qual é o seu momento na TI?',
    options: {
      starting: 'Estudando ou migrando para TI',
      junior: 'Júnior',
      mid: 'Pleno',
      senior: 'Sênior',
      lead: 'Tech Lead ou gestão',
    },
  },
  {
    id: 'goal',
    label: 'Objetivo',
    question: 'O que você quer conquistar primeiro?',
    options: {
      firstJob: 'Minha primeira vaga em TI',
      promotion: 'Uma promoção ou aumento',
      newJob: 'Uma vaga em uma empresa melhor',
      lead: 'Me tornar Tech Lead',
      ai: 'Trabalhar com AI engineering',
      direction: 'Ainda não sei, preciso de direção',
    },
  },
  {
    id: 'timing',
    label: 'Início',
    question: 'Quando você quer começar?',
    options: {
      now: 'Agora',
      month: 'Nos próximos 30 dias',
      later: 'Daqui a alguns meses',
      researching: 'Só estou pesquisando',
    },
  },
  {
    id: 'investment',
    label: 'Investimento',
    question: 'A mentoria é paga. Como isso funciona para você hoje?',
    options: {
      ready: 'Posso investir agora',
      depends: 'Depende do valor',
      free: 'Por enquanto, só conteúdo gratuito',
    },
  },
] as const

type ChoiceId = (typeof CHOICE_QUESTIONS)[number]['id']

export type MentorshipAnswers = Record<
  ChoiceId | 'challenge' | 'name' | 'email' | 'whatsapp',
  string
>

export const EMPTY_ANSWERS: MentorshipAnswers = {
  moment: '',
  goal: '',
  timing: '',
  investment: '',
  challenge: '',
  name: '',
  email: '',
  whatsapp: '',
}

export const CHALLENGE_LENGTH = { min: 10, max: 1000 } as const

export type LeadPriority = 'hot' | 'warm' | 'cold'

export function getLeadPriority({
  timing,
  investment,
}: Pick<MentorshipAnswers, 'timing' | 'investment'>): LeadPriority {
  if (investment === 'free' || timing === 'researching') return 'cold'
  if (investment === 'ready' && timing !== 'later') return 'hot'
  return 'warm'
}
