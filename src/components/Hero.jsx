import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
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
    <section className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-primary-charcoal via-primary-dark to-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900/50 via-primary-charcoal to-black"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-6xl mx-auto"
      >
        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 gradient-text tracking-tight"
          style={{ fontFamily: 'Montserrat' }}
        >
          VYOM<span className="text-primary-orange drop-shadow-glow">GARUD</span>
        </motion.h1>
        
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
        >
          Advanced <span className="text-primary-orange font-semibold">Autonomous UAV Systems</span> for Defense & Security
        </motion.p>
        
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 123, 0, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary-orange text-primary-charcoal px-10 py-5 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all duration-300 shadow-2xl relative overflow-hidden group"
          >
            <span className="relative z-10">Request Demo</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#ff7b00", color: "#1a1a1a" }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-primary-orange text-primary-orange px-10 py-5 rounded-xl font-bold text-lg hover:border-orange-600 transition-all duration-300 backdrop-blur-sm"
          >
            View Capabilities
          </motion.button>
        </motion.div>

        {/* Animated Drone */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 relative h-48"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Orbital Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-32 h-32 border-2 border-primary-orange/30 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute w-48 h-48 border border-primary-orange/20 rounded-full"
            />
            
            {/* Central Drone */}
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-16 h-16 bg-gradient-to-br from-primary-orange to-orange-600 rounded-lg flex items-center justify-center shadow-2xl"
            >
              <div className="w-12 h-2 bg-white/80 rounded absolute -top-2"></div>
              <div className="w-12 h-2 bg-white/80 rounded absolute -bottom-2"></div>
              <div className="w-2 h-12 bg-white/80 rounded absolute -left-2"></div>
              <div className="w-2 h-12 bg-white/80 rounded absolute -right-2"></div>
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </motion.div>

            {/* Floating Particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -30, 0],
                  x: [0, Math.sin(i) * 20, 0],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut"
                }}
                className="absolute w-2 h-2 bg-primary-orange rounded-full"
                style={{
                  left: `${Math.cos(i) * 80 + 50}%`,
                  top: `${Math.sin(i) * 80 + 50}%`
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-primary-orange"
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-primary-orange rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-primary-orange rounded-full mt-2"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}