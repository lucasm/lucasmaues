import { CONTACTS, CONTACTS_LIST, IContacts } from '@/data/contacts'
import type { JSX } from 'react'
import Styles from './LinksSocial.module.css'

const primaryLinks: IContacts[] = [
  CONTACTS.whatsapp,
  CONTACTS.email,
  CONTACTS.linkedin,
]

const otherLinks = CONTACTS_LIST.filter(
  (link) => link.active && !primaryLinks.includes(link)
)

function LinkList({
  links,
  className,
}: Readonly<{ links: IContacts[]; className: string }>) {
  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            translate="no">
            {link.icon}
            <span>{link.title}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function LinksSocial(): JSX.Element {
  return (
    <>
      <LinkList links={primaryLinks} className={Styles.primary} />
      <h2 className={Styles.heading}>Follow me</h2>
      <LinkList links={otherLinks} className={Styles.others} />
    </>
  )
}
