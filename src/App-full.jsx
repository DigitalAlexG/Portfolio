import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// 项目数据
const projectsData = [
  {
    id: 1,
    title: "TMedLink+",
    subtitle: "PAP Therapy Management Mobile App",
    description: "TMedLink+ is a mobile application designed to help patients effectively track and manage their PAP therapy treatment.",
    fullDescription: "Developed key features and RESTful APIs (User Profile Management, Password Reset) using Spring Boot/MySQL backend integrated with React frontend. Implemented comprehensive testing with JUnit and Swagger for API documentation. Utilized GitHub for version control and enhanced productivity through IntelliJ IDEA with GitHub Copilot.",
    technologies: ["Spring Boot", "React", "MySQL", "JUnit", "Swagger", "GitHub"],
    images: ["/project/Tmed_link2.jpg", "/project/Tmed_link.png"],
    category: "Mobile App",
    featured: true
  },
  {
    id: 2,
    title: "TMedPortal",
    subtitle: "Healthcare Platform for Sleep Care Providers",
    description: "TMedPortal is a web-based platform that streamlines PAP therapy management for sleep care providers and physicians.",
    fullDescription: "Enhanced platform functionality through quality assurance, bug resolution, and feature improvements in Vue.js frontend and PHP backend environments. Executed systematic issue tracking and version control via GitHub while leveraging AI tools (GitHub Copilot and GPT-4o) to accelerate troubleshooting.",
    technologies: ["Vue.js", "PHP", "GitHub", "AI Tools", "QA Testing"],
    images: ["/project/tmed_portal2.png", "/project/tmed_portal.png"],
    category: "Web Platform",
    featured: true
  },
  {
    id: 3,
    title: "MySleepTutor",
    subtitle: "Behavioral Sleep Modification Platform",
    description: "MySleepTutor is a behavioral modification platform that helps users eliminate sleep issues through a streamlined 5-week text and video course.",
    fullDescription: "Led the complete revamp of this platform, developing a full-stack solution with Angular/TypeScript frontend and Django/Python backend with MySQL database. Managed the entire project lifecycle from design through testing. Successfully relaunched in February 2025 with positive feedback from patients who reported significant sleep improvements.",
    technologies: ["Angular", "TypeScript", "Django", "Python", "MySQL", "Full-Stack"],
    images: ["/project/my_sleep_tutor2.png", "/project/my_sleep_tutor.png"],
    category: "Health Platform",
    featured: true
  },
  {
    id: 4,
    title: "Portfolio Website",
    subtitle: "Modern React Portfolio",
    description: "Here is my portfolio website, built using Reactjs and Nextjs. It works seamlessly on various devices and showcases my skills and projects.",
    fullDescription: "This project was made using React.js, Next.js, NodeMailer and many more! Features responsive design, contact functionality, and modern animations.",
    technologies: ["React.js", "Next.js", "NodeMailer", "Responsive Design"],
    images: ["/project/portfolio.png", "/project/portfolio2.png"],
    category: "Portfolio",
    featured: false
  }
]

// 技能数据
const skillsData = [
  {
    category: "Frontend Development",
    icon: "🎨",
    skills: ["Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "React", "Vue.js"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    category: "Backend Development", 
    icon: "⚙️",
    skills: ["Java", "Spring Boot", "Python", "Django", "REST API", "MySQL", "PostgreSQL"],
    color: "from-purple-500 to-pink-500"
  },
  {
    category: "Cloud & DevOps",
    icon: "☁️", 
    skills: ["AWS", "Azure", "Docker", "Apache", "Nginx", "Ubuntu", "Windows Server"],
    color: "from-green-500 to-emerald-500"
  },
  {
    category: "Tools & Others",
    icon: "🛠️",
    skills: ["VSCode", "IntelliJ IDEA", "Git", "Postman", "Swagger", "GitHub Copilot", "ChatGPT"],
    color: "from-orange-500 to-red-500"
  },
  {
    category: "Project Management",
    icon: "📊",
    skills: ["PMP Certification", "Agile", "Scrum", "Cross-functional collaboration"],
    color: "from-indigo-500 to-purple-500"
  }
]

// 超级炫酷粒子背景组件
const ParticleBackground = () => {
  useEffect(() => {
    const canvas = document.getElementById('particle-canvas')
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const particleCount = 100
    const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444']
    let time = 0

    // 创建更多样化的粒子
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 4 + 1,
        originalSize: Math.random() * 4 + 1,
        speedX: (Math.random() - 0.5) * 3,
        speedY: (Math.random() - 0.5) * 3,
        opacity: Math.random() * 0.8 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        pulse: Math.random() * Math.PI * 2,
        trail: []
      })
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)' // 轨迹效果
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      time += 0.02
      
      particles.forEach((particle, index) => {
        // 更新位置
        particle.x += particle.speedX + Math.sin(time + index) * 0.5
        particle.y += particle.speedY + Math.cos(time + index) * 0.5
        particle.pulse += 0.1
        
        // 边界处理 - 更自然的循环
        if (particle.x < -50) particle.x = canvas.width + 50
        if (particle.x > canvas.width + 50) particle.x = -50
        if (particle.y < -50) particle.y = canvas.height + 50
        if (particle.y > canvas.height + 50) particle.y = -50

        // 动态大小变化
        particle.size = particle.originalSize + Math.sin(particle.pulse) * 2
        
        // 保存轨迹
        particle.trail.push({ x: particle.x, y: particle.y })
        if (particle.trail.length > 10) particle.trail.shift()
        
        // 绘制轨迹
        if (particle.trail.length > 1) {
          for (let i = 1; i < particle.trail.length; i++) {
            const alpha = (i / particle.trail.length) * particle.opacity * 0.5
            ctx.strokeStyle = particle.color + Math.floor(alpha * 255).toString(16).padStart(2, '0')
            ctx.lineWidth = (i / particle.trail.length) * particle.size * 0.5
            ctx.beginPath()
            ctx.moveTo(particle.trail[i-1].x, particle.trail[i-1].y)
            ctx.lineTo(particle.trail[i].x, particle.trail[i].y)
            ctx.stroke()
          }
        }

        // 绘制粒子光晕
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 4
        )
        gradient.addColorStop(0, particle.color + '80')
        gradient.addColorStop(0.5, particle.color + '40')
        gradient.addColorStop(1, particle.color + '00')
        
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * 4, 0, Math.PI * 2)
        ctx.fill()
        
        // 绘制核心粒子
        ctx.fillStyle = particle.color
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
        
        // 绘制内核
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * 0.3, 0, Math.PI * 2)
        ctx.fill()

        // 连接线效果
        particles.slice(index + 1).forEach(particle2 => {
          const dx = particle.x - particle2.x
          const dy = particle.y - particle2.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < 150) {
            const gradient = ctx.createLinearGradient(
              particle.x, particle.y,
              particle2.x, particle2.y
            )
            const alpha = (1 - distance / 150) * 0.8
            gradient.addColorStop(0, particle.color + Math.floor(alpha * 255).toString(16).padStart(2, '0'))
            gradient.addColorStop(1, particle2.color + Math.floor(alpha * 255).toString(16).padStart(2, '0'))
            
            ctx.strokeStyle = gradient
            ctx.lineWidth = (1 - distance / 150) * 3
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(particle2.x, particle2.y)
            ctx.stroke()
            
            // 连接点闪光效果
            if (distance < 80) {
              const midX = (particle.x + particle2.x) / 2
              const midY = (particle.y + particle2.y) / 2
              
              ctx.fillStyle = '#ffffff' + Math.floor(alpha * 128).toString(16).padStart(2, '0')
              ctx.beginPath()
              ctx.arc(midX, midY, (1 - distance / 80) * 2, 0, Math.PI * 2)
              ctx.fill()
            }
          }
        })
      })
      
      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return <canvas id="particle-canvas" className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 cursor-auto" style={{ opacity: 0.9 }} />
}

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentTitle, setCurrentTitle] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeSection, setActiveSection] = useState('home')
  
  const titles = [
    'Full-Stack Developer',
    'Software Engineer', 
    'PMP Certified',
    'Problem Solver',
    'Tech Innovator'
  ]

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitle(prev => (prev + 1) % titles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'portfolio', 'contact']
      const scrollPosition = window.scrollY + 100

      sections.forEach(section => {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 flex items-center justify-center relative overflow-hidden">
        <ParticleBackground />
        <motion.div
          className="text-center z-20 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div className="relative mb-8">
            <motion.div
              className="w-24 h-24 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-0 w-24 h-24 border-4 border-purple-500 border-b-transparent rounded-full mx-auto"
              animate={{ rotate: -360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          <motion.h1 
            className="text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            animate={{ 
              filter: [
                "drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))",
                "drop-shadow(0 0 40px rgba(139, 92, 246, 0.8))",
                "drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Alex.Dev
          </motion.h1>
          
          <motion.p 
            className="text-xl text-blue-300 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            Crafting Amazing Digital Experiences...
          </motion.p>

          <motion.p 
            className="text-sm text-slate-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.5 }}
          >
            Kelowna, BC Canada • Software Engineer • PMP Certified
          </motion.p>

          <div className="mt-8 w-64 mx-auto">
            <motion.div 
              className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 3, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
      <ParticleBackground />
      
      {/* Animated Navigation */}
      <motion.nav 
        className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent cursor-pointer"
              whileHover={{ scale: 1.1 }}
              onClick={() => scrollToSection('home')}
            >
              Alex.Dev
            </motion.div>
            <div className="hidden md:flex space-x-8">
              {[
                { name: 'Home', id: 'home' },
                { name: 'About', id: 'about' },
                { name: 'Portfolio', id: 'portfolio' },
                { name: 'Contact', id: 'contact' }
              ].map((item, index) => (
                <motion.button 
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-slate-300 hover:text-blue-400 transition-colors relative group ${activeSection === item.id ? 'text-blue-400' : ''}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 ${activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </motion.button>
              ))}
            </div>
            <motion.button 
              className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2 rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative z-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.p 
              className="text-blue-400 text-lg mb-4 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              👋 Hello, I'm Alex from Kelowna, BC
            </motion.p>
            
            <motion.h1 
              className="text-7xl lg:text-9xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Alex G
            </motion.h1>

            <div className="h-20 mb-8 flex items-center">
              <AnimatePresence mode="wait">
                <motion.h2 
                  key={currentTitle}
                  className="text-3xl lg:text-5xl font-bold text-blue-300"
                  initial={{ opacity: 0, y: 20, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -20, rotateX: 90 }}
                  transition={{ duration: 0.5 }}
                >
                  {titles[currentTitle]}
                </motion.h2>
              </AnimatePresence>
            </div>

            <motion.p 
              className="text-xl text-slate-300 leading-relaxed mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              I'm a passionate software engineer with <strong>5+ years of experience</strong> specializing in full-stack development. 
              PMP certified with expertise in Java, Spring Boot, Angular, Python, and cloud technologies.
              I create innovative solutions that drive business value and improve user experiences.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
            >
              <motion.button 
                className="bg-gradient-to-r from-blue-500 to-purple-500 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('portfolio')}
              >
                🚀 View My Projects
              </motion.button>
              
              <motion.button 
                className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('/Alex-Resume.pdf', '_blank')}
              >
                📄 Download Resume
              </motion.button>
            </motion.div>

            {/* 统计数据 */}
            <motion.div 
              className="grid grid-cols-3 gap-6 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
            >
              {[
                { number: '50+', label: 'Projects Completed' },
                { number: '5+', label: 'Years Experience' },
                { number: '100%', label: 'Client Satisfaction' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div 
            className="flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <motion.div 
              className="relative group"
              whileHover={{ rotateY: 15, rotateX: 5 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="w-80 h-80 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl p-2 shadow-2xl">
                <div className="w-full h-full rounded-3xl overflow-hidden relative flex items-center justify-center">
                  {/* 3D几何图形代替头像 */}
                  <div className="relative w-48 h-48">
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full"
                      animate={{ 
                        rotate: [0, 360],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                        scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                      }}
                    />
                    <motion.div 
                      className="absolute inset-4 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full"
                      animate={{ 
                        rotate: [360, 0],
                        scale: [1.1, 1, 1.1]
                      }}
                      transition={{ 
                        rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                        scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                      }}
                    />
                    <motion.div 
                      className="absolute inset-8 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full flex items-center justify-center"
                      animate={{ 
                        rotate: [0, 360],
                        scale: [1, 0.9, 1]
                      }}
                      transition={{ 
                        rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                      }}
                    >
                      <span className="text-4xl font-bold text-white">AX</span>
                    </motion.div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
                </div>
              </div>

              {/* 技能标签围绕图形 */}
              {['Java', 'Angular', 'Python', 'AWS', 'Docker', 'Spring'].map((skill, index) => (
                <motion.div
                  key={skill}
                  className="absolute bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-sm border border-white/20"
                  style={{
                    top: `${20 + Math.sin((index * Math.PI * 2) / 6) * 120 + 120}px`,
                    left: `${20 + Math.cos((index * Math.PI * 2) / 6) * 120 + 120}px`,
                  }}
                  animate={{ 
                    y: [0, -10, 0],
                    opacity: [0.7, 1, 0.7] 
                  }}
                  transition={{ 
                    duration: 2 + index * 0.2,
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                  whileHover={{ scale: 1.2 }}
                >
                  {skill}
                </motion.div>
              ))}

              {/* 环绕光环 */}
              <motion.div 
                className="absolute -inset-4 rounded-full border-2 border-blue-400/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute -inset-8 rounded-full border border-purple-400/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* 滚动指示器 */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <button 
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center text-blue-400 hover:text-purple-400 transition-colors"
          >
            <span className="text-sm mb-2">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center">
              <motion.div 
                className="w-1 h-3 bg-blue-400 rounded-full mt-2"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </button>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl font-bold mb-4">
              About <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Passionate software engineer with expertise in full-stack development and project management
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {skillsData.map((skillGroup, index) => (
              <motion.div
                key={skillGroup.category}
                className="bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${skillGroup.color} rounded-xl flex items-center justify-center text-2xl mb-4`}>
                  {skillGroup.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      className="bg-white/10 px-3 py-1 rounded-full text-sm border border-white/20 hover:bg-white/20 transition-all cursor-pointer"
                      whileHover={{ scale: 1.1 }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Personal Info */}
          <motion.div 
            className="bg-black/20 backdrop-blur-md rounded-2xl p-8 border border-white/10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  My Journey
                </h3>
                <div className="space-y-4 text-lg text-slate-300 leading-relaxed">
                  <p>
                    I'm a dedicated full-stack developer from <strong>Kelowna, BC, Canada</strong>, with a passion for 
                    creating innovative digital solutions that make a real impact.
                  </p>
                  <p>
                    With <strong>PMP certification</strong> and over 5 years of experience, I specialize in building 
                    scalable applications using modern technologies like Java Spring Boot, Angular, Python, and cloud platforms.
                  </p>
                  <p>
                    I believe in writing clean, maintainable code and following industry best practices. 
                    My projects have helped healthcare providers improve patient care and streamline operations.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { label: "Location", value: "Kelowna, BC, Canada 🍁" },
                  { label: "Experience", value: "5+ Years in Software Development" },
                  { label: "Certification", value: "PMP Certified Project Manager" },
                  { label: "Specialization", value: "Full-Stack Development" },
                  { label: "Email", value: "DigitalAlexG@gmail.com" }
                ].map((info, index) => (
                  <motion.div
                    key={info.label}
                    className="flex justify-between items-center py-3 border-b border-white/10 last:border-b-0"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="text-slate-400">{info.label}:</span>
                    <span className="text-white font-medium text-right">{info.value}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl font-bold mb-4">
              My <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Portfolio</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              A showcase of my recent projects and technical expertise in healthcare technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project, index) => (
              <motion.div
                key={project.id}
                className="group relative bg-black/20 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.images[0]} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {project.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        ⭐ Featured
                      </span>
                    </div>
                  )}

                  <div className="absolute top-4 right-4">
                    <span className="bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-blue-400 text-sm font-medium mb-3">{project.subtitle}</p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="bg-white/10 text-blue-300 px-3 py-1 rounded-full text-xs border border-white/20"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-slate-400 text-xs self-center">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <motion.button
                      className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedProject(project)}
                    >
                      View Details
                    </motion.button>
                    <motion.button
                      className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Live Demo
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xl text-slate-300 mb-8">
              Interested in working together on your next project?
            </p>
            <motion.button
              className="bg-gradient-to-r from-blue-500 to-purple-500 px-10 py-4 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contact')}
            >
              💼 Let's Discuss Your Project
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl font-bold mb-4">
              Let's <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Connect</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Ready to bring your project to life? Let's discuss how we can work together to create something amazing.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-white mb-6">Get in Touch</h3>
                <p className="text-lg text-slate-300 leading-relaxed">
                  I'm always interested in hearing about new projects and opportunities. 
                  Whether you're a company looking to hire, or someone looking for a consultant, 
                  I'd love to hear from you.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {[
                  { icon: '📍', title: 'Location', value: 'Kelowna, BC, Canada', desc: 'Available for remote work worldwide' },
                  { icon: '📧', title: 'Email', value: 'DigitalAlexG@gmail.com', desc: 'Drop me a line anytime' },
                  { icon: '💼', title: 'LinkedIn', value: 'Connect with me', desc: 'Professional networking' }
                ].map((contact, index) => (
                  <motion.div
                    key={contact.title}
                    className="bg-black/20 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="text-3xl">{contact.icon}</div>
                      <div>
                        <h4 className="text-xl font-semibold text-white mb-1">{contact.title}</h4>
                        <p className="text-blue-300 font-medium mb-1">{contact.value}</p>
                        <p className="text-slate-400 text-sm">{contact.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              className="bg-black/20 backdrop-blur-md rounded-2xl p-8 border border-white/10"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <form className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-6">Send Message</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors backdrop-blur-md"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors backdrop-blur-md"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors backdrop-blur-md"
                    placeholder="Project discussion"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">Message</label>
                  <textarea
                    rows={5}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors resize-none backdrop-blur-md"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-lg text-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  🚀 Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/30 backdrop-blur-md border-t border-white/10 py-12 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                Alex.Dev
              </h3>
              <p className="text-slate-400">Full-Stack Software Engineer</p>
              <p className="text-slate-500 text-sm mt-1">Kelowna, BC Canada</p>
            </div>

            <div className="text-center">
              <div className="flex justify-center space-x-4">
                {['LinkedIn', 'GitHub', 'Twitter'].map((social) => (
                  <motion.button
                    key={social}
                    className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-400 hover:bg-white/20 transition-all duration-300 backdrop-blur-md"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social.slice(0, 2)}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-end space-x-1 text-slate-400 mb-2">
                <span>© 2025 Made with</span>
                <span className="text-red-500 text-xl">❤️</span>
                <span>by Alex G.</span>
              </div>
              <p className="text-slate-500 text-sm">
                Built with React + Vite + Tailwind CSS + Framer Motion
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-slate-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img 
                  src={selectedProject.images[0]} 
                  alt={selectedProject.title}
                  className="w-full h-80 object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                >
                  ✕
                </button>
              </div>
              
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-3xl font-bold text-white">{selectedProject.title}</h3>
                  {selectedProject.featured && (
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm">
                      ⭐ Featured
                    </span>
                  )}
                </div>
                
                <p className="text-blue-400 text-lg font-medium mb-4">{selectedProject.subtitle}</p>
                
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  {selectedProject.fullDescription}
                </p>

                <div className="mb-6">
                  <h4 className="text-xl font-semibold text-white mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-white/10 text-blue-300 px-4 py-2 rounded-full text-sm border border-white/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.images.length > 1 && (
                  <div className="mb-6">
                    <h4 className="text-xl font-semibold text-white mb-3">Additional Screenshots</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {selectedProject.images.slice(1).map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${selectedProject.title} screenshot ${index + 2}`}
                          className="w-full h-48 object-cover rounded-lg border border-white/20"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-4">
                  <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all">
                    🚀 Live Demo
                  </button>
                  <button className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-6 py-3 rounded-lg font-medium transition-all">
                    📁 View Code
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App