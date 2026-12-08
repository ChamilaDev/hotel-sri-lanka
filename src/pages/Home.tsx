import { brand } from '@/content/site'
import { Placeholder } from './Placeholder'

export default function Home() {
  return (
    <Placeholder
      title="Talmira — Boutique villas in Mirissa, Sri Lanka"
      description={brand.story}
      kicker={brand.location}
      heading={<>Where the ocean <em>slows down</em></>}
    />
  )
}
