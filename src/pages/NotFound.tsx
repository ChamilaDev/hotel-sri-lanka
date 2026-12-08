import { Link } from 'react-router-dom'
import { Placeholder } from './Placeholder'

export default function NotFound() {
  return (
    <Placeholder
      title="Page not found — Talmira"
      description="This page doesn't exist. Head back home or browse our villas."
      kicker="404"
      heading={<>Lost in <em>the grove</em></>}
    >
      <div className="mt-10 flex flex-wrap gap-6 font-bold">
        <Link to="/" className="link-line text-saffron-d">Back to home</Link>
        <Link to="/villas" className="link-line text-saffron-d">See the villas</Link>
      </div>
    </Placeholder>
  )
}
