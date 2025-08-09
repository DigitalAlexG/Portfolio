import { useState, useEffect } from 'react'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000) // 缩短到1秒
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-blue-400">Alex.Dev</div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-slate-300 hover:text-blue-400 transition-colors">Home</a>
              <a href="#about" className="text-slate-300 hover:text-blue-400 transition-colors">About</a>
              <a href="#portfolio" className="text-slate-300 hover:text-blue-400 transition-colors">Portfolio</a>
              <a href="#contact" className="text-slate-300 hover:text-blue-400 transition-colors">Contact</a>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors">
              Let's Talk
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-400 text-lg mb-4">Hello, I'm</p>
            <h1 className="text-6xl lg:text-8xl font-bold mb-4">Alex</h1>
            <h2 className="text-2xl lg:text-4xl text-slate-300 mb-6">Full-Stack Developer</h2>
            <p className="text-xl text-slate-400 leading-relaxed mb-8 max-w-2xl">
              I create exceptional digital experiences with modern technologies.
              Specializing in Java, Spring Boot, Angular, Python, and cutting-edge web solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg transition-colors">
                View My Work
              </button>
              <button className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-4 rounded-lg transition-colors">
                Download Resume
              </button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-80 h-80 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-6xl font-bold">
              A
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">About Me</h2>
            <p className="text-xl text-slate-400">Passionate software engineer with expertise in full-stack development</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                I'm a dedicated full-stack developer from Kelowna, BC, Canada, with a passion for 
                creating innovative digital solutions.
              </p>
              <div className="grid grid-cols-3 gap-8 py-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">50+</div>
                  <div className="text-slate-400">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">5+</div>
                  <div className="text-slate-400">Years</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">100%</div>
                  <div className="text-slate-400">Satisfaction</div>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6">Technical Skills</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-blue-400 font-semibold mb-3">Frontend</h4>
                    <div className="flex flex-wrap gap-2">
                      {['React', 'Angular', 'Vue.js', 'TypeScript'].map(skill => (
                        <span key={skill} className="bg-slate-700 px-3 py-1 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-blue-400 font-semibold mb-3">Backend</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Java', 'Spring Boot', 'Python', 'Node.js'].map(skill => (
                        <span key={skill} className="bg-slate-700 px-3 py-1 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Let's Connect</h2>
            <p className="text-xl text-slate-400">Ready to bring your project to life?</p>
          </div>
          <div className="max-w-2xl mx-auto">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-400 transition-colors"
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-400 transition-colors"
                />
              </div>
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-400 transition-colors"
              />
              <textarea 
                placeholder="Your Message" 
                rows={5}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-400 transition-colors resize-none"
              />
              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-lg transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800/50 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-2xl font-bold text-blue-400 mb-2">Alex.Dev</div>
          <p className="text-slate-400 mb-4">Full-Stack Software Engineer</p>
          <p className="text-slate-500">© 2025 Made with ❤️ by Alex G.</p>
        </div>
      </footer>
    </div>
  )
}

export default App