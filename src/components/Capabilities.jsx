'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const capabilities = [
  {
    title: "Surveillance & Recon",
    description:
      "Long-endurance reconnaissance drones capable of real-time intelligence gathering over large operational areas.",
    image: "/images/surveillance-drone.png",
  },
  {
    title: "Tactical Deployment",
    description:
      "High-speed tactical drones designed for mission-critical operations in contested battlefield environments.",
    image: "/images/tactical-drone.png",
  },
  {
    title: "Swarm Technology",
    description:
      "Coordinated drone swarms for area domination, perimeter defense, and rapid adaptive mission execution.",
    image: "/images/swarm-drones.png",
  },
  {
    title: "Training & Simulation",
    description:
      "Immersive drone operation simulators with real-time mission testing and AI-based performance evaluation.",
    image: "/images/training-sim.png",
  },
]

export default function Capabilities() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="capabilities" className="py-20 bg-charcoal relative overflow-hidden">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-poppins">
            Our <span className="text-orange">Capabilities</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mt-4 font-montserrat">
            Engineered for mission flexibility, intelligence superiority, and autonomous precision.
          </p>
        </motion.div>

        {/* Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group bg-charcoal-light rounded-2xl overflow-hidden shadow-lg military-border hover:shadow-orange transition-all"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={cap.image}
                  alt={cap.title}
                  className="h-full w-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-orange transition-colors font-poppins">
                  {cap.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed font-montserrat">
                  {cap.description}
                </p>
              </div>

              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 border-2 border-orange transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
