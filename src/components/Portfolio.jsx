import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLinkIcon, CodeBracketIcon } from '@heroicons/react/24/outline'

const Portfolio = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Web Apps', 'Mobile', 'Full-Stack', 'API']

  const projects = [
    {
      id: 1,
      title: 'T-Med Link Platform',
      description: 'A comprehensive telemedicine platform connecting patients with healthcare providers through secure video consultations and medical record management.',
      image: '/project1.jpg',
      category: 'Full-Stack',
      technologies: ['Java', 'Spring Boot', 'Angular', 'MySQL'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 2,
      title: 'My Sleep Tutor',
      description: 'An intelligent sleep tracking and improvement application with AI-powered recommendations and personalized sleep coaching.',
      image: '/project2.jpg',
      category: 'Mobile',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'AI/ML'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website showcasing projects and skills with advanced animations and interactive elements.',
      image: '/project3.jpg',
      category: 'Web Apps',
      technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 4,
      title: 'E-Commerce API',
      description: 'A robust RESTful API for e-commerce applications with authentication, payment processing, and inventory management.',
      image: '/project4.jpg',
      category: 'API',
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 5,
      title: 'Task Management System',
      description: 'A collaborative task management platform with real-time updates, team collaboration, and project analytics.',
      image: '/project5.jpg',
      category: 'Web Apps',
      technologies: ['Vue.js', 'Python', 'Django', 'WebSocket'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 6,
      title: 'IoT Dashboard',
      description: 'A real-time IoT data visualization dashboard with interactive charts, alerts, and device management capabilities.',
      image: '/project6.jpg',
      category: 'Web Apps',
      technologies: ['React', 'Node.js', 'InfluxDB', 'MQTT'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
  ]

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  const ProjectCard = ({ project, index }) => {
    return (
      <motion.div
        className="group relative overflow-hidden rounded-2xl glass backdrop-blur-xl"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ y: -10 }}
        layout
      >
        {/* Project Image/Placeholder */}
        <div className="relative h-64 bg-gradient-to-br from-blue-500/20 to-blue-600/20 overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 opacity-60"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              className="text-6xl font-bold text-white/20"
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              {project.title.charAt(0)}
            </motion.div>
          </div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-blue-500/20"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ExternalLinkIcon className="w-5 h-5" />
            </motion.a>
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-blue-500/20"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <CodeBracketIcon className="w-5 h-5" />
            </motion.a>
          </div>

          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-4 left-4">
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-slate-800/50 text-blue-300 px-3 py-1 rounded-full text-xs border border-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Category */}
          <div className="flex items-center justify-between">
            <span className="text-blue-400 text-sm font-medium">
              {project.category}
            </span>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <section id="portfolio" className="section-padding" ref={ref}>
      <div className="container-custom">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            My <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            A showcase of my recent projects and technical expertise
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-blue-500 text-white'
                  : 'glass text-slate-400 hover:text-white'
              }`}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-xl text-slate-300 mb-8">
            Interested in working together?
          </p>
          <motion.button
            className="btn-primary text-lg px-8 py-4"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(14, 165, 233, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Let's Talk About Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio