import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import Book from '@/pages/Book'
import Credits from '@/pages/Credits'
import Experiences from '@/pages/Experiences'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import VillaDetail from '@/pages/VillaDetail'
import Villas from '@/pages/Villas'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/villas', element: <Villas /> },
      { path: '/villas/:slug', element: <VillaDetail /> },
      { path: '/experiences', element: <Experiences /> },
      { path: '/book', element: <Book /> },
      { path: '/credits', element: <Credits /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
