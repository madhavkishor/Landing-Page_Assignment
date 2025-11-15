'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-20 bg-charcoal-light relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 military-pattern opacity-10"></div>

      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white font-poppins"
            >
              Our <span className="text-orange">Mission</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-24 h-1 bg-orange mx-auto mb-8 orange-glow"
            ></motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Text Block */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-6"
            >
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed font-montserrat">
                At <span className="text-orange font-semibold">VyomGarud</span>, we are at the forefront of 
                unmanned aerial systems technology, delivering military-grade solutions that redefine 
                operational capabilities in defense and surveillance.
              </p>

              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed font-montserrat">
                Our mission is to provide armed forces and defense organizations with reliable, 
                precise, and autonomous drone systems that enhance situational awareness, 
                improve response times, and ensure mission success in the most challenging environments.
              </p>

              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed font-montserrat">
                Through relentless innovation, rigorous testing, and adherence to the highest 
                security standards, we empower defense personnel with cutting-edge technology 
                that makes a tangible difference on the front lines.
              </p>
            </motion.div>

            {/* Right Features Block */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-charcoal to-charcoal-light rounded-2xl p-8 military-border h-full">
                <div className="space-y-4">
                  {[
                    "ISO 9001:2015 Certified Quality Management",
                    "Military Standard MIL-STD-810G Compliance",
                    "End-to-End Encrypted Communications",
                    "24/7 Technical Support & Training"
                  ].map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                      transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                      className="flex items-center space-x-4 p-4 bg-charcoal/50 rounded-lg border border-gray-800 hover:border-orange transition-colors duration-300"
                    >
                      <div className="w-8 h-8 bg-orange rounded-full flex items-center justify-center flex-shrink-0 orange-glow">
                        <span className="text-charcoal font-bold text-sm">✓</span>
                      </div>
                      <span className="text-gray-300 font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
