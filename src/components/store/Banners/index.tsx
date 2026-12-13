import { IconRosetteDiscountCheck } from '@tabler/icons-react'
import { ReactElement } from 'react'
import { IconGift } from '../../Svgs'
import Style from './Banners.module.css'

interface BannerProps {
  link: string
  external: boolean
  title: string
  subtitle: string
  image: ReactElement
}

export default function Banners() {
  const banners = [
    {
      link: '#products',
      external: false,
      title: 'Compra segura',
      subtitle:
        'Produtos com garantia. Entregues por Amazon, Mercado Livre ou AliExpress. Além disso, você pode solicitar reembolso caso o produto não chegue ou seja diferente do anunciado. ',
      image: <IconRosetteDiscountCheck />,
    },
    {
      link: 'https://www.meliuz.com.br/i/ref_lucasmauess?ref_source=2',
      external: true,
      title: 'Receba R$ 5,00 de bônus',
      subtitle:
        'Ainda não recebe cashback nas compras online? Ative o Méliuz e ganhe dinheiro de volta em milhares de lojas. Ganhe R$ 5,00 de bônus na primeira compra, com meu link de indicação!',
      image: <IconGift />,
    },
  ]

  function Banner({ link, external, title, subtitle, image }: BannerProps) {
    return (
      <a
        href={link}
        target={external ? '_blank' : '_self'}
        rel="noopener noreferrer"
        className={Style.containerDiscount}>
        <figure>{image}</figure>
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </a>
    )
  }

  return (
    <div className={Style.container}>
      {banners.map((banner, index) => (
        <Banner
          key={index}
          link={banner.link}
          external={banner.external}
          title={banner.title}
          subtitle={banner.subtitle}
          image={banner.image}
        />
      ))}
    </div>
  )
}
