import { motion } from 'framer-motion'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="container-custom section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <motion.p 
                className="text-blue-400 font-medium text-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Hello, I'm
              </motion.p>
              
              <motion.h1 
                className="text-6xl lg:text-8xl font-bold text-white leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Alex
              </motion.h1>
              
              <div className="text-2xl lg:text-4xl font-medium text-slate-300 h-16">
                <span>Full-Stack Developer</span>
              </div>
            </motion.div>

            <motion.p 
              className="text-xl text-slate-400 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              I create exceptional digital experiences with modern technologies.
              Specializing in Java, Spring Boot, Angular, Python, and cutting-edge web solutions.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <button className="btn-primary text-lg px-8 py-4">
                View My Work
              </button>
              
              <button className="btn-secondary text-lg px-8 py-4">
                Download Resume
              </button>
            </motion.div>
          </div>

          {/* Profile Image/Animation */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <div className="relative w-full max-w-lg mx-auto">
              <motion.div 
                className="glass rounded-2xl p-8 backdrop-blur-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-64 h-64 mx-auto bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-6xl font-bold text-white relative overflow-hidden">
                  <span className="relative z-10">A</span>
                </div>
                
                <div className="text-center mt-6 space-y-2">
                  <h3 className="text-2xl font-bold text-white">Alex G.</h3>
                  <p className="text-blue-400">Full-Stack Developer</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <motion.button
            onClick={scrollToAbout}
            className="flex flex-col items-center space-y-2 text-slate-400 hover:text-blue-400 transition-colors"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-sm">Scroll down</span>
            <ChevronDownIcon className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero