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

// 超级英雄主题粒子背景
const SuperheroParticleBackground = () => {
  useEffect(() => {
    const canvas = document.getElementById('hero-canvas')
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const particleCount = 150
    const colors = ['#FFD700', '#FF4500', '#DC143C', '#00CED1', '#32CD32', '#9932CC']
    let time = 0

    // 创建超级英雄风格的粒子
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 6 + 2,
        originalSize: Math.random() * 6 + 2,
        speedX: (Math.random() - 0.5) * 4,
        speedY: (Math.random() - 0.5) * 4,
        opacity: Math.random() * 0.9 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        pulse: Math.random() * Math.PI * 2,
        trail: [],
        energy: Math.random() * 100,
        type: Math.random() > 0.7 ? 'lightning' : 'normal'
      })
    }

    const animate = () => {
      // 创建能量波效果
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, 'rgba(15, 23, 42, 0.05)')
      gradient.addColorStop(0.5, 'rgba(30, 41, 59, 0.1)')
      gradient.addColorStop(1, 'rgba(15, 23, 42, 0.05)')
      
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      time += 0.03
      
      particles.forEach((particle, index) => {
        // 更新位置和属性
        particle.x += particle.speedX + Math.sin(time + index) * 0.8
        particle.y += particle.speedY + Math.cos(time + index) * 0.8
        particle.pulse += 0.15
        particle.energy += Math.sin(time * 2) * 0.5
        
        // 边界处理
        if (particle.x < -100) particle.x = canvas.width + 100
        if (particle.x > canvas.width + 100) particle.x = -100
        if (particle.y < -100) particle.y = canvas.height + 100
        if (particle.y > canvas.height + 100) particle.y = -100

        // 动态大小和发光效果
        particle.size = particle.originalSize + Math.sin(particle.pulse) * 3 + Math.sin(particle.energy * 0.1) * 2
        
        // 保存轨迹
        particle.trail.push({ 
          x: particle.x, 
          y: particle.y,
          size: particle.size,
          opacity: particle.opacity 
        })
        if (particle.trail.length > 15) particle.trail.shift()
        
        // 绘制超级英雄风格轨迹
        if (particle.trail.length > 1) {
          for (let i = 1; i < particle.trail.length; i++) {
            const alpha = (i / particle.trail.length) * particle.opacity * 0.8
            const trailSize = particle.trail[i].size * (i / particle.trail.length)
            
            // 外层光晕
            const glowGradient = ctx.createRadialGradient(
              particle.trail[i].x, particle.trail[i].y, 0,
              particle.trail[i].x, particle.trail[i].y, trailSize * 6
            )
            glowGradient.addColorStop(0, particle.color + Math.floor(alpha * 128).toString(16).padStart(2, '0'))
            glowGradient.addColorStop(1, particle.color + '00')
            
            ctx.fillStyle = glowGradient
            ctx.beginPath()
            ctx.arc(particle.trail[i].x, particle.trail[i].y, trailSize * 6, 0, Math.PI * 2)
            ctx.fill()
            
            // 连接线
            if (i > 1) {
              ctx.strokeStyle = particle.color + Math.floor(alpha * 180).toString(16).padStart(2, '0')
              ctx.lineWidth = trailSize * 0.3
              ctx.beginPath()
              ctx.moveTo(particle.trail[i-1].x, particle.trail[i-1].y)
              ctx.lineTo(particle.trail[i].x, particle.trail[i].y)
              ctx.stroke()
            }
          }
        }

        // 绘制主粒子超级发光效果
        const mainGradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 8
        )
        mainGradient.addColorStop(0, '#FFFFFF')
        mainGradient.addColorStop(0.1, particle.color)
        mainGradient.addColorStop(0.3, particle.color + '80')
        mainGradient.addColorStop(1, particle.color + '00')
        
        ctx.fillStyle = mainGradient
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * 8, 0, Math.PI * 2)
        ctx.fill()
        
        // 核心粒子
        ctx.fillStyle = '#FFFFFF'
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
        
        // 内核
        ctx.fillStyle = particle.color
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * 0.6, 0, Math.PI * 2)
        ctx.fill()

        // 闪电类型粒子特殊效果
        if (particle.type === 'lightning' && Math.random() > 0.95) {
          for (let j = 0; j < 8; j++) {
            const angle = (j / 8) * Math.PI * 2
            const length = particle.size * 4
            const endX = particle.x + Math.cos(angle) * length
            const endY = particle.y + Math.sin(angle) * length
            
            ctx.strokeStyle = '#FFFFFF' + Math.floor(particle.opacity * 200).toString(16).padStart(2, '0')
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(endX, endY)
            ctx.stroke()
          }
        }

        // 能量连接网络
        particles.slice(index + 1).forEach(particle2 => {
          const dx = particle.x - particle2.x
          const dy = particle.y - particle2.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < 200) {
            const connectionGradient = ctx.createLinearGradient(
              particle.x, particle.y,
              particle2.x, particle2.y
            )
            const alpha = (1 - distance / 200) * 0.9
            connectionGradient.addColorStop(0, particle.color + Math.floor(alpha * 255).toString(16).padStart(2, '0'))
            connectionGradient.addColorStop(0.5, '#FFFFFF' + Math.floor(alpha * 128).toString(16).padStart(2, '0'))
            connectionGradient.addColorStop(1, particle2.color + Math.floor(alpha * 255).toString(16).padStart(2, '0'))
            
            ctx.strokeStyle = connectionGradient
            ctx.lineWidth = (1 - distance / 200) * 4
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(particle2.x, particle2.y)
            ctx.stroke()
            
            // 连接点能量爆发
            if (distance < 100) {
              const midX = (particle.x + particle2.x) / 2
              const midY = (particle.y + particle2.y) / 2
              
              const burstGradient = ctx.createRadialGradient(midX, midY, 0, midX, midY, 20)
              burstGradient.addColorStop(0, '#FFFFFF')
              burstGradient.addColorStop(0.5, particle.color + '80')
              burstGradient.addColorStop(1, 'transparent')
              
              ctx.fillStyle = burstGradient
              ctx.beginPath()
              ctx.arc(midX, midY, (1 - distance / 100) * 20, 0, Math.PI * 2)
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

  return <canvas id="hero-canvas" className="fixed top-0 left-0 w-full h-full pointer-events-none z-0" style={{ opacity: 0.95 }} />
}

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentTitle, setCurrentTitle] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeSection, setActiveSection] = useState('home')
  
  const titles = [
    "Software Engineer 💻",
    "Full-Stack Developer 🚀", 
    "Cloud Architect ☁️",
    "Tech Innovator 🔥"
  ]

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isLoading) {
      const interval = setInterval(() => {
        setCurrentTitle(prev => (prev + 1) % titles.length)
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [isLoading, titles.length])

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center z-50">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-8"
          />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Loading...
          </h1>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">
      {/* 导航栏 */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 glass-dark backdrop-blur-md border-b border-white/10"
      >
        <div className="container-custom section-padding py-4">
          <div className="flex justify-between items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent cursor-pointer"
            >
              Alex.dev
            </motion.div>
            
            <div className="hidden md:flex space-x-8">
              {['Home', 'Projects', 'Skills', 'Contact'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative text-gray-300 hover:text-white transition-colors duration-300"
                  onClick={() => setActiveSection(item.toLowerCase())}
                >
                  {item}
                  {activeSection === item.toLowerCase() && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400"
                    />
                  )}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* 英雄部分 */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <SuperheroParticleBackground />
        
        {/* 超级英雄风格背景光效 */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-radial from-blue-500/20 via-purple-500/10 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.8, 0.3],
            x: [0, 200, 0],
            y: [0, -100, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-radial from-pink-500/20 via-red-500/10 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
            x: [0, -150, 0],
            y: [0, 100, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-custom section-padding text-center z-10 relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto"
          >
            <motion.h1 
              className="text-6xl md:text-8xl font-black mb-8 leading-tight"
              style={{
                background: 'linear-gradient(135deg, #FFD700, #FF4500, #DC143C, #00CED1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundSize: '400% 400%',
                animation: 'heroGradient 4s ease infinite'
              }}
            >
              Hi, I'm Alex
            </motion.h1>
            
            <motion.div 
              key={currentTitle}
              initial={{ opacity: 0, scale: 0.8, rotateX: 90 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotateX: -90 }}
              transition={{ duration: 0.8, ease: "backOut" }}
              className="text-3xl md:text-5xl font-bold mb-12 h-20 flex items-center justify-center"
            >
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {titles[currentTitle]}
              </span>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Creating powerful digital experiences with cutting-edge technology. 
              Turning ideas into reality, one line of code at a time.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold text-lg shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform"
                onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work ⚡
              </motion.button>
              <motion.a
                href="/Alex's Resume.pdf"
                download
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(147, 51, 234, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-purple-500 text-purple-300 rounded-xl font-semibold text-lg hover:bg-purple-500 hover:text-white transition-all duration-300 transform"
              >
                Download CV 📄
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 项目展示部分 */}
      <section id="projects" className="section-padding relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore some of my recent work and side projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, rotateY: 5 }}
                className="glass-dark rounded-2xl p-6 border border-white/10 cursor-pointer group"
                onClick={() => setSelectedProject(project)}
              >
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-sm bg-blue-500/20 text-blue-300 rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map(tech => (
                    <span key={tech} className="text-xs px-2 py-1 bg-purple-500/20 text-purple-300 rounded">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-xs px-2 py-1 bg-gray-500/20 text-gray-400 rounded">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="text-blue-400 font-semibold flex items-center gap-2"
                >
                  Learn More →
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 技能部分 */}
      <section id="skills" className="section-padding relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillsData.map((skillCategory, index) => (
              <motion.div
                key={skillCategory.category}
                initial={{ opacity: 0, y: 50, rotateX: 45 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`glass-dark rounded-2xl p-6 border border-white/10 bg-gradient-to-br ${skillCategory.color} bg-opacity-5`}
              >
                <div className="text-4xl mb-4">{skillCategory.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{skillCategory.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillCategory.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className={`px-3 py-1 text-sm bg-gradient-to-r ${skillCategory.color} bg-opacity-20 border border-white/10 rounded-full transition-all duration-300`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 联系部分 */}
      <section id="contact" className="section-padding relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Work Together
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Ready to bring your ideas to life? Let's start a conversation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto glass-dark rounded-2xl p-8 border border-white/10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
                <div className="space-y-4">
                  <motion.div 
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-white/5 transition-all"
                  >
                    <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                      📧
                    </div>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-gray-400">alex@example.com</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-white/5 transition-all"
                  >
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                      💼
                    </div>
                    <div>
                      <p className="font-semibold">LinkedIn</p>
                      <p className="text-gray-400">Connect with me</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-white/5 transition-all"
                  >
                    <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                      🐙
                    </div>
                    <div>
                      <p className="font-semibold">GitHub</p>
                      <p className="text-gray-400">Check out my code</p>
                    </div>
                  </motion.div>
                </div>
              </div>

              <form className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows="4"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                  ></textarea>
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                >
                  Send Message ⚡
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="border-t border-white/10 py-12">
        <div className="container-custom px-6">
          <div className="text-center">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400"
            >
              © 2025 Alex. Built with React & Framer Motion ⚡
            </motion.p>
          </div>
        </div>
      </footer>

      {/* 项目模态框 */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotateX: 45 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotateX: -45 }}
              transition={{ type: "spring", damping: 15 }}
              className="glass-dark rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="inline-block px-3 py-1 text-sm bg-blue-500/20 text-blue-300 rounded-full mb-3">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-3xl font-bold mb-2">{selectedProject.title}</h2>
                  <p className="text-xl text-gray-400">{selectedProject.subtitle}</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProject(null)}
                  className="w-10 h-10 bg-red-500/20 hover:bg-red-500/30 rounded-full flex items-center justify-center text-red-400 transition-colors"
                >
                  ✕
                </motion.button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">About This Project</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">{selectedProject.fullDescription}</p>
                  
                  <h3 className="text-xl font-bold mb-4">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.technologies.map(tech => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-400/30"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-4">Project Highlights</h3>
                  <div className="space-y-3">
                    <motion.div 
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 p-3 bg-green-500/10 rounded-lg border border-green-500/20"
                    >
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-300">Full-stack development</span>
                    </motion.div>
                    <motion.div 
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20"
                    >
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-blue-300">Modern UI/UX design</span>
                    </motion.div>
                    <motion.div 
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 p-3 bg-purple-500/10 rounded-lg border border-purple-500/20"
                    >
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span className="text-purple-300">Responsive & optimized</span>
                    </motion.div>
                    <motion.div 
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-3 p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20"
                    >
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <span className="text-yellow-300">Production ready</span>
                    </motion.div>
                  </div>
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