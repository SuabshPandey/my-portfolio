import React, { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Box, Text, useCursor } from '@react-three/drei'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Github, Linkedin, Mail, Phone, MapPin, Download, ExternalLink } from 'lucide-react'
import './App.css'

// Animated 3D Sphere Component
function AnimatedSphere() {
  const meshRef = useRef()
  const [hovered, set] = useState()

  useCursor(hovered, /*'pointer', 'auto', document.body*/)
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Sphere ref={meshRef} args={[0.1, 5, 50]} scale={2}>
      <MeshDistortMaterial
        blendDst={'normal'}
        color="#5d30af"
        attach="material"
        distort={0.1}
        speed={2.5}
        roughness={1}
      />
      <mesh onPointerOver={() => set(true)} onPointerOut={() => set(false)}></mesh> 
    </Sphere>
  )
}

// Floating 3D Boxes Component
function FloatingBoxes() {
  const box1Ref = useRef()
  const box2Ref = useRef()
  const box3Ref = useRef()
  const box4Ref = useRef()
  const box5Ref = useRef()
  const box6Ref = useRef()

  
  useFrame((state) => {
    if (box1Ref.current) {
      box1Ref.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5
      box1Ref.current.rotation.x = state.clock.elapsedTime * 0.5
    }
    if (box2Ref.current) {
      box2Ref.current.position.y = Math.sin(state.clock.elapsedTime + 1) * 0.3
      box2Ref.current.rotation.y = state.clock.elapsedTime * 0.3
    }
    if (box3Ref.current) {
      box3Ref.current.position.y = Math.sin(state.clock.elapsedTime + 2) * 0.4
      box3Ref.current.rotation.z = state.clock.elapsedTime * 0.4
    }
    //   if (box4Ref.current) {
    //   box4Ref.current.position.y = Math.sin(state.clock.elapsedTime + 2) * 0.4
    //   box4Ref.current.rotation.z = state.clock.elapsedTime * 0.4
    // }
    //   if (box5Ref.current) {
    //   box5Ref.current.position.y = Math.sin(state.clock.elapsedTime + 2) * 0.4
    //   box5Ref.current.rotation.z = state.clock.elapsedTime * 0.4
    // }
    //   if (box6Ref.current) {
    //   box6Ref.current.position.y = Math.sin(state.clock.elapsedTime + 2) * 0.4
    //   box6Ref.current.rotation.z = state.clock.elapsedTime * 0.4
    // }
  })

  return (
    <>
      <Box ref={box1Ref} position={[-3, 2, 0]} scale={0.5}>
        <meshStandardMaterial color="#6366f1" />
      </Box>
      <Box ref={box2Ref} position={[3, -2, 0]} scale={0.3}>
        <meshStandardMaterial color="#8b5cf6" />
      </Box>
      <Box ref={box3Ref} position={[-2, -3, 0]} scale={0.4}>
        <meshStandardMaterial color="#06b6d4" />
      </Box>
      {/* <Box ref={box4Ref} position={[-1, -3, 0]} scale={0.6}>
        <meshStandardMaterial color="#06b6d4" />
      </Box>
      <Box ref={box5Ref} position={[-6, -3, 0]} scale={0.1}>
        <meshStandardMaterial color="#06b6d4" />
      </Box>
      <Box ref={box6Ref} position={[-2, -1, 0]} scale={0.7}>
        <meshStandardMaterial color="#06b6d4" />
      </Box> */}
    </>
  )
}

// Navigation Component
function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-lg z-50 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-primary">Portfolio</div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-primary transition-colors">Home</button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-primary transition-colors">About</button>
            <button onClick={() => scrollToSection('skills')} className="text-gray-700 hover:text-primary transition-colors">Skills</button>
            <button onClick={() => scrollToSection('experience')} className="text-gray-700 hover:text-primary transition-colors">Experience</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-primary transition-colors">Contact</button>
          </div>

          {/* Mobile Navigation Toggle */}
          <button 
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-gray-700 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
              <span className={`bg-gray-700 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`bg-gray-700 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <button onClick={() => scrollToSection('home')} className="block px-3 py-2 text-gray-700 hover:text-primary">Home</button>
              <button onClick={() => scrollToSection('about')} className="block px-3 py-2 text-gray-700 hover:text-primary">About</button>
              <button onClick={() => scrollToSection('skills')} className="block px-3 py-2 text-gray-700 hover:text-primary">Skills</button>
              <button onClick={() => scrollToSection('experience')} className="block px-3 py-2 text-gray-700 hover:text-primary">Experience</button>
              <button onClick={() => scrollToSection('contact')} className="block px-3 py-2 text-gray-700 hover:text-primary">Contact</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// Hero Section Component
function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <AnimatedSphere />
            <FloatingBoxes />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Suspense>
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
          Hi, I'm <span className="text-primary">Subash Pandey</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
          I am a web developer with 2 years of experience in developing and designing websites. 
          I am adept at HTML, CSS, SCSS, Bootstrap, Javascript, jQuery and frameworks like React JS, Next.js, Node.js.
        </p>
        <p className="text-lg text-gray-500 mb-12">
          I offer end-to-end solution for all your website development needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-lg px-8 py-3">
            <Download className="mr-2 h-5 w-5" />
            Download CV
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-3" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Get in Touch
          </Button>
        </div>
      </div>
    </section>
  )
}

// About Section Component
function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-xl text-gray-600">WOW! A Whole Page Is Just About Me</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-80 h-80 mx-auto rounded-full overflow-hidden bg-gradient-to-br from-primary to-purple-600 p-1">
              <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center">
                <div className="text-6xl">👨‍💻</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              I am an IT engineer and web developer, with a bachelor's degree in Information Technology from Pokhara University. 
              I always put in my best effort and try to stay humble.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              I have been creating websites for the past two years. I have worked on many projects and have gained a lot of experience. 
              I am always looking for new opportunities to learn and grow. I am a self-taught web developer.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              I believe in practice and consistency. Those are the two things that will get you to where you want to be.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold text-gray-900">Education</h4>
                  <p className="text-sm text-gray-600">BE-IT, Pokhara University</p>
                  <p className="text-sm text-gray-500">2018-2022</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold text-gray-900">Experience</h4>
                  <p className="text-sm text-gray-600">3+ Years</p>
                  <p className="text-sm text-gray-500">Web Development</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Skills Section Component
function SkillsSection() {
  const skills = {
    frontend: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'React JS', 'Next.js', 'Figma'],
    backend: ['Node.js', 'Express.js', 'Embedded JS (EJS)', 'Python'],
    database: ['MongoDB', 'Mongoose', 'MySQL', 'Sequelize', 'RESTful API'],
    tools: ['Git/GitHub', 'REST API', 'JIRA']
  }

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills</h2>
          <p className="text-xl text-gray-600">Technologies I work with</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Frontend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.frontend.map((skill, index) => (
                  <Badge key={index} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Backend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map((skill, index) => (
                  <Badge key={index} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Database/APIs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.database.map((skill, index) => (
                  <Badge key={index} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill, index) => (
                  <Badge key={index} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

// Experience Section Component
function ExperienceSection() {
  const experiences = [
    {
      company: "Citytech Global.",
      position: "Software Engineer-1 (Angular)",
      duration: "2022 December - Present",
      location: "Kamaladi, Kathmandu",
      description: "Working as Angular Developer in Citytech Global. I am currently working on a project that involves developing a fintech based banking application using Angular, Java, and PosgreSql. I am responsible for implementing new features, fixing bugs, and improving the overall performance of the application."
    },
    {
      company: "Deerhold Nepal Pvt Ltd.",
      position: "Full Stack Developer (Fellowship)",
      duration: "2022 March - 2022 October",
      location: "Sifal, Kathmandu",
      description: "Joined a 6 month fellowship program organized by Deerhold Nepal Pvt Ltd as a software engineer. Gained knowledge about TypeScript, project management tool (JIRA), and most importantly how to collaborate with a team. This fellowship program caters to both non-technical and technical skills."
    },
    {
      company: "Creatu Developers",
      position: "React Js Developer",
      duration: "2021 July - 2022 February",
      location: "Kathmandu, Nepal",
      description: "Joined as an Intern React Js Developer in Creatu Developers. Worked on various projects. Following the completion of my internship, I was promoted to React Js Developer and assigned to client projects. Along with the projects, I improved my teamwork and research skills."
    }
  ]

  const certifications = [
    {
      title: "MERN Stack Development",
      provider: "Udemy",
      date: "Jan 19 2022",
      type: "Online Platform"
    },
    {
      title: "Python and Django Training",
      provider: "Broadway Info Sys",
      date: "July 2019 - October 2019",
      type: "Tinkune, Kathmandu"
    },
    {
      title: "JavaScript",
      provider: "Solo Learn",
      date: "March 2020 - October 2021",
      type: "Online Platform"
    }
  ]

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Experience</h2>
          <p className="text-xl text-gray-600">My professional journey</p>
        </div>

        <div className="space-y-8 mb-16">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8">Work Experience</h3>
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <CardTitle className="text-xl text-primary">{exp.company}</CardTitle>
                    <CardDescription className="text-lg font-medium text-gray-700">{exp.position}</CardDescription>
                  </div>
                  <div className="text-right mt-2 md:mt-0">
                    <p className="text-sm font-medium text-gray-600">{exp.duration}</p>
                    <p className="text-sm text-gray-500">{exp.location}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{exp.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-8">Training and Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">{cert.title}</CardTitle>
                  <CardDescription>{cert.provider}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">{cert.type}</p>
                  <p className="text-sm text-gray-500 mt-1">{cert.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Contact Section Component
function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', address: '', message: '' })
  }

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Me</h2>
          <p className="text-xl text-gray-600">Get in Touch</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Let's Connect</h3>
            <p className="text-gray-600 mb-8">
              I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-gray-700">subashpandey867@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-gray-700">+977 9808039867</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-gray-700">Kathmandu, Nepal</span>
              </div>
            </div>

            <div className="flex space-x-4 mt-8">
              <Button variant="outline" size="icon">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Send me a message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      name="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Input
                      name="address"
                      placeholder="Address"
                      value={formData.address}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="Your message..."
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p>&copy; Copyright {currentYear} Subash Pandey. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  return (
    <div className="App">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default App

