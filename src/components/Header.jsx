import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const Header = ({ sections, pages, activeSection }) => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSectionNavigate = (id) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } })
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`mx-auto flex max-w-7xl items-center gap-4 rounded-full border px-4 py-3 shadow-lg sm:px-6 lg:px-8 transition-all duration-300 ${
        scrolled
          ? 'border-purple-100/30 bg-white/80 shadow-purple-100/40 backdrop-blur-xl'
          : 'border-transparent bg-transparent shadow-none backdrop-blur-none'
      }`}>
        <Link to="/" className="flex items-center gap-3">
          <img src="/assets/logo.svg" alt="AWOMF" className={`h-11 w-11 rounded-full border ${scrolled ? 'border-purple-300' : 'border-white/30'}`} />
          <div>
            <p className={`text-base uppercase tracking-[0.3em] font-bold ${scrolled ? 'text-purple-600' : 'text-white'}`}>AWOMF</p>
            <p className={`text-sm ${scrolled ? 'text-slate-600' : 'text-white'}`}>Ability World Outreach</p>
          </div>
        </Link>

        <div className="ml-auto flex items-center gap-4">
          <nav className="hidden items-center justify-end gap-2 lg:flex" role="navigation" aria-label="Main navigation">
            {sections.map((link) => {
              const Icon = link.icon
              const isActive = location.pathname === '/' && activeSection === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleSectionNavigate(link.id)}
                  className={`group flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 hover:scale-105 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-600/30 border border-purple-500'
                      : scrolled ? 'text-slate-600 hover:bg-purple-50 hover:text-purple-700' : 'text-white hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {/* <Icon className="h-4 w-4" /> */}
                  {link.label}
                </button>
              )
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {pages.map((page) => (
              <Link
                key={page.path}
                to={page.path}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 hover:scale-105 ${
                  page.label === 'Donate Now'
                    ? 'bg-purple-600 !text-white shadow-lg shadow-purple-600/20 hover:bg-purple-700'
                    : location.pathname === page.path
                    ? 'border-purple-600 bg-purple-600 text-white shadow-lg shadow-purple-600/20'
                    : scrolled ? 'border-slate-200 text-slate-700 hover:border-purple-300 hover:bg-purple-50 hover:text-purple-700' : 'border-white/20 text-white hover:border-white/40 hover:bg-white/10 hover:text-white'
                }`}
              >
                {page.label}
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={`inline-flex items-center rounded-full p-2 transition-all duration-200 lg:hidden ${scrolled ? 'border border-slate-200 text-slate-700 hover:bg-slate-50' : 'border border-white/20 text-white hover:bg-white/10'}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className={`lg:hidden absolute left-0 right-0 top-full transform transition-transform duration-300 ease-in-out ${open ? 'translate-y-0' : '-translate-y-full'}`} style={{ visibility: open ? 'visible' : 'hidden' }}>
        <div className="border-b border-slate-100 bg-white/95 px-4 pb-4 shadow-xl shadow-purple-100/50 backdrop-blur-lg">
          <nav className="flex flex-col gap-3 pt-4" role="navigation" aria-label="Mobile navigation">
            {sections.map((link) => {
              const Icon = link.icon
              const isActive = location.pathname === '/' && activeSection === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleSectionNavigate(link.id)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 hover:bg-purple-50 ${
                    isActive ? 'bg-purple-600 text-white' : 'bg-slate-50 text-slate-700 hover:text-purple-700'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {/* <Icon className="h-4 w-4" /> */}
                    {link.label}
                  </span>
                </button>
              )
            })}
            {pages.map((page) => (
              <Link
                key={page.path}
                to={page.path}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 hover:bg-purple-50 ${
                  page.label === 'Donate Now'
                    ? 'bg-purple-600 !text-white border-purple-600'
                    : location.pathname === page.path ? 'border-purple-600 text-purple-600' : 'border-slate-100 text-slate-700 hover:border-purple-300 hover:text-purple-700'
                }`}
              >
                {page.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
