import { useParams } from 'react-router-dom'
import { villas } from '@/content/site'
import NotFound from './NotFound'
import { Placeholder } from './Placeholder'

export default function VillaDetail() {
  const { slug } = useParams()
  const villa = villas.find((v) => v.slug === slug)
  if (!villa) return <NotFound />

  return (
    <Placeholder
      title={`${villa.name} — Talmira, Mirissa`}
      description={villa.short}
      kicker={villa.tag}
      lines={[villa.name]}
      hero={villa.image}
    />
  )
}
