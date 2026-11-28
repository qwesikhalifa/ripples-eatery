import { Link } from 'react-router-dom'
import SocialLinks from './SocialLinks'
import { brand, logo, navLinks } from '../data/siteData'

export default function Footer() {
  return (
    <footer className="bg-ink-soft px-6 py-10 text-butter-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          {logo && (
            <img src={logo} alt="Ripples logo" className="h-12 w-12 rounded-full bg-white object-cover" />
          )}
          <div>
            <p className="text-2xl font-extrabold">
              {brand.name}
              <span className="text-ripple-500">.</span> Eatery
            </p>
            <p className="text-sm text-butter-100/60">{brand.tagline}</p>
          </div>
        </div>

        <ul className="flex flex-wrap justify-center gap-6 text-sm">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-ripple-500">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-3">
          <SocialLinks />
          <p className="text-sm text-butter-100/60">
            © {new Date().getFullYear()} Ripples Eatery
          </p>
        </div>
      </div>
    </footer>
  )
}