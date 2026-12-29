'use client'

import * as Select from '@radix-ui/react-select'
import { IconCheck, IconChevronDown } from '@tabler/icons-react'
import Style from './CategorySelect.module.css'

interface CategorySelectProps {
  value: string
  options: string[]
  isActive: boolean
  onChange: (category: string) => void
}

export default function CategorySelect({
  value,
  options,
  isActive,
  onChange,
}: CategorySelectProps) {
  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger
        className={`${Style.trigger} ${isActive ? Style.triggerActive : ''}`}
        aria-label="Categoria"
        translate="no">
        <Select.Value />
        <Select.Icon className={Style.icon}>
          <IconChevronDown aria-hidden="true" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          className={Style.content}
          position="popper"
          align="end"
          sideOffset={8}
          collisionPadding={24}
          translate="no">
          <Select.Viewport className={Style.viewport}>
            {options.map((option) => (
              <Select.Item className={Style.item} key={option} value={option}>
                <Select.ItemText>{option}</Select.ItemText>
                <Select.ItemIndicator className={Style.indicator}>
                  <IconCheck aria-hidden="true" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}
