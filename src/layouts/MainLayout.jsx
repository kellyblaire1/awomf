import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { pageLinks, sectionNav } from '../content'

const MainLayout = () => {
  const location = useLocation()
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('')
      return
    }

    const handleScroll = () => {
      const offset = window.scrollY + 180
      let current = 'home'
      sectionNav.forEach((link) => {
        const sectionNode = document.getElementById(link.id)
        if (sectionNode) {
          const { offsetTop, offsetHeight } = sectionNode
          if (offset >= offsetTop && offset < offsetTop + offsetHeight) {
            current = link.id
          }
        }
      })
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  const headerPages = pageLinks.filter((page) => page.showInHeader)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 text-slate-900">
      <Header sections={sectionNav} pages={headerPages} activeSection={activeSection} />
      <div>
        <Outlet />
      </div>
      <Footer sections={sectionNav} pages={pageLinks} />
    </div>
  )
}

export default MainLayout
