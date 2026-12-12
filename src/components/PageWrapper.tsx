import Header from './Header'
import Footer from './Footer'
import { JSX, ReactNode } from 'react'
import styles from './PageWrapper.module.css'

type Props = {
  children: ReactNode
}

export default function PageWrapper({
  children,
}: Readonly<Props>): JSX.Element {
  return (
    <div className={styles.layout}>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
