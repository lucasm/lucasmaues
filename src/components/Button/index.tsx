import Link from 'next/link'
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  JSX,
  MouseEventHandler,
  ReactNode,
} from 'react'
import Styles from './Button.module.css'

type ButtonVariant = 'yellow' | 'black' | 'whiteBorder' | 'blackBorder'

type ButtonSize = 'small' | 'medium'

type CustomProps = {
  url?: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  isExternal?: boolean
  fullWidth?: boolean
}

type ButtonProps = CustomProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'children' | 'onClick' | 'size'
  > & {
    onClick: MouseEventHandler<HTMLButtonElement>
  }

type LinkButtonProps = CustomProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'children' | 'href' | 'onClick' | 'size'
  > & {
    onClick?: never
  }

type Props = ButtonProps | LinkButtonProps

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  yellow: Styles.yellow,
  black: Styles.black,
  whiteBorder: Styles.whiteBorder,
  blackBorder: Styles.blackBorder,
}

function getClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean | undefined,
  customClassName: string | undefined
) {
  return [
    Styles.button,
    VARIANT_CLASS[variant],
    size === 'small' ? Styles.small : '',
    fullWidth ? Styles.fullWidth : '',
    customClassName ?? '',
  ]
    .filter(Boolean)
    .join(' ')
}

export default function Button(props: Readonly<Props>): JSX.Element {
  if ('onClick' in props && props.onClick) {
    const {
      children,
      url: _url,
      variant = 'yellow',
      size = 'medium',
      isExternal: _isExternal,
      fullWidth,
      className: customClassName,
      onClick,
      ...buttonProps
    } = props

    void _url
    void _isExternal

    return (
      <button
        {...buttonProps}
        type={buttonProps.type ?? 'button'}
        className={getClassName(variant, size, fullWidth, customClassName)}
        onClick={onClick}>
        {children}
      </button>
    )
  }

  const {
    url,
    children,
    variant = 'yellow',
    size = 'medium',
    isExternal,
    fullWidth,
    className: customClassName,
    ...linkProps
  } = props

  return (
    <Link
      {...linkProps}
      href={url || '#'}
      className={getClassName(variant, size, fullWidth, customClassName)}
      target={linkProps.target ?? (isExternal ? '_blank' : '_self')}
      rel={linkProps.rel ?? (isExternal ? 'noopener noreferrer' : '')}>
      {children}
    </Link>
  )
}
