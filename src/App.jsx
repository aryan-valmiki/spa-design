import { useState } from 'react'
import './App.css'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Packages from './components/Packages'
import VideoSection from './components/VideoSection'
import SourcePackage from './components/SourcePackage'
import Testimonials from './components/Testimonials'
import Team from "./components/Team"
import Footer from './components/Footer'

function App() {

  return (
    <>
      <div className="min-h-screen bg-[#fff6f6]">
      <Navbar />
      <Hero />
      <Packages />
      <VideoSection />
      <SourcePackage />
      <Testimonials />
      <Team />
      <Footer />
    </div>
      
    </>
  )
}

export default App
