import { motion } from 'framer-motion'
import { HeartIcon } from '@heroicons/react/24/solid'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { name: 'LinkedIn', url: '#', icon: 'LI' },
    { name: 'GitHub', url: '#', icon: 'GH' },
    { name: 'Twitter', url: '#', icon: 'TW' },
    { name: 'Email', url: 'mailto:DigitalAlexG@gmail.com', icon: '@' }
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-slate-900/80 backdrop-blur-md border-t border-slate-800">
      <div className="container-custom section-padding py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <motion.div 
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h3 
              className="text-2xl font-bold gradient-text cursor-pointer"
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
            >
              Alex.Dev
            </motion.h3>
            <p className="text-slate-400 mt-2">Full-Stack Software Engineer</p>
            <p className="text-slate-500 text-sm mt-1">Kelowna, BC Canada</p>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="flex justify-center space-x-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-blue-500/20 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
                title={social.name}
              >
                <span className="text-sm font-mono font-bold">{social.icon}</span>
              </motion.a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div 
            className="text-center md:text-right"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center md:justify-end space-x-1 text-slate-400">
              <span>© {currentYear} Made with</span>
              <HeartIcon className="w-4 h-4 text-red-500" />
              <span>by Alex G.</span>
            </div>
            <p className="text-slate-500 text-sm mt-1">
              Built with React + Vite + Tailwind CSS
            </p>
          </motion.div>
        </div>

        {/* Scroll to top button */}
        <motion.div 
          className="flex justify-center mt-8 pt-8 border-t border-slate-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.button
            onClick={scrollToTop}
            className="glass w-12 h-12 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-blue-500/20 transition-all duration-300"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer