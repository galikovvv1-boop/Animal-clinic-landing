import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navigation from './components/Navigation'
import HeroSection from './sections/HeroSection'
import PinnedServicesSection from './sections/PinnedServicesSection'
import StatsBandSection from './sections/StatsBandSection'
import TeamSection from './sections/TeamSection'
import ServicesGridSection from './sections/ServicesGridSection'
import TestimonialsSection from './sections/TestimonialsSection'
import EmergencyStripSection from './sections/EmergencyStripSection'
import ContactMapSection from './sections/ContactMapSection'
import Footer from './sections/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    // Refresh ScrollTrigger after all sections mount
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div>
      <Navigation />
      <HeroSection />
      <PinnedServicesSection />
      <StatsBandSection />
      <TeamSection />
      <ServicesGridSection />
      <TestimonialsSection />
      <EmergencyStripSection />
      <ContactMapSection />
      <Footer />
    </div>
  )
}
