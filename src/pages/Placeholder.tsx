import type { ReactNode } from 'react'

type Props = {
  title: string
  description: string
  kicker: string
  heading: ReactNode
  children?: ReactNode
}

/** Temporary page shell until each page is built. Sets the route's title and description. */
export function Placeholder({ title, description, kicker, heading, children }: Props) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <section className="mx-auto flex min-h-[70vh] max-w-[1320px] flex-col justify-center px-5 py-28 md:px-10">
        <p className="kicker text-saffron-d">{kicker}</p>
        <h1 className="text-d1 mt-5">{heading}</h1>
        <p className="text-lead mt-6 max-w-xl">This page is a placeholder. The full design arrives in a later step.</p>
        {children}
      </section>
    </>
  )
}
