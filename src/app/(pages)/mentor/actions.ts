'use server'

import {
  CHALLENGE_LENGTH,
  CHOICE_QUESTIONS,
  EMPTY_ANSWERS,
  getLeadPriority,
  type LeadPriority,
  type MentorshipAnswers,
} from '@/data/mentorship'

const LEADS_EMAIL = 'lucasmaues@lucasmaues.com'

// Resend's test sender only delivers to the email of the Resend account.
// Set RESEND_FROM after verifying the domain, to send from it.
const DEFAULT_FROM = 'Mentoria <onboarding@resend.dev>'

const PRIORITY_LABELS: Record<LeadPriority, string> = {
  hot: 'Quente',
  warm: 'Morno',
  cold: 'Frio',
}

export type MentorshipResult = { ok: true } | { ok: false; error: string }

function getOptionLabel(options: Record<string, string>, value: string) {
  return Object.hasOwn(options, value) ? options[value] : undefined
}

// Anyone can call a server action, so nothing in the input is trusted
function parseAnswers(input: unknown): MentorshipAnswers | null {
  if (typeof input !== 'object' || input === null) return null

  const raw = input as Record<string, unknown>
  const answers = { ...EMPTY_ANSWERS }

  for (const key of Object.keys(answers) as (keyof MentorshipAnswers)[]) {
    const value = raw[key]
    if (typeof value !== 'string') return null
    answers[key] = value.trim()
  }

  // The name goes in the email subject, which must be a single line
  answers.name = answers.name.replace(/\s+/g, ' ')

  const phoneDigits = answers.whatsapp.replace(/\D/g, '').length
  const isValid =
    CHOICE_QUESTIONS.every(({ id, options }) =>
      getOptionLabel(options, answers[id])
    ) &&
    answers.challenge.length >= CHALLENGE_LENGTH.min &&
    answers.challenge.length <= CHALLENGE_LENGTH.max &&
    answers.name.length >= 2 &&
    answers.name.length <= 100 &&
    answers.email.length <= 254 &&
    /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(answers.email) &&
    (answers.whatsapp === '' || (phoneDigits >= 10 && phoneDigits <= 15))

  return isValid ? answers : null
}

function getWhatsappUrl(phone: string) {
  const digits = phone.replace(/\D/g, '')
  const isBrazilian = !phone.startsWith('+') && digits.length <= 11
  return `https://wa.me/${isBrazilian ? '55' : ''}${digits}`
}

function getEmailText(answers: MentorshipAnswers, priority: string) {
  return [
    `Prioridade: ${priority}`,
    '',
    `Nome: ${answers.name}`,
    `E-mail: ${answers.email}`,
    `WhatsApp: ${answers.whatsapp ? getWhatsappUrl(answers.whatsapp) : 'não informado'}`,
    '',
    ...CHOICE_QUESTIONS.map(
      ({ id, label, options }) =>
        `${label}: ${getOptionLabel(options, answers[id])}`
    ),
    '',
    'O que está travando:',
    answers.challenge,
    '',
    'Responda este e-mail para falar direto com a pessoa.',
  ].join('\n')
}

export async function sendMentorshipApplication(
  input: unknown,
  honeypot: unknown
): Promise<MentorshipResult> {
  // Only bots fill the hidden field: pretend it worked
  if (honeypot) return { ok: true }

  const answers = parseAnswers(input)
  if (!answers) {
    return { ok: false, error: 'Confira os seus dados e tente de novo.' }
  }

  const failure: MentorshipResult = {
    ok: false,
    error: 'Não consegui receber as suas respostas agora.',
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('Mentorship form: RESEND_API_KEY is not configured')
    return failure
  }

  const priority = PRIORITY_LABELS[getLeadPriority(answers)]

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || DEFAULT_FROM,
        to: [LEADS_EMAIL],
        reply_to: answers.email,
        subject: `[${priority}] Mentoria: ${answers.name}`,
        text: getEmailText(answers, priority),
      }),
      signal: AbortSignal.timeout(10_000),
    })

    if (!response.ok) {
      console.error(
        'Mentorship form: Resend refused the email',
        response.status,
        await response.text()
      )
      return failure
    }

    return { ok: true }
  } catch (error) {
    console.error('Mentorship form: failed to reach Resend', error)
    return failure
  }
}
