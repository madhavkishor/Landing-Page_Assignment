'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'

export default function Hero() {
  const constraintsRef = useRef(null)

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden gradient-bg hexagon-pattern"
      ref={constraintsRef}
    >
      {/* Background animations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-orange rounded-full"
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute top-3/4 right-1/3 w-1 h-1 bg-orange rounded-full"
          animate={{ y: [0, 30, 0], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >

          {/* Heading */}
          <motion.h1 
            className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 font-poppins tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-white">VYOM</span>
            <span className="text-orange text-glow">GARUD</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl sm:text-2xl lg:text-3xl text-gray-300 mb-6 font-light tracking-wide"
          >
            Military-Grade UAV Systems
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg sm:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed font-montserrat"
          >
            Advanced autonomous drone technology with precision engineering, 
            secure communications, and unmatched reliability for critical defense operations.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(245, 158, 11, 0.6)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-orange text-charcoal px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 orange-glow military-border min-w-[200px]"
            >
              Explore Capabilities
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(245, 158, 11, 0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="border border-orange text-orange px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-orange/10 military-border min-w-[200px]"
            >
              Contact Defense Sales
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Drone Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 lg:mt-24 relative"
        >
          <motion.div
            className="w-64 h-48 mx-auto bg-gradient-to-br from-charcoal-light to-charcoal rounded-xl military-border flex items-center justify-center relative overflow-hidden"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Body */}
            <div className="w-24 h-8 bg-gray-700 rounded-full military-border"></div>

            {/* Arms */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-4 flex justify-between">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-8 bg-orange rounded-full"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
                />
              ))}
            </div>

            <div className="absolute bottom-4 text-gray-500 text-sm">
              Advanced UAV Platform
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-orange rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-orange rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
