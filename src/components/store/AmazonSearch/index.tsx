import debounce from 'lodash/debounce'
import { useEffect, useMemo, useState } from 'react'
import { IconAmazon } from '../../Svgs'
import StyleProductCard from '../ProductCard/ProductCard.module.css'
import SearchNotFound from '../SearchNotFound'

interface AmazonSearchProps {
  keyword: string
  onReset: () => void
}

const AmazonSearch = ({ keyword, onReset }: AmazonSearchProps) => {
  const [items, setItems] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | undefined>(undefined)

  // Debounce a função de busca para evitar chamadas excessivas
  const debouncedFetchItems = useMemo(
    () =>
      debounce(async (searchTerm) => {
        if (!searchTerm) return

        setLoading(true)
        setItems(null)
        setError(undefined)

        try {
          const response = await fetch(
            `/api/amazonSearch?Keywords=${encodeURIComponent(searchTerm)}`
          )
          if (!response.ok) {
            throw new Error('Erro ao buscar os itens')
          }
          const data = await response.json()
          setItems(data)
          setLoading(false)
        } catch (error: unknown) {
          if (error instanceof Error) {
            setError(error.message)
          } else {
            setError(String(error) || 'Erro ao buscar os itens')
          }
          setLoading(false)
        }
      }, 500), // 500ms de delay antes de disparar a busca
    []
  )

  useEffect(() => {
    debouncedFetchItems(keyword)

    // Cleanup do debounce na desmontagem do componente
    return () => {
      debouncedFetchItems.cancel()
    }
  }, [keyword, debouncedFetchItems])

  if (loading) return <p style={{ marginTop: '2rem' }}>Carregando...</p>
  if (error) return <SearchNotFound onReset={onReset} />

  return (
    <div>
      <h2>Resultados para "{keyword}"</h2>

      {items?.SearchResult?.Items?.length > 0 && (
        <ul className={StyleProductCard.container}>
          {items?.SearchResult?.Items?.map((item: any, index: number) => (
            <li key={index} className={StyleProductCard.product}>
              <a href={item?.DetailPageURL} target="_blank" rel="noreferrer">
                <img
                  src={item?.Images?.Primary?.Large?.URL}
                  alt={item?.ItemInfo?.Title?.DisplayValue}
                />
                <h2>{item?.ItemInfo?.Title?.DisplayValue}</h2>
              </a>
            </li>
          ))}
          <li className={StyleProductCard.product}>
            <a
              href={items?.SearchResult?.SearchURL}
              target="_blank"
              rel="noreferrer">
              <IconAmazon />
              <h2>Ver mais "{keyword}" na Amazon</h2>
            </a>
          </li>
        </ul>
      )}

      {items?.Errors && <SearchNotFound onReset={onReset} />}
    </div>
  )
}

export default AmazonSearch
