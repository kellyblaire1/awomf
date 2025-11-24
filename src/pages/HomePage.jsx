import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Hero from '../components/Hero'
import MissionHighlights from '../components/MissionHighlights'
import MissionStrip from '../components/MissionStrip'
import FocusSection from '../components/FocusSection'
import ImpactMetrics from '../components/ImpactMetrics'
import AboutSection from '../components/AboutSection'
import LeadershipSection from '../components/LeadershipSection'
import CollegeSection from '../components/CollegeSection'
import EventsSection from '../components/EventsSection'
import HomeDonationSection from '../components/HomeDonationSection'
import TestimonyCarousel from '../components/TestimonyCarousel'
import ContactSection from '../components/ContactSection'

const HomePage = () => {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (location.state?.scrollTo) {
      const target = location.state.scrollTo
      requestAnimationFrame(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location, navigate])

  return (
    <>
      <Hero />
      <MissionHighlights />
      <MissionStrip />
      <FocusSection />
      <ImpactMetrics />
      <AboutSection />
      <LeadershipSection />
      <CollegeSection />
      <EventsSection />
      <HomeDonationSection />
      <TestimonyCarousel />
      <ContactSection />
    </>
  )
}

export default HomePage
