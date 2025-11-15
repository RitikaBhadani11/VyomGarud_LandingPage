import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will contact you soon.')
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "Capabilities", href: "#capabilities" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" }
  ]

  const services = [
    "Tactical Surveillance",
    "Autonomous Systems", 
    "Cargo Delivery",
    "Counter-UAV",
    "Training & Support",
    "Custom Solutions"
  ]

  const contactInfo = [
    { icon: "📧", detail: "contact@vyomgarud.com" },
    { icon: "📞", detail: "+91 8881444693" },
    { icon: "🏢", detail: "Defense Tech Park, Bangalore, India" }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  }

  return (
    <footer ref={ref} id="contact" className="bg-gradient-to-br from-primary-dark to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,123,0,0.05),transparent_50%)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-12 mb-16"
        >
          {/* Contact Form */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <motion.h3 
                className="text-3xl font-bold mb-4 gradient-text"
                style={{ fontFamily: 'Montserrat' }}
                whileHover={{ scale: 1.02 }}
              >
                Start Your Project
              </motion.h3>
              <p className="text-gray-400 mb-6">
                Ready to enhance your operations with advanced UAV technology? Get in touch with our experts.
              </p>
            </div>

            <motion.form 
              onSubmit={handleSubmit}
              className="space-y-6"
              whileInView={{ opacity: 1 }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label className="block text-gray-400 mb-2 text-sm font-semibold">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-orange focus:ring-1 focus:ring-primary-orange transition-all duration-300 backdrop-blur-sm"
                    placeholder="Enter your name"
                  />
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.02 }}>
                  <label className="block text-gray-400 mb-2 text-sm font-semibold">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-orange focus:ring-1 focus:ring-primary-orange transition-all duration-300 backdrop-blur-sm"
                    placeholder="Enter your email"
                  />
                </motion.div>
              </div>

              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-gray-400 mb-2 text-sm font-semibold">Company/Organization</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-orange focus:ring-1 focus:ring-primary-orange transition-all duration-300 backdrop-blur-sm"
                  placeholder="Enter company name"
                />
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-gray-400 mb-2 text-sm font-semibold">Project Requirements</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-orange focus:ring-1 focus:ring-primary-orange transition-all duration-300 backdrop-blur-sm resize-none"
                  placeholder="Describe your project requirements..."
                />
              </motion.div>

              <motion.button
                type="submit"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 25px rgba(255, 123, 0, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-primary-orange text-primary-charcoal py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all duration-300 relative overflow-hidden group"
              >
                <span className="relative z-10">Send Message</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              </motion.button>
            </motion.form>
          </motion.div>

          {/* Company Info & Links */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-8">
            {/* Company Info */}
            <div className="space-y-6">
              <motion.div 
                className="flex items-center gap-3 mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl">🦅</div>
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Montserrat' }}>
                  VYOM<span className="text-primary-orange">GARUD</span>
                </h3>
              </motion.div>
              
              <p className="text-gray-400 leading-relaxed">
                Leading provider of advanced autonomous UAV systems for defense, security, and critical infrastructure protection.
              </p>

              <div className="space-y-3">
                {contactInfo.map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.detail}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Links & Services */}
            <div className="grid gap-8">
              <div>
                <h4 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: 'Montserrat' }}>Quick Links</h4>
                <ul className="space-y-2">
                  {quickLinks.map((link, index) => (
                    <motion.li key={index} whileHover={{ x: 5 }}>
                      <a href={link.href} className="text-gray-400 hover:text-primary-orange transition-colors duration-300">
                        {link.name}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: 'Montserrat' }}>Services</h4>
                <ul className="space-y-2">
                  {services.map((service, index) => (
                    <motion.li 
                      key={index} 
                      className="text-gray-400 hover:text-white transition-colors duration-300"
                      whileHover={{ x: 5 }}
                    >
                      {service}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="pt-8 border-t border-gray-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-500 text-sm">
              © 2024 VyomGarud UAV Systems. All rights reserved.
            </div>
            
            <div className="flex gap-6">
              {['🔒', '🛡️', '⚡'].map((icon, index) => (
                <motion.div
                  key={index}
                  className="text-gray-500 hover:text-primary-orange transition-colors duration-300 cursor-pointer"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {icon}
                </motion.div>
              ))}
            </div>

            <div className="text-gray-500 text-sm">
              Built with 🚀 for the future of aviation
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-10 right-10 w-4 h-4 bg-primary-orange rounded-full"
      />
      <motion.div
        animate={{
          y: [0, -15, 0],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute bottom-20 left-20 w-3 h-3 bg-primary-orange rounded-full"
      />
    </footer>
  )
}