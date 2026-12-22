import React from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import Skills from './components/Skills'
import Work from './components/Work'
import SmallDetails from './components/SmallDetails'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
    <main className='bg-black'>
      <Header />
      <HeroSection />
      <Skills />
      <Work />
      <SmallDetails />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
    </>
  )
}

export default App