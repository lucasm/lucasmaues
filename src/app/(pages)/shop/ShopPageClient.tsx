'use client'

import PageHeader from '@/components/PageHeader'
import PageWrapper from '@/components/PageWrapper'
import Banners from '@/components/store/Banners'
import ProductCard from '@/components/store/ProductCard'
import StyleCard from '@/components/store/ProductCard/ProductCard.module.css'
import SearchFilter from '@/components/store/SearchFilter'
import { productsBR } from '@/data/productsBR'
import { ROUTES, SHOP_FILTER_LABELS } from '@/routes/routes'
import { useEffect, useMemo, useRef, useState } from 'react'

export default function ShopPageClient() {
  const [category, setCategory] = useState<string>(
    SHOP_FILTER_LABELS.ALL_CATEGORIES
  )
  const [brand, setBrand] = useState<string>(SHOP_FILTER_LABELS.ALL_BRANDS)
  const [searchTerm, setSearchTerm] = useState('')
  const containerProductsRef = useRef<HTMLDivElement>(null)

  const availableCategories = useMemo(() => {
    return Array.from(
      new Set(
        productsBR
          .map((product) => product.category)
          .filter((categoryName): categoryName is string =>
            Boolean(categoryName)
          )
      )
    ).sort((a, b) => a.localeCompare(b, 'pt-BR'))
  }, [])

  const filteredProducts = productsBR.filter((product) => {
    const matchesCategory =
      category === SHOP_FILTER_LABELS.ALL_CATEGORIES ||
      product.category === category
    const matchesBrand =
      brand === SHOP_FILTER_LABELS.ALL_BRANDS || product.manufacturer === brand
    const manufacturer = product.manufacturer || ''
    const matchesSearchTerm =
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manufacturer.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesBrand && matchesSearchTerm
  })

  const isEmptySearch = useMemo(() => {
    return filteredProducts.length === 0
  }, [filteredProducts])

  const handleCategoryChange = (newCategory: string): void => {
    setCategory(newCategory)

    if (containerProductsRef.current) {
      containerProductsRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSearchChange = (newSearchTerm: string) => {
    setSearchTerm(newSearchTerm)
  }

  // Restores the category when coming back from a product page
  useEffect(() => {
    const urlCategory = new URL(window.location.href).searchParams.get(
      'category'
    )
    if (urlCategory && availableCategories.includes(urlCategory)) {
      setCategory(urlCategory)
    }
  }, [availableCategories])

  return (
    <PageWrapper>
      <section ref={containerProductsRef}>
        <div className="container">
          <PageHeader
            title={ROUTES.SHOP.title}
            description={ROUTES.SHOP.description}
            children={
              <SearchFilter
                currentCategory={category}
                currentBrand={brand}
                categories={availableCategories}
                onCategoryChange={handleCategoryChange}
                onBrandChange={setBrand}
                onSearchChange={handleSearchChange}
                isEmptySearch={isEmptySearch}
              />
            }
          />
        </div>

        {!isEmptySearch && (
          <div className="container">
            <ul className={StyleCard.container}>
              {filteredProducts.map((product) => (
                <ProductCard product={product} key={product.slug} />
              ))}
            </ul>
          </div>
        )}

        <div id="banner" className="container">
          <Banners />
        </div>
      </section>
    </PageWrapper>
  )
}
