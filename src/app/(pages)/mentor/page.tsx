import BlogPosts from '@/components/BlogPosts'
import Button from '@/components/Button'
import PageWrapper from '@/components/PageWrapper'
import PatreonCheck from '@/components/PatreonCheck'
import SvgAnimateMentorship from '@/components/SvgAnimateMentorship'
import { CONTACTS } from '@/data/contacts'
import { ROUTES } from '@/routes/routes'
import { getPageMetadata } from '@/utils/metadata'

export const metadata = getPageMetadata('MENTORSHIP')

export default function PageMentor() {
  return (
    <PageWrapper>
      <section>
        <div className="page">
          <div className="container">
            <h1>{ROUTES.MENTORSHIP.title}</h1>

            <p className="description" style={{ textAlign: 'center' }}>
              Com mais de {new Date().getFullYear() - 2016} anos de experiência
              em tecnologia, lidero hoje times como Tech Lead em arquitetura, AI
              engineering e construção de produtos no setor bancário. Nesta
              mentoria, ajudo profissionais e estudantes de TI a destravar os
              próximos passos da carreira com direção e prática.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <article>
            <SvgAnimateMentorship />

            <h3>O que é a mentoria?</h3>

            <p>
              A mentoria é um espaço seguro de crescimento e aprendizado. Você
              sente que se esforça mas não cresce na carreira? Eu te ajudo a se
              destacar no mercado de trabalho de tecnologia, aproveitando as
              suas qualidades.
            </p>

            <h3>Metodologia 1XL</h3>

            <p>
              Quando você compra cursos e não faz, ou quando você tenta fazer
              tudo ao mesmo tempo, você está tentando ser 10X ou multifuncional.
              Mas na verdade precisa ser 1X + iterar. Essa é a minha filosofia
              de trabalho. Eu chamo de "1XL" o conjunto de práticas e técnicas
              que eu desenvolvi ao longo dos anos para me tornar um profissional
              mais produtivo, e com qualidade de vida.{' '}
            </p>

            <p>
              Não é sobre fórmulas mágicas. 1X significa fazer uma vez e fazer
              bem feito. L significa "level up", ou seja, aumentar o nível,
              automatizar e escalar. É sobre resultados baseado em ações
              assertivas. É sobre fazer o que precisa ser feito. Com calma,
              foco, disciplina, consistência e analisando os dados de impacto e
              o ambiente de negócios ao seu redor.
            </p>

            <code>
              "Qualquer organização que projete um sistema, produzirá um projeto
              cuja estrutura é uma cópia da estrutura de comunicação da
              organização."
              <br />
              <br />— Lei de Conway (1967)
            </code>

            <h3>Como funciona?</h3>
            <p>
              A mentoria é realizada por videochamada. Durante a primeira sessão
              vamos conversar e entender o seu momento atual na TI. Quais as
              suas necessidades e desafios? Com base nisso, vamos definir metas
              e traçar um plano de ação de curto ou médio prazo para você
              alcançar os seus objetivos. E vou te passar feedbacks fundamentais
              para o seu crescimento.
            </p>

            <h3>Quem pode participar?</h3>

            <p>
              Profissionais de TI, desenvolvedores e estudantes que buscam
              orientação e suporte para evoluir na carreira e estudos.
            </p>

            {/* <h3>O que você precisa?</h3>
            <p>
              - Estar disposto a aprender e evoluir
              <br />
              - Ser verdadeiro
              <br />- Ter comprometimento para executar o plano de ação
            </p> */}

            <h3>Pontos chave e benefícios:</h3>

            <p>
              - Orientação profissional
              <br />
              - Plano de ação personalizado com foco nos seus objetivos
              <br />
              - Desenvolvimento comportamental de soft skills
              <br />
              - Recomendações para aprendizado técnico de hard skills
              <br />
              - Feedback prático para o seu crescimento (o que você precisa
              melhorar e como melhorar)
              <br />
              - Avaliação dos resultados alcançados
              <br />- Independência (fase final da mentoria)
            </p>

            <h3>Agende uma sessão:</h3>

            <p>
              Duração: 45 minutos
              <br />
              Formato: Videochamada + Plano de ação personalizado
              <br />
              Pagamento: Patreon
              <br />
              <br />
            </p>

            <Button variant="black" url={CONTACTS?.patreon?.url} isExternal>
              <>
                Agendar via {CONTACTS?.patreon?.icon}
                {CONTACTS?.patreon?.title}{' '}
              </>
            </Button>

            <PatreonCheck />
          </article>
        </div>
      </section>

      <section>
        <div>
          <article></article>
        </div>

        <BlogPosts />
      </section>
    </PageWrapper>
  )
}
