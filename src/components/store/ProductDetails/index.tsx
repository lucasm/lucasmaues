import Button from '@/components/Button'
import type { Product } from '@/data/productsBR'
import { IconArrowUpRight, IconStarFilled } from '@tabler/icons-react'
import DiscountCoupons from '../DiscountCoupons'
import Style from './ProductDetails.module.css'

interface ProductDetailsProps {
  product: Product
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const offers = [
    { store: 'Amazon', url: product.url },
    { store: 'Mercado Livre', url: product.url_2 },
    { store: 'AliExpress', url: product.url_3 },
  ].filter((offer) => offer.url)

  return (
    <div className={Style.productDetail}>
      <figure>
        <div className={Style.stars}>
          <IconStarFilled />
          <span>{product.stars}</span>
        </div>

        <img
          src={product.image}
          alt={'Fotografia do produto ' + product.title}
          className={Style.brilho}
        />
      </figure>

      <div>
        {product.manufacturer && (
          <span className={Style.manufacturer}>{product.manufacturer}</span>
        )}

        <h1>{product.title}</h1>

        {offers.length > 0 && (
          <div className={Style.containerButtons}>
            {offers.map((offer) => (
              // Affiliate links: search engines ask for rel="sponsored"
              <Button
                key={offer.store}
                url={offer.url}
                rel="sponsored noopener noreferrer"
                isExternal>
                {offer.store}
                <IconArrowUpRight />
              </Button>
            ))}
          </div>
        )}

        <h2>Minha review:</h2>

        <p>{product.description}</p>

        <DiscountCoupons coupons={product.cupom} />
      </div>
    </div>
  )
}
