import Button from '@/components/Button'
import MentorshipForm from '@/components/MentorshipForm'
import PageWrapper from '@/components/PageWrapper'
import PatreonCheck from '@/components/PatreonCheck'
import ProfilePhoto from '@/components/ProfilePhoto'
import { CONTACTS } from '@/data/contacts'
import { ROUTES } from '@/routes/routes'
import { getPageMetadata } from '@/utils/metadata'
import { IconArrowUp, IconCheck } from '@tabler/icons-react'
import styles from './page.module.css'

export const metadata = getPageMetadata('MENTORSHIP')

const WHATSAPP_URL = `${CONTACTS.whatsapp.url}?text=${encodeURIComponent(
  'Oi Lucas, vim pela página da mentoria e quero saber mais.'
)}`

const STEPS = [
  {
    title: 'Você responde o formulário',
    text: 'São 6 perguntas rápidas para eu entender o seu momento e o seu objetivo.',
  },
  {
    title: 'Conversamos por vídeo',
    text: 'Em 45 minutos, olhamos para os seus desafios e definimos as suas metas.',
  },
  {
    title: 'Você sai com um plano de ação',
    text: 'De curto ou médio prazo, com os próximos passos para chegar ao seu objetivo.',
  },
]

const BENEFITS = [
  'Plano de ação personalizado para o seu objetivo',
  'Feedback direto sobre o que melhorar e como',
  'Recomendações do que estudar em hard skills',
  'Desenvolvimento de soft skills',
  'Avaliação dos resultados que você alcançou',
]

export default function PageMentor() {
  return (
    <PageWrapper>
      <div lang="pt-BR" className={styles.mentor}>
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroGrid}>
              <div className={styles.intro}>
                <h1>
                  Mentoria: Destrave o próximo passo da sua carreira em
                  tecnologia
                </h1>
                <p>
                  Você se esforça, mas sente que não cresce? Na mentoria
                  individual, eu te ajudo a definir metas claras e a montar um
                  plano para alcançá-las.
                </p>
              </div>

              <div id="form" className={styles.form}>
                <MentorshipForm
                  whatsappUrl={WHATSAPP_URL}
                  freeContentUrl={CONTACTS.youtube.url}
                />
                <PatreonCheck />
              </div>

              <div className={styles.author}>
                <span className={styles.photo}>
                  <ProfilePhoto />
                </span>
                <p>
                  <strong translate="no">{ROUTES.HOME.title}</strong>
                  <br />
                  Tech Lead em arquitetura, AI engineering e produtos no setor
                  bancário. Mais de {new Date().getFullYear() - 2016} anos em
                  tecnologia.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <h2 className={styles.sectionTitle}>Como funciona</h2>
            <ol className={styles.steps}>
              {STEPS.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section>
          <div className="container">
            <div className={styles.details}>
              <div>
                <h2 className={styles.sectionTitle}>O que você leva</h2>
                <ul className={styles.benefits}>
                  {BENEFITS.map((benefit) => (
                    <li key={benefit}>
                      <IconCheck aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className={styles.sectionTitle}>Método 1XL</h2>
                <p>
                  Quem tenta fazer tudo ao mesmo tempo acaba com cursos parados
                  e pouca evolução. <strong>1X</strong> é fazer uma coisa de
                  cada vez, bem feita. <strong>L</strong> é level up: aumentar o
                  nível, automatizar e escalar.
                </p>
                <p>
                  É assim que eu trabalho, e é o que vamos aplicar na sua
                  carreira: foco, consistência e qualidade de vida.
                </p>
              </div>
            </div>

            <div className={styles.cta}>
              <p>
                Para estudantes e profissionais de TI. Sessões por videochamada,
                com pagamento pelo Patreon.
              </p>
              <Button variant="black" url="#form">
                Quero a mentoria
                <IconArrowUp aria-hidden="true" />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  )
}
