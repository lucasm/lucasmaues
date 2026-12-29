import type { Product } from '@/data/productsBR'
import { ROUTES } from '@/routes/routes'
import { IconChecks } from '@tabler/icons-react'
import Link from 'next/link'
import style from './ProductCard.module.css'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <li className={style.product}>
      <Link href={`${ROUTES.SHOP.path}/${product.slug}`} className={style.link}>
        <figure>
          <img
            src={product.image}
            alt={'Fotografia do produto ' + product.title}
          />
          {product.topSale && (
            <span>
              <IconChecks />
            </span>
          )}
        </figure>
        {/* <p>{product.manufacturer}</p> */}
        <h2>{product.title}</h2>
      </Link>
    </li>
  )
}
