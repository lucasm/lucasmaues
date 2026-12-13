'use client'

import { STORE_FILTER_LABELS } from '@/routes/routes'
import debounce from 'lodash/debounce'
import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react'
import { IconChevronDown, IconClose, IconSearch } from '../../Svgs'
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
    currentCategory !== STORE_FILTER_LABELS.ALL_CATEGORIES
  const hasActiveBrand = currentBrand !== STORE_FILTER_LABELS.ALL_BRANDS
  const hasActiveFilters =
    searchTerm !== '' || hasActiveCategory || hasActiveBrand

  const focusInput = () => {
    refInput.current?.focus()
  }

  const updateSearchUrl = (newSearchTerm: string) => {
    const url = new URL(window.location.href)
    url.pathname = '/store'
    if (newSearchTerm) {
      url.searchParams.set('q', newSearchTerm)
    } else {
      url.searchParams.delete('q')
    }
    window.history.replaceState(null, '', url.toString())
  }

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onCategoryChange(event.target.value)
  }

  const clearSearch = () => {
    setSearchTerm('')
    onSearchChange('')
    updateSearchUrl('')
  }

  const clearActiveFilter = () => {
    if (searchTerm !== '') {
      clearSearch()
      return
    }

    if (hasActiveCategory) {
      onCategoryChange(STORE_FILTER_LABELS.ALL_CATEGORIES)
      return
    }

    if (hasActiveBrand) {
      onBrandChange(STORE_FILTER_LABELS.ALL_BRANDS)
    }
  }

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = event.target.value
    setSearchTerm(newSearchTerm)
    onSearchChange(newSearchTerm)
    updateSearchUrl(newSearchTerm)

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
    onCategoryChange(STORE_FILTER_LABELS.ALL_CATEGORIES)
    onBrandChange(STORE_FILTER_LABELS.ALL_BRANDS)
    updateSearchUrl('')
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
    <div className={Style.container} id="products">
      <div className={Style.containerSearchFilter}>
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
              className={`${Style.dropdown} ${currentCategory !== STORE_FILTER_LABELS.ALL_CATEGORIES ? Style.dropdownActive : ''}`}>
              <label htmlFor="category" className={Style.label}>
                Selecione a categoria:
              </label>
              <select
                translate="no"
                value={currentCategory}
                onChange={handleCategoryChange}
                className={Style.select}
                id="category">
                <option value={STORE_FILTER_LABELS.ALL_CATEGORIES}>
                  {STORE_FILTER_LABELS.ALL_CATEGORIES}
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
            <IconClose />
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
