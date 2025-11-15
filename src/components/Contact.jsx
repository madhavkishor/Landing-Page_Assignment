'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    console.log('Form submitted:', formData)

    setIsSubmitting(false)
    setFormData({ name: '', email: '', organization: '', message: '' })

    alert('Message sent successfully! We will contact you shortly.')
  }

  return (
    <section id="contact" className="py-20 gradient-bg relative overflow-hidden">
      <div className="absolute inset-0 hexagon-pattern"></div>

      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Heading */}
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white font-poppins"
            >
              Get in <span className="text-orange">Touch</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-300 max-w-2xl mx-auto font-montserrat"
            >
              Contact our defense solutions team to discuss your operational requirements.
            </motion.p>
          </div>

          {/* Two Columns */}
          <div className="grid lg:grid-cols-2 gap-12">

            {/* LEFT — CONTACT INFO */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-8"
            >
              <h3 className="text-2xl font-bold text-white font-poppins">Defense Solutions Office</h3>

              <div className="space-y-4">
                {[
                  { label: "Defense Sales", value: "+1 (555) 123-7890", icon: "📞" },
                  { label: "Technical Support", value: "support@vyomgarud.com", icon: "🔧" },
                  { label: "General Inquiries", value: "info@vyomgarud.com", icon: "📧" },
                  { label: "Emergency Response", value: "24/7 Hotline Available", icon: "🚨" }
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                    className="flex items-center space-x-4 p-4 bg-charcoal-light/50 rounded-lg border border-gray-700 hover:border-orange transition-colors duration-300 group"
                  >
                    <div className="text-2xl group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">{item.label}</div>
                      <div className="text-white font-semibold">{item.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="p-6 bg-charcoal-light border border-orange/30 rounded-lg"
              >
                <div className="flex items-start space-x-3">
                  <div className="text-orange text-xl">🔐</div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Secure Communications</h4>
                    <p className="text-gray-300 text-sm">
                      All communications are encrypted and protected under strict confidentiality protocols.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT — FORM */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-charcoal-light border border-gray-700 rounded-lg focus:border-orange text-white"
                      placeholder="Your Name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-charcoal-light border border-gray-700 rounded-lg focus:border-orange text-white"
                      placeholder="email@domain.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Organization</label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-charcoal-light border border-gray-700 rounded-lg focus:border-orange text-white"
                    placeholder="Your Organization"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 bg-charcoal-light border border-gray-700 rounded-lg focus:border-orange text-white resize-vertical"
                    placeholder="Describe your requirements..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className="w-full bg-orange text-charcoal py-4 rounded-lg font-semibold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-charcoal border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </div>
                  ) : (
                    'Send Secure Message'
                  )}
                </motion.button>

                <p className="text-center text-gray-400 text-sm">
                  All information is handled confidentially
                </p>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
