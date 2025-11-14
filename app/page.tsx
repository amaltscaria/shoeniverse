'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import ScrollAnimation from '../components/ScrollAnimation'

type Platform = 'ios' | 'android' | 'web'

const platformData = {
  ios: {
    title: 'iOS Presentation',
    description: 'Native iOS app design for Shoeniverse, focusing on seamless user experience and Apple human interface guidelines.',
    images: [
      { url: 'https://res.cloudinary.com/deveb1jqw/image/upload/v1732887228/shoeniverse/shoe1_m382t5.png', width: 1400, height: 5660, alt: 'Shoeniverse iOS - Part 1' },
      { url: 'https://res.cloudinary.com/deveb1jqw/image/upload/v1732887229/shoeniverse/shoe2_eghzwk.png', width: 1400, height: 4799, alt: 'Shoeniverse iOS - Part 2' },
      { url: 'https://res.cloudinary.com/deveb1jqw/image/upload/v1732888532/shoeniverse/shoe3_wjhkb8.png', width: 1400, height: 5109, alt: 'Shoeniverse iOS - Part 3' }
    ]
  },
  android: {
    title: 'Android Presentation',
    description: 'Material Design implementation for Shoeniverse Android app, emphasizing intuitive navigation and user engagement.',
    images: [
      { url: 'https://res.cloudinary.com/deveb1jqw/image/upload/v1732907735/Android%20Presentation/Android_Presentation_1_eagiwv.png', width: 1400, height: 9519, alt: 'Shoeniverse Android - Part 1' },
      { url: 'https://res.cloudinary.com/deveb1jqw/image/upload/v1732907735/Android%20Presentation/Android_Presentation_2_ehp87x.png', width: 1400, height: 5986, alt: 'Shoeniverse Android - Part 2' }
    ]
  },
  web: {
    title: 'Website Presentation',
    description: 'Responsive web design for Shoeniverse platform, optimizing the shopping experience across all screen sizes.',
    images: [
      { url: 'https://res.cloudinary.com/deveb1jqw/image/upload/v1732910555/Website%20Presentation/Website_presentation_shoeniverse_1_g9l0pg.png', width: 1400, height: 2035, alt: 'Shoeniverse Web - Part 1' },
      { url: 'https://res.cloudinary.com/deveb1jqw/image/upload/v1732910558/Website%20Presentation/Website_presentation_shoeniverse_2_jr8anl.png', width: 1400, height: 5016, alt: 'Shoeniverse Web - Part 2' }
    ]
  }
}

export default function Shoeniverse() {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('ios')
  const [showBackToTop, setShowBackToTop] = useState(false)

  const { scrollY } = useScroll()
  const orb1Y = useTransform(scrollY, [0, 1000], [0, 200])
  const orb2Y = useTransform(scrollY, [0, 1000], [0, -150])

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentData = platformData[selectedPlatform]

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div style={{ y: orb1Y }} className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-full blur-3xl" />
        <motion.div style={{ y: orb2Y }} className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-orange-400/10 to-yellow-500/10 rounded-full blur-3xl" />
      </div>

      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <a href="https://aruntscaria.com" className="flex items-center space-x-3 group">
              <div className="bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-yellow-500/10 hover:from-orange-500/20 hover:via-amber-500/20 hover:to-yellow-500/20 backdrop-blur-sm border border-white/30 rounded-full p-2 transition-all duration-300 hover:scale-110 hover:shadow-lg">
                <svg className="w-5 h-5 text-gray-300 group-hover:text-orange-500 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </div>
              <span className="hidden md:inline text-sm text-gray-300 group-hover:text-orange-400 transition-colors duration-300 font-medium">Back to Home</span>
            </a>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <div className="text-xl font-bold text-white">Shoeniverse</div>
            </div>

            <div className="w-24 hidden md:block"></div>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-16 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollAnimation>
            <div className="text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                Shoeniverse
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-4">Customize shoes from top brands</p>
              <p className="text-lg text-gray-400 max-w-3xl mx-auto">Exclusive handcrafted designs for a personalized experience</p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={0.2}>
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              {['E-commerce', 'Mobile Design', 'Web Design', 'Responsive UI', 'Figma', 'UI/UX Design'].map((tech, index) => (
                <span key={index} className="px-4 py-2 bg-gradient-to-br from-zinc-900 to-zinc-800 border border-white/10 rounded-full text-sm text-gray-300 hover:border-orange-500/50 transition-all duration-300">
                  {tech}
                </span>
              ))}
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={0.3}>
            <div className="mt-12 flex justify-center">
              <div className="inline-flex bg-gradient-to-br from-zinc-900 to-zinc-800 border border-white/10 rounded-full p-1">
                <button onClick={() => setSelectedPlatform('ios')} className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${selectedPlatform === 'ios' ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg' : 'text-gray-400 hover:text-gray-300'}`}>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  iOS
                </button>
                <button onClick={() => setSelectedPlatform('android')} className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${selectedPlatform === 'android' ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg' : 'text-gray-400 hover:text-gray-300'}`}>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.46 11.46 0 0 0-8.94 0L5.65 5.67c-.19-.28-.54-.37-.83-.22-.3.16-.42.54-.26.85l1.84 3.18C4.18 10.73 2.5 12.97 2.5 15.5h19c0-2.53-1.69-4.77-3.9-6.02zM7 13.75c-.41 0-.75-.34-.75-.75s.34-.75.75-.75.75.34.75.75-.34.75-.75.75zm10 0c-.41 0-.75-.34-.75-.75s.34-.75.75-.75.75.34.75.75-.34.75-.75.75z"/></svg>
                  Android
                </button>
                <button onClick={() => setSelectedPlatform('web')} className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${selectedPlatform === 'web' ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg' : 'text-gray-400 hover:text-gray-300'}`}>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
                  Web
                </button>
              </div>
            </div>
          </ScrollAnimation>

          <AnimatePresence mode="wait">
            <motion.div key={selectedPlatform} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="mt-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">{currentData.title}</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">{currentData.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="py-16 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div key={selectedPlatform} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }}>
              {currentData.images.map((image, index) => (
                <ScrollAnimation key={index} delay={index * 0.1}>
                  <div className="mb-12 group">
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-800 p-4 transition-all duration-300 hover:border-orange-500/30 hover:shadow-2xl hover:shadow-orange-500/10">
                      <Image src={image.url} alt={image.alt} width={image.width} height={image.height} className="w-full h-auto rounded-lg" unoptimized />
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <footer className="relative bg-gradient-to-br from-zinc-900 to-black text-white py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
            Let&apos;s Create Something Amazing
          </h3>
          <p className="text-xl mb-8 text-gray-300">Available for UX design opportunities in the UK and remote projects worldwide.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:aruntharappel95@gmail.com" className="px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full font-semibold hover:from-orange-600 hover:to-amber-600 transition-all">Get in Touch</a>
            <a href="https://aruntscaria.com" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border-2 border-orange-500 text-orange-400 rounded-full font-semibold hover:bg-orange-500 hover:text-white transition-all">View Portfolio</a>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="text-gray-500 text-sm">© 2025 Shoeniverse. Crafted with passion for exceptional user experiences.</p>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button onClick={scrollToTop} className="fixed bottom-8 right-8 z-50 p-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full hover:from-orange-600 hover:to-amber-600 transition-all" aria-label="Back to top">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
        </button>
      )}
    </div>
  )
}
