import { MotionConfig } from 'motion/react'
import { RouterProvider } from 'react-router-dom'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { router } from '@/routes'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <RouterProvider router={router} />
      </SmoothScroll>
    </MotionConfig>
  )
}
