import { useEffect, useState } from 'react'

// 逐步导入组件以找到问题
// import { motion } from 'framer-motion'
// import Navigation from './components/Navigation'
// import Hero from './components/Hero'
// import About from './components/About'
// import Portfolio from './components/Portfolio'
// import Contact from './components/Contact'
// import Footer from './components/Footer'
// import ParticleBackground from './components/ParticleBackground'
// import ScrollProgress from './components/ScrollProgress'
// import CustomCursor from './components/CustomCursor'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <h2 className="text-2xl font-bold text-blue-400">
            Loading...
          </h2>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-slate-900 text-white">
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4 text-blue-400">Alex</h1>
          <p className="text-xl text-slate-300">Full-Stack Software Engineer</p>
          <div className="mt-8">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors">
              Loading completed! 🎉
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App