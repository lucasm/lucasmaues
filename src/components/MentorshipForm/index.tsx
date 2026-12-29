'use client'

import {
  sendMentorshipApplication,
  type MentorshipResult,
} from '@/app/(pages)/mentor/actions'
import Button from '@/components/Button'
import {
  CHALLENGE_LENGTH,
  CHOICE_QUESTIONS,
  EMPTY_ANSWERS,
  getLeadPriority,
  type MentorshipAnswers,
} from '@/data/mentorship'
import { ROUTES } from '@/routes/routes'
import { applyPhoneMask, PHONE_PATTERN } from '@/utils/phone'
import { IconArrowLeft, IconArrowRight, IconCheck } from '@tabler/icons-react'
import Link from 'next/link'
import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type FormEvent,
} from 'react'
import styles from './MentorshipForm.module.css'

interface MentorshipFormProps {
  whatsappUrl: string
  freeContentUrl: string
}

const CHALLENGE_STEP = CHOICE_QUESTIONS.length
const CONTACT_STEP = CHALLENGE_STEP + 1
const TOTAL_STEPS = CONTACT_STEP + 1

// Shows the chosen option for a moment, and absorbs double clicks
const ADVANCE_DELAY_MS = 220

export default function MentorshipForm({
  whatsappUrl,
  freeContentUrl,
}: Readonly<MentorshipFormProps>) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(EMPTY_ANSWERS)
  const [result, setResult] = useState<MentorshipResult | null>(null)
  const [isPending, startTransition] = useTransition()

  const cardRef = useRef<HTMLDivElement>(null)
  const honeypotRef = useRef<HTMLInputElement>(null)
  const shouldFocus = useRef(false)
  const advanceTimer = useRef<number | undefined>(undefined)

  const isSent = result?.ok === true
  const choice = CHOICE_QUESTIONS[step]

  useEffect(() => () => window.clearTimeout(advanceTimer.current), [])

  // Moves the focus with the step, but never when the page loads
  useEffect(() => {
    if (!shouldFocus.current) return
    shouldFocus.current = false
    cardRef.current?.querySelector<HTMLElement>('[data-step-focus]')?.focus()
  }, [step, isSent])

  function goToStep(nextStep: number) {
    window.clearTimeout(advanceTimer.current)
    shouldFocus.current = true
    setResult(null)
    setStep(nextStep)
  }

  function setAnswer(id: keyof MentorshipAnswers, value: string) {
    setAnswers((current) => ({ ...current, [id]: value }))
  }

  function handleChoice(id: keyof MentorshipAnswers, value: string) {
    setAnswer(id, value)
    window.clearTimeout(advanceTimer.current)
    advanceTimer.current = window.setTimeout(
      () => goToStep(step + 1),
      ADVANCE_DELAY_MS
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (step !== CONTACT_STEP) {
      goToStep(step + 1)
      return
    }
    if (isPending) return

    setResult(null)
    startTransition(async () => {
      let response: MentorshipResult
      try {
        response = await sendMentorshipApplication(
          answers,
          honeypotRef.current?.value ?? ''
        )
      } catch {
        // Offline, or the page is older than the current deploy
        response = {
          ok: false,
          error: 'Não consegui receber as suas respostas agora.',
        }
      }

      if (response.ok) {
        shouldFocus.current = true
        window.gtag?.('event', 'generate_lead', {
          lead_source: 'mentorship',
          lead_priority: getLeadPriority(answers),
        })
      }
      setResult(response)
    })
  }

  if (isSent) {
    const isCold = getLeadPriority(answers) === 'cold'

    return (
      <div className={styles.card} ref={cardRef}>
        <span className={styles.successIcon} aria-hidden="true">
          <IconCheck />
        </span>
        <h2 className={styles.question} tabIndex={-1} data-step-focus>
          Recebi as suas respostas, {answers.name.trim().split(/\s+/)[0]}!
        </h2>
        <p className={styles.text}>
          {isCold
            ? 'Vou ler tudo e te respondo por e-mail. Enquanto isso, aproveite o meu conteúdo gratuito.'
            : 'Vou ler tudo e te respondo por e-mail com os próximos passos. Se preferir, já me chame no WhatsApp.'}
        </p>
        <Button
          className={styles.primary}
          url={isCold ? freeContentUrl : whatsappUrl}
          isExternal>
          {isCold ? 'Ver conteúdo gratuito' : 'Chamar no WhatsApp'}
          <IconArrowRight aria-hidden="true" />
        </Button>
      </div>
    )
  }

  return (
    <div className={styles.card} ref={cardRef}>
      <div className={styles.top}>
        {step > 0 && (
          <button
            type="button"
            className={styles.back}
            aria-label="Voltar para a pergunta anterior"
            disabled={isPending}
            onClick={() => goToStep(step - 1)}>
            <IconArrowLeft aria-hidden="true" />
          </button>
        )}
        <progress
          className={styles.progress}
          value={step + 1}
          max={TOTAL_STEPS}
          aria-label="Progresso"
        />
        <span className={styles.count}>
          {step + 1} de {TOTAL_STEPS}
        </span>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        {choice && (
          <div
            key={choice.id}
            className={styles.step}
            role="group"
            aria-labelledby="mentorship-question">
            <h2
              id="mentorship-question"
              className={styles.question}
              tabIndex={-1}
              data-step-focus>
              {choice.question}
            </h2>
            <div className={styles.options}>
              {Object.entries(choice.options).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={styles.option}
                  aria-pressed={answers[choice.id] === value}
                  onClick={() => handleChoice(choice.id, value)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === CHALLENGE_STEP && (
          <div key="challenge" className={styles.step}>
            <h2 className={styles.question}>
              <label htmlFor="mentorship-challenge">
                O que está te travando hoje?
              </label>
            </h2>
            <textarea
              id="mentorship-challenge"
              className={styles.field}
              rows={5}
              required
              minLength={CHALLENGE_LENGTH.min}
              maxLength={CHALLENGE_LENGTH.max}
              aria-describedby="mentorship-challenge-hint"
              data-step-focus
              value={answers.challenge}
              onChange={(event) => setAnswer('challenge', event.target.value)}
            />
            <p id="mentorship-challenge-hint" className={styles.hint}>
              Uma ou duas frases já ajudam.
            </p>
            <button type="submit" className={styles.submit}>
              Continuar
              <IconArrowRight aria-hidden="true" />
            </button>
          </div>
        )}

        {step === CONTACT_STEP && (
          <div key="contact" className={styles.step}>
            <h2 className={styles.question}>
              Posso entrar em contato {answers.name}?
            </h2>

            <label className={styles.label}>
              Nome *
              <input
                className={styles.field}
                type="text"
                name="name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                data-step-focus
                value={answers.name}
                onChange={(event) => setAnswer('name', event.target.value)}
              />
            </label>

            <label className={styles.label}>
              Email *
              <input
                className={styles.field}
                type="email"
                name="email"
                autoComplete="email"
                required
                maxLength={254}
                value={answers.email}
                onChange={(event) => setAnswer('email', event.target.value)}
              />
            </label>

            <label className={styles.label}>
              WhatsApp (opcional)
              <input
                className={styles.field}
                type="tel"
                name="whatsapp"
                autoComplete="tel"
                pattern={PHONE_PATTERN}
                title="Número com DDD, por exemplo (11) 91234-5678"
                maxLength={30}
                value={answers.whatsapp}
                onChange={(event) =>
                  setAnswer('whatsapp', applyPhoneMask(event.currentTarget))
                }
              />
            </label>

            {/* Hidden from people: only bots fill it */}
            <input
              ref={honeypotRef}
              className={styles.honeypot}
              type="text"
              name="company_site"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <button
              type="submit"
              className={styles.submit}
              disabled={isPending}>
              {isPending ? 'Enviando...' : 'Quero minha mentoria'}
              {!isPending && <IconArrowRight aria-hidden="true" />}
            </button>

            {result?.ok === false && (
              <p className={styles.error} role="alert">
                {result.error} Se continuar,{' '}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  me chame no WhatsApp
                </a>
                .
              </p>
            )}

            <p className={styles.hint}>
              Dados usados para responder sobre a mentoria, conforme explicado
              na{' '}
              <Link href={ROUTES.LEGAL.path} target="_blank">
                Política de Privacidade
              </Link>
            </p>
          </div>
        )}
      </form>
    </div>
  )
}
