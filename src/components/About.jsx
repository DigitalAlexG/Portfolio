import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { CodeBracketIcon, LightBulbIcon, RocketLaunchIcon } from '@heroicons/react/24/outline'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skills = [
    { category: 'Frontend', technologies: ['React', 'Angular', 'Vue.js', 'TypeScript', 'Tailwind CSS'] },
    { category: 'Backend', technologies: ['Java', 'Spring Boot', 'Python', 'Django', 'Node.js'] },
    { category: 'Database', technologies: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
    { category: 'DevOps', technologies: ['Docker', 'AWS', 'Azure', 'Git', 'CI/CD'] },
  ]

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '5+', label: 'Years Experience' },
    { number: '100%', label: 'Client Satisfaction' },
  ]

  const features = [
    {
      icon: CodeBracketIcon,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code following industry best practices.',
    },
    {
      icon: LightBulbIcon,
      title: 'Problem Solving',
      description: 'Analyzing complex problems and delivering innovative solutions that drive business value.',
    },
    {
      icon: RocketLaunchIcon,
      title: 'Performance',
      description: 'Building high-performance applications optimized for speed and user experience.',
    },
  ]

  return (
    <section id="about" className="section-padding bg-slate-900/50" ref={ref}>
      <div className="container-custom">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Passionate software engineer with expertise in full-stack development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                I'm a dedicated full-stack developer from Kelowna, BC, Canada, with a passion for 
                creating innovative digital solutions. My journey in software development has led me 
                to master various technologies and frameworks.
              </p>
              
              <p className="text-lg text-slate-300 leading-relaxed">
                I specialize in building scalable web applications using modern technologies like 
                Java Spring Boot, Angular, Python, and React. I believe in writing clean, 
                maintainable code and following industry best practices.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 py-8">
              {stats.map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                  <div className="text-slate-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Features */}
            <div className="grid gap-6">
              {features.map((feature, index) => (
                <motion.div 
                  key={feature.title}
                  className="flex items-start space-x-4 glass rounded-lg p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
                >
                  <feature.icon className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-slate-400">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="glass rounded-2xl p-8 backdrop-blur-xl">
              <h3 className="text-2xl font-bold text-white mb-8 text-center">Technical Skills</h3>
              
              <div className="space-y-8">
                {skills.map((skill, categoryIndex) => (
                  <motion.div 
                    key={skill.category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 + categoryIndex * 0.2 }}
                  >
                    <h4 className="text-blue-400 font-semibold mb-4">{skill.category}</h4>
                    <div className="flex flex-wrap gap-3">
                      {skill.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          className="bg-slate-800/50 px-4 py-2 rounded-full text-sm text-slate-300 border border-slate-700"
                          whileHover={{ 
                            scale: 1.1, 
                            backgroundColor: 'rgba(59, 130, 246, 0.2)',
                            borderColor: 'rgba(59, 130, 246, 0.5)' 
                          }}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ 
                            duration: 0.4, 
                            delay: 1 + categoryIndex * 0.2 + techIndex * 0.1 
                          }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Personal Touch */}
            <motion.div 
              className="glass rounded-2xl p-8 backdrop-blur-xl text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">Let's Build Something Amazing</h4>
              <p className="text-slate-400">
                Ready to turn your ideas into reality with cutting-edge technology and innovative solutions.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About