'use client'

import { ROUTES, SHOP_FILTER_LABELS } from '@/routes/routes'
import { IconChevronDown, IconSearch, IconX } from '@tabler/icons-react'
import debounce from 'lodash/debounce'
import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react'
import AmazonSearch from '../AmazonSearch'
import Style from './SearchFilter.module.css'

interface SearchFilterProps {
  currentCategory: string
  currentBrand: string
  categories: string[]
  onCategoryChange: (category: string) => void
  onBrandChange: (brand: string) => void
  onSearchChange: (searchTerm: string) => void
  isEmptySearch: boolean
}

export default function SearchFilter({
  currentCategory,
  currentBrand,
  categories,
  onCategoryChange,
  onBrandChange,
  onSearchChange,
  isEmptySearch,
}: SearchFilterProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const refInput = useRef<HTMLInputElement | null>(null)
  const hasActiveCategory =
    currentCategory !== SHOP_FILTER_LABELS.ALL_CATEGORIES
  const hasActiveBrand = currentBrand !== SHOP_FILTER_LABELS.ALL_BRANDS
  const hasActiveFilters =
    searchTerm !== '' || hasActiveCategory || hasActiveBrand

  const focusInput = () => {
    refInput.current?.focus()
  }

  const updateUrlParam = (name: 'q' | 'category', value: string) => {
    const url = new URL(window.location.href)
    url.pathname = ROUTES.SHOP.path
    if (value) {
      url.searchParams.set(name, value)
    } else {
      url.searchParams.delete(name)
    }
    window.history.replaceState(null, '', url.toString())
  }

  // In the URL, so the filter is still there when coming back from a product
  const changeCategory = (category: string) => {
    onCategoryChange(category)
    updateUrlParam(
      'category',
      category === SHOP_FILTER_LABELS.ALL_CATEGORIES ? '' : category
    )
  }

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    changeCategory(event.target.value)
  }

  const clearSearch = () => {
    setSearchTerm('')
    onSearchChange('')
    updateUrlParam('q', '')
  }

  const clearActiveFilter = () => {
    if (searchTerm !== '') {
      clearSearch()
      return
    }

    if (hasActiveCategory) {
      changeCategory(SHOP_FILTER_LABELS.ALL_CATEGORIES)
      return
    }

    if (hasActiveBrand) {
      onBrandChange(SHOP_FILTER_LABELS.ALL_BRANDS)
    }
  }

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = event.target.value
    setSearchTerm(newSearchTerm)
    onSearchChange(newSearchTerm)
    updateUrlParam('q', newSearchTerm)

    // Scrolla para o topo da página somente se houver um termo de busca
    if (newSearchTerm !== '' && window.scrollY > 200) {
      debouncedScrollToTop()
    } else {
      debouncedScrollToTop.cancel()
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 250, behavior: 'smooth' })
  }

  const debouncedScrollToTop = useCallback(
    debounce(() => {
      scrollToTop()
    }, 500),
    []
  )

  const resetAll = () => {
    setSearchTerm('')
    onSearchChange('')
    changeCategory(SHOP_FILTER_LABELS.ALL_CATEGORIES)
    onBrandChange(SHOP_FILTER_LABELS.ALL_BRANDS)
    updateUrlParam('q', '')
  }

  // Limpa o debounce ao desmontar o componente para evitar possíveis vazamentos de memória
  useEffect(() => {
    return () => {
      debouncedScrollToTop.cancel()
    }
  }, [debouncedScrollToTop])

  // Ao montar, lê `q` da URL e popula o campo de busca.
  useEffect(() => {
    const q = new URL(window.location.href).searchParams.get('q') || ''
    if (q) {
      setSearchTerm(q)
      onSearchChange(q)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={Style.container}>
      <div className={Style.containerSearchFilter} id="products">
        <div className={Style.containerInput}>
          {/* Input busca */}
          <div className={Style.searchBar}>
            <input
              name="search"
              ref={refInput}
              type="text"
              placeholder="Buscar"
              value={searchTerm}
              onChange={handleSearchChange}
              className={Style.searchInput}
            />

            <button
              className={Style.buttonSearch}
              onClick={focusInput}
              aria-label="Buscar">
              <IconSearch />
            </button>
          </div>
        </div>

        {!isEmptySearch && (
          <div className={Style.containerSelect}>
            <div
              className={`${Style.dropdown} ${currentCategory !== SHOP_FILTER_LABELS.ALL_CATEGORIES ? Style.dropdownActive : ''}`}>
              <label htmlFor="category" className={Style.label}>
                Selecione a categoria:
              </label>
              <select
                translate="no"
                value={currentCategory}
                onChange={handleCategoryChange}
                className={Style.select}
                id="category">
                <option value={SHOP_FILTER_LABELS.ALL_CATEGORIES}>
                  {SHOP_FILTER_LABELS.ALL_CATEGORIES}
                </option>
                {categories.map((categoryName) => (
                  <option key={categoryName} value={categoryName}>
                    {categoryName}
                  </option>
                ))}
              </select>

              <IconChevronDown />
            </div>
          </div>
        )}

        {hasActiveFilters && (
          <button
            className={Style.clearFilters}
            onClick={clearActiveFilter}
            aria-label={searchTerm !== '' ? 'Limpar busca' : 'Limpar filtro'}>
            <IconX />
            {searchTerm !== '' ? 'Limpar busca' : 'Limpar filtro'}
          </button>
        )}
      </div>

      {isEmptySearch && (
        <AmazonSearch keyword={searchTerm} onReset={resetAll} />
      )}
    </div>
  )
}
