'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Products',
      links: [
        'Surveillance Drones',
        'Tactical Systems',
        'Autonomous Swarms',
        'Training Solutions'
      ]
    },
    {
      title: 'Services',
      links: [
        'Custom Solutions',
        'Technical Support',
        'Operator Training',
        'Maintenance'
      ]
    },
    {
      title: 'Company',
      links: [
        'About Us',
        'Leadership',
        'Careers',
        'Contact'
      ]
    }
  ]

  return (
    <footer className="bg-charcoal-light border-t border-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 military-pattern opacity-5"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-orange rounded-lg flex items-center justify-center military-border">
                  <span className="text-charcoal font-bold text-lg font-poppins">VG</span>
                </div>
                <span className="text-2xl font-bold text-white font-poppins">
                  Vyom<span className="text-orange">Garud</span>
                </span>
              </div>

              <p className="text-gray-400 mb-6 max-w-md leading-relaxed font-montserrat">
                Advanced military-grade UAV systems for defense, surveillance, and tactical operations.
                Precision engineering meets cutting-edge autonomy.
              </p>

              <div className="flex space-x-4">
                {['🔒', '🛡️', '⚡'].map((icon) => (
                  <motion.div
                    key={icon}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-12 h-12 bg-charcoal border border-gray-700 rounded-lg flex items-center justify-center text-xl hover:border-orange transition-colors duration-300"
                  >
                    {icon}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Footer Links */}
            {footerSections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-semibold text-white mb-4 font-poppins">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        whileHover={{ x: 5, color: '#f59e0b' }}
                        className="text-gray-400 hover:text-orange transition-all duration-300 font-montserrat block"
                      >
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">

            <div className="text-gray-400 text-sm font-montserrat">
              © {currentYear} VyomGarud Defense Systems. All rights reserved.
            </div>

            <div className="flex space-x-6">
              {['Privacy Policy', 'Terms of Service', 'Security', 'Compliance'].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  whileHover={{ color: '#f59e0b' }}
                  className="text-gray-400 hover:text-orange transition-colors duration-300 text-sm font-montserrat"
                >
                  {item}
                </motion.a>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 px-4 py-2 bg-charcoal border border-gray-700 rounded-lg"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-400 text-sm font-montserrat">Secure Site</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
