'use client'

import Radio from '@/components/tools/Radio'
import { useToolUrl } from '@/contexts/ToolUrlContext'
import { normalizeUrl } from '@/utils/url'
import * as RadioGroup from '@radix-ui/react-radio-group'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import type { ToolService, ToolSubcategory } from '../data/sources'
import styles from './InputUrl.module.css'

interface InputUrlProps {
  subcategories: ToolSubcategory[]
}

interface ServiceOption {
  id: string
  service: ToolService
}

export default function InputUrl({ subcategories }: InputUrlProps) {
  const serviceOptions = useMemo<ServiceOption[]>(
    () =>
      subcategories.flatMap((subcategory, subcategoryIndex) =>
        subcategory.services.map((service, serviceIndex) => ({
          id: `${subcategoryIndex}-${serviceIndex}`,
          service,
        }))
      ),
    [subcategories]
  )
  const [selectedServiceId, setSelectedServiceId] = useState('')
  const selectedService = serviceOptions.find(
    (option) => option.id === selectedServiceId
  )?.service
  const { url: value, setUrl: setValue } = useToolUrl()
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setSelectedServiceId(serviceOptions[0]?.id ?? '')
    setError('')
  }, [serviceOptions])

  const targetUrl = useMemo(() => {
    const normalizedUrl = normalizeUrl(value)
    if (!normalizedUrl || !selectedService || selectedService.unavailable) {
      return ''
    }

    const serviceValue = (
      selectedService.protocol
        ? normalizedUrl
        : normalizedUrl.replace(/^https?:\/\//i, '')
    ).replace(/\/+$/, '')

    return (
      selectedService.url +
      (selectedService.encode
        ? encodeURIComponent(serviceValue)
        : serviceValue) +
      (selectedService.additional ?? '')
    )
  }, [selectedService, value])

  const hasServices = serviceOptions.length > 0

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!normalizeUrl(value)) {
      setError('Enter a valid website URL, such as example.com.')
      return
    }
    if (!selectedService || selectedService.unavailable) {
      setError('Select an available service to continue.')
      return
    }

    setError('')
    window.open(targetUrl, '_blank', 'noopener,noreferrer')
  }

  if (!hasServices) {
    return (
      <p className={styles.emptyState}>
        Online services for this category have not been configured yet.
      </p>
    )
  }

  return (
    <div className={styles.checker}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label className={styles.visuallyHidden} htmlFor="tool-url">
          URL
        </label>
        <input
          id="tool-url"
          ref={inputRef}
          type="url"
          autoFocus
          inputMode="url"
          autoComplete="url"
          required
          placeholder="Enter the URL"
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'tool-url-error' : undefined}
          onChange={(event) => {
            setValue(event.target.value)
            setError('')
          }}
        />
        <button
          type="submit"
          disabled={!selectedService || selectedService.unavailable}>
          Check
        </button>
      </form>

      {error && (
        <p className={styles.error} id="tool-url-error" role="alert">
          {error}
        </p>
      )}

      {selectedService?.unavailable && (
        <p className={styles.emptyState} role="status">
          This service is currently unavailable.
        </p>
      )}

      <RadioGroup.Root
        className={styles.services}
        value={selectedServiceId}
        onValueChange={(id) => {
          setSelectedServiceId(id)
          setError('')
          inputRef.current?.focus()
        }}
        aria-label="Available services">
        {subcategories.map((subcategory, subcategoryIndex) => (
          <div
            className={styles.subcategory}
            key={subcategory.title ?? `subcategory-${subcategoryIndex}`}>
            <h2>{subcategory.title ?? 'Source'}</h2>
            <div className={styles.serviceList}>
              {subcategory.services.map((service, serviceIndex) => (
                <Radio
                  key={`${subcategoryIndex}-${serviceIndex}`}
                  value={`${subcategoryIndex}-${serviceIndex}`}>
                  {service.name}
                </Radio>
              ))}
            </div>
          </div>
        ))}
      </RadioGroup.Root>
    </div>
  )
}
