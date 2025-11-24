import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Youtube, Linkedin, Mail, ArrowRight } from 'lucide-react'

const Footer = ({ sections, pages }) => {
  const location = useLocation()
  const navigate = useNavigate()

  const handleSection = (id) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } })
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/awomf', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com/awomf', label: 'Twitter' },
    { icon: Instagram, href: 'https://instagram.com/awomf', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com/awomf', label: 'YouTube' },
    { icon: Linkedin, href: 'https://linkedin.com/company/awomf', label: 'LinkedIn' },
  ]

  return (
    <footer className="bg-slate-900 px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-4 md:grid-cols-2">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <img src="/assets/logo.svg" alt="AWOMF" className="h-12 w-12 rounded-full border border-slate-600 shadow-sm" />
              <div>
                <p className="text-xs uppercase tracking-widest text-purple-400 font-medium">AWOMF</p>
                <p className="text-xl font-semibold text-white">Ability World Outreach</p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-300">
              Building men with God's kingdom values, character and passion to reproduce leaders for global transformation.
            </p>
            {/* Social Links */}
            <div className="mt-6">
              <p className="text-xs uppercase tracking-widest text-slate-300 font-medium mb-4">Follow Us</p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-700 shadow-sm border border-slate-600 !text-white hover:text-purple-400 hover:border-purple-400 hover:shadow-md transition-all duration-200"
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Sections */}
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-300 font-medium">Navigate</p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              {sections.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleSection(link.id)}
                  className="text-left !text-white hover:text-purple-400 transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-300 font-medium">Resources</p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              {pages.map((page) => (
                <Link key={page.path} to={page.path} className="!text-white hover:text-purple-400 transition-colors duration-200">
                  {page.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-300 font-medium">Stay Connected</p>
            <p className="mt-2 text-sm text-slate-300">Subscribe to our newsletter for updates and inspiration.</p>
            <form className="mt-6">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 pl-10 text-sm placeholder-slate-400 text-white focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center rounded-lg bg-purple-600 px-4 py-3 text-white hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors duration-200"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-slate-700 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-xs text-slate-300">
              © {new Date().getFullYear()} Ability World Outreach Ministerial Fellowship. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-slate-300">
              <Link to="/privacy" className="!text-white hover:text-purple-400 transition-colors duration-200">Privacy Policy</Link>
              <Link to="/terms" className="!text-white hover:text-purple-400 transition-colors duration-200">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
