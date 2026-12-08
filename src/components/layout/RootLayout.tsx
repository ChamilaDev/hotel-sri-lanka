import { Outlet } from 'react-router-dom'

/** App shell. Nav, Footer, PageTransition and ScrollToTop slot in here in later steps. */
export function RootLayout() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-jungle focus:px-5 focus:py-3 focus:font-bold focus:text-paper"
      >
        Skip to content
      </a>
      <main id="content" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
    </>
  )
}
