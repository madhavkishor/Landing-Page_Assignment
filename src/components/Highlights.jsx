'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const highlights = [
  {
    title: "Military-Grade Durability",
    description:
      "Engineered to withstand extreme environmental conditions, electromagnetic interference, and rigorous operational demands while maintaining peak performance.",
    icon: "🛡️",
  },
  {
    title: "Advanced AI Autonomy",
    description:
      "Intelligent systems capable of autonomous navigation, obstacle avoidance, and adaptive mission execution with real-time decision-making capabilities.",
    icon: "🧠",
  },
  {
    title: "Secure Encrypted Communications",
    description:
      "Military-grade encrypted data links with anti-jamming and anti-spoofing technologies ensuring secure command and control in contested environments.",
    icon: "🔒",
  },
]

export default function Highlights() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <section id="features" className="py-20 bg-charcoal-light relative overflow-hidden">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white font-poppins"
            >
              Key <span className="text-orange">Features</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-2xl mx-auto font-montserrat"
            >
              Built for reliability, security, and performance in the most demanding operational scenarios
            </motion.p>
          </div>

          {/* Highlight Items */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.3 }}
                className="group relative"
              >
                <div className="bg-gradient-to-br from-charcoal to-charcoal-light rounded-2xl p-8 military-border h-full transform transition-all duration-500 hover:-translate-y-3">

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="text-5xl mb-6 w-20 h-20 bg-charcoal-light rounded-2xl flex items-center justify-center military-border orange-glow"
                  >
                    {highlight.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-4 text-white font-poppins group-hover:text-orange transition-colors duration-300">
                    {highlight.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed font-montserrat">
                    {highlight.description}
                  </p>

                  {/* Underline animation */}
                  <motion.div
                    className="w-0 h-0.5 bg-orange mt-4 group-hover:w-full transition-all duration-500"
                  ></motion.div>

                  {/* Pulse border */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-orange opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                </div>

                {/* Connector line */}
                {index < highlights.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-700 transform -translate-y-1/2">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{ duration: 0.8, delay: 1 + index * 0.2 }}
                      className="h-full bg-orange origin-left"
                    ></motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Feature Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-16 flex flex-wrap justify-center gap-4"
          >
            {[
              "All-Weather Operation",
              "Night Vision Capable",
              "GPS-Denied Navigation",
              "Rapid Deployment",
              "Modular Payloads",
              "Real-time Analytics",
            ].map((badge, index) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-charcoal border border-gray-700 rounded-full text-gray-300 text-sm font-medium hover:border-orange hover:text-orange transition-all duration-300"
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
