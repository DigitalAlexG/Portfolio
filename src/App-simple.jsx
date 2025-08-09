import { useState, useEffect } from "react"
import { motion } from "framer-motion"

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [showProjects, setShowProjects] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-slate-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* 主页面 */}
      {!showProjects && (
        <div className="container mx-auto px-6 py-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Hi, I'm Alex
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-gray-400 text-center mb-12 max-w-2xl mx-auto"
          >
            Software Engineer & Full-Stack Developer
          </motion.p>
          
          <div className="text-center space-y-4">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              onClick={() => setShowProjects(true)}
              className="block mx-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors cursor-pointer"
            >
              View My Work
            </motion.button>
            
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              onClick={() => alert('CV download feature coming soon!')}
              className="block mx-auto px-8 py-3 border border-purple-500 text-purple-300 hover:bg-purple-500 hover:text-white rounded-lg font-semibold transition-colors cursor-pointer"
            >
              Download CV
            </motion.button>
          </div>
        </div>
      )}
      
      {/* 项目页面 */}
      {showProjects && (
        <div className="container mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button 
              onClick={() => setShowProjects(false)}
              className="mb-8 px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg transition-colors cursor-pointer"
            >
              ← Back to Home
            </button>
            
            <h2 className="text-4xl font-bold text-center mb-12 text-white">My Projects</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold mb-2">TMedLink+</h3>
                <p className="text-gray-400 mb-4">PAP Therapy Management Mobile App</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-blue-600 text-white rounded">Spring Boot</span>
                  <span className="text-xs px-2 py-1 bg-blue-600 text-white rounded">React</span>
                  <span className="text-xs px-2 py-1 bg-blue-600 text-white rounded">MySQL</span>
                </div>
              </div>
              
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold mb-2">TMedPortal</h3>
                <p className="text-gray-400 mb-4">Healthcare Platform for Sleep Care Providers</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-green-600 text-white rounded">Vue.js</span>
                  <span className="text-xs px-2 py-1 bg-green-600 text-white rounded">PHP</span>
                  <span className="text-xs px-2 py-1 bg-green-600 text-white rounded">GitHub</span>
                </div>
              </div>
              
              <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold mb-2">MySleepTutor</h3>
                <p className="text-gray-400 mb-4">Behavioral Sleep Modification Platform</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-purple-600 text-white rounded">Angular</span>
                  <span className="text-xs px-2 py-1 bg-purple-600 text-white rounded">Django</span>
                  <span className="text-xs px-2 py-1 bg-purple-600 text-white rounded">Python</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default App
