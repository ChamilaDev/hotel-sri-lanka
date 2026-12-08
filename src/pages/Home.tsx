import { brand, heroImage } from '@/content/site'
import { Placeholder } from './Placeholder'

export default function Home() {
  return (
    <Placeholder
      title="Talmira — Boutique villas in Mirissa, Sri Lanka"
      description={brand.story}
      kicker={brand.location}
      lines={['Where the ocean', <em key="em">slows down</em>]}
      hero={heroImage}
    />
  )
}
