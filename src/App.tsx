import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PillNav from './components/PillNav';
import { 
  Cpu, 
  CircuitBoard, 
  Lightbulb, 
  Wrench, 
  Microscope, 
  GraduationCap, 
  BookOpen, 
  Users, 
  Target, 
  ArrowRight,
  Mail,
  Phone,
  Globe,
  Linkedin,
  Instagram,
  Facebook,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  Zap,
  Leaf,
  MonitorPlay
} from 'lucide-react';

const Logo = ({ className = "h-12" }: { className?: string }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="relative flex items-center justify-center w-14 h-14 shrink-0 text-brand-blue">
      <svg viewBox="0 0 160 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <mask id="cutout">
            <rect width="200" height="200" fill="white" />
            <path d="M 90 65 L 115 65 L 155 25 L 155 0 Z" fill="black" stroke="black" strokeWidth="14" strokeLinejoin="round" />
          </mask>
        </defs>
        
        <circle cx="100" cy="65" r="32" stroke="currentColor" strokeWidth="18" mask="url(#cutout)" />
        
        <path d="M 90 65 L 115 65 L 155 25 L 155 0 Z" fill="currentColor" />
        
        {/* Top group */}
        <circle cx="30" cy="35" r="5" fill="currentColor" />
        <circle cx="45" cy="45" r="5" fill="currentColor" />
        <path d="M 30 35 L 50 35 L 60 45 L 75 45" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        <path d="M 45 45 L 60 45" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        
        {/* Middle group */}
        <circle cx="35" cy="65" r="5" fill="currentColor" />
        <path d="M 35 65 L 75 65" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        
        {/* Bottom group */}
        <circle cx="30" cy="95" r="5" fill="currentColor" />
        <circle cx="45" cy="85" r="5" fill="currentColor" />
        <path d="M 30 95 L 50 95 L 60 85 L 75 85" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        <path d="M 45 85 L 60 85" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      </svg>
    </div>
    <div className="flex flex-col justify-center items-center">
      <span className="font-sans font-bold text-2xl leading-none tracking-tight text-slate-900 dark:text-white">Curiotronics</span>
      <span className="font-sans font-bold text-sm tracking-wide text-slate-700 mt-1">Technology</span>
    </div>
  </div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Company', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Education', href: '#education' },
    { label: 'Products', href: '#products' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    {
      title: 'PCB Design',
      description: 'Professional PCB layout and design services for complex electronic systems.',
      icon: <CircuitBoard className="w-6 h-6" />,
    },
    {
      title: 'PCB Training',
      description: 'Industry-focused training programs for students and professionals.',
      icon: <GraduationCap className="w-6 h-6" />,
    },
    {
      title: 'Product Development',
      description: 'End-to-end product development from concept to manufacturing.',
      icon: <Lightbulb className="w-6 h-6" />,
    },
    {
      title: 'PCB Fabrication',
      description: 'High-quality PCB fabrication services for various applications.',
      icon: <Wrench className="w-6 h-6" />,
    },
    {
      title: 'PCB Assembly',
      description: 'Reliable PCB assembly services for prototypes and mass production.',
      icon: <Cpu className="w-6 h-6" />,
    },
    {
      title: 'Embedded Development',
      description: 'Custom embedded software and hardware development solutions.',
      icon: <Microscope className="w-6 h-6" />,
    },
  ];

  const educationPrograms = [
    {
      title: 'Student Development Program',
      description: 'Focused training to enhance practical engineering skills for students.',
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      title: 'Faculty Development Program',
      description: 'Upskilling faculty members with the latest industry trends and technologies.',
      icon: <Users className="w-5 h-5" />,
    },
    {
      title: 'Industrial Training',
      description: 'Real-world industrial exposure and hands-on training for aspiring engineers.',
      icon: <Wrench className="w-5 h-5" />,
    },
    {
      title: 'Career Guidance for Students',
      description: 'Expert mentorship to help students navigate their career paths in electronics.',
      icon: <Target className="w-5 h-5" />,
    },
  ];

  const products = [
    {
      title: 'Curiotronics Dev Board V1',
      description: 'A versatile development board for embedded systems prototyping.',
      image: 'https://picsum.photos/seed/board/600/400',
    },
    {
      title: 'Precision PCB Module',
      description: 'High-density interconnect module for industrial applications.',
      image: 'https://picsum.photos/seed/module/600/400',
    },
    {
      title: 'Smart Sensor Hub',
      description: 'Integrated sensor platform for IoT and automation projects.',
      image: 'https://picsum.photos/seed/sensor/600/400',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-brand-blue/20 selection:text-brand-blue">
      {/* Navigation */}
      <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
        <PillNav
          logo={<Logo className="h-10" />}
          logoAlt="Curiotronics Logo"
          items={navLinks}
          activeHref="#about"
          className="w-full max-w-5xl"
          ease="power2.easeOut"
          baseColor="#475569"
          pillColor="#0052FF"
          hoveredPillTextColor="#ffffff"
          pillTextColor="#0f172a"
          theme="light"
          initialLoadAnimation={true}
          isMenuOpen={mobileMenuOpen}
          onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        />
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-4 pb-6 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.label} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-slate-900 py-3 border-b border-slate-100"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-slate-50 to-slate-50"></div>
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] opacity-20 pointer-events-none">
            <svg viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="400" cy="400" r="399" stroke="currentColor" strokeWidth="2" className="text-brand-blue"/>
              <circle cx="400" cy="400" r="300" stroke="currentColor" strokeWidth="2" className="text-brand-blue" strokeDasharray="10 10"/>
              <circle cx="400" cy="400" r="200" stroke="currentColor" strokeWidth="2" className="text-brand-blue"/>
              <path d="M400 0V800M0 400H800" stroke="currentColor" strokeWidth="2" className="text-brand-blue" strokeDasharray="10 10"/>
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-brand-blue text-sm font-medium mb-6">
                  <span className="flex w-2 h-2 rounded-full bg-brand-blue animate-pulse"></span>
                  Design. Train. Build. Innovate
                </div>
                <h1 className="text-5xl lg:text-7xl font-display font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                  Curiosity <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-blue-400">powered through</span> <br/>
                  Electronics
                </h1>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
                  Curiotronics Technology is an innovative electronics solutions company specializing in PCB design, electronics manufacturing, and product development.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a 
                    href="#services"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-white bg-brand-blue hover:bg-blue-700 rounded-full transition-all shadow-lg shadow-brand-blue/30 hover:shadow-brand-blue/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue"
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                  <a 
                    href="#about"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-200"
                  >
                    <MonitorPlay className="mr-2 w-5 h-5 text-slate-400" />
                    Curiotronics Innovation
                  </a>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative lg:ml-auto"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-200/50 bg-white p-2">
                  <img 
                    src="https://picsum.photos/seed/pcb/800/600" 
                    alt="PCB Design and Engineering" 
                    className="rounded-xl w-full object-cover aspect-[4/3]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating badge */}
                  <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-brand-blue">
                      <CircuitBoard className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">High-Precision</p>
                      <p className="text-xs text-slate-500">PCB Manufacturing</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-sm font-bold tracking-widest text-brand-blue uppercase mb-3">About Us</h2>
                <h3 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-6">
                  Curiotronics Technology
                </h3>
                <div className="space-y-6 text-lg text-slate-600">
                  <p>
                    Curiotronics Technology is an innovative electronics solutions company specializing in PCB design, electronics manufacturing, and product development. We empower students and professionals through industry-focused PCB design training while delivering high-quality, reliable electronic solutions to our clients.
                  </p>
                  <p>
                    Our mission is to bridge the gap between innovation, manufacturing, and practical engineering expertise. We are dedicated to providing high-quality, reliable electronic solutions that meet the evolving needs of the industry.
                  </p>
                </div>
                
                <div className="mt-10 grid grid-cols-2 gap-8">
                  <div className="border-l-2 border-brand-blue pl-4">
                    <p className="text-4xl font-display font-bold text-slate-900 mb-1">100+</p>
                    <p className="text-sm text-slate-500 font-medium">Projects Delivered</p>
                  </div>
                  <div className="border-l-2 border-brand-blue pl-4">
                    <p className="text-4xl font-display font-bold text-slate-900 mb-1">500+</p>
                    <p className="text-sm text-slate-500 font-medium">Students Trained</p>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square rounded-full bg-blue-50 absolute -inset-4 -z-10 blur-3xl opacity-50"></div>
                <div className="grid grid-cols-2 gap-4">
                  <img src="https://picsum.photos/seed/eng1/400/500" alt="Engineering" className="rounded-2xl object-cover w-full h-full" referrerPolicy="no-referrer" />
                  <img src="https://picsum.photos/seed/eng2/400/500" alt="Manufacturing" className="rounded-2xl object-cover w-full h-full mt-8" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-sm font-bold tracking-widest text-brand-blue uppercase mb-3">Our Services</h2>
              <h3 className="text-3xl lg:text-4xl font-display font-bold text-slate-900">
                Expert Electronic Solutions
              </h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-brand-blue/20 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                  <p className="text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-24 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="space-y-6">
                  {educationPrograms.map((program, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-blue-50/50 hover:border-brand-blue/20 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-blue shrink-0">
                        {program.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-1">{program.title}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">{program.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="order-1 lg:order-2">
                <h2 className="text-sm font-bold tracking-widest text-brand-blue uppercase mb-3">Education</h2>
                <h3 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-6">
                  Empowering the <br/>Next Generation
                </h3>
                <p className="text-lg text-slate-600 mb-8">
                  We believe in sharing our expertise. Our comprehensive training programs are designed to bridge the gap between academic learning and industry requirements, preparing the next generation of electronics engineers.
                </p>
                <a 
                  href="#contact"
                  className="inline-flex items-center font-medium text-brand-blue hover:text-blue-700"
                >
                  Explore our programs
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="max-w-2xl">
                <h2 className="text-sm font-bold tracking-widest text-brand-blue uppercase mb-3">Our Products</h2>
                <h3 className="text-3xl lg:text-4xl font-display font-bold text-slate-900">
                  Innovative Hardware
                </h3>
              </div>
              <a 
                href="#contact"
                className="hidden md:inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-full transition-colors"
              >
                View Catalog
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{product.title}</h4>
                    <p className="text-slate-600 text-sm mb-4">{product.description}</p>
                    <a href="#contact" className="inline-flex items-center text-sm font-medium text-brand-blue group-hover:text-blue-700">
                      Learn more <ChevronRight className="ml-1 w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
          {/* Abstract background */}
          <div className="absolute inset-0 opacity-10">
            <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="url(#grid-pattern)" />
              <defs>
                <pattern id="grid-pattern" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
              <div className="lg:col-span-5">
                <h2 className="text-sm font-bold tracking-widest text-blue-400 uppercase mb-3">Our Mission</h2>
                <h3 className="text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
                  Engineering a <br/>
                  smarter, more <br/>
                  precise future.
                </h3>
                <p className="text-lg text-slate-400 mb-8">
                  At Curiotronics, our mission is to empower global innovation through the most precise and efficient semiconductor solutions. We don't just build chips; we build the foundations of tomorrow's technology.
                </p>
              </div>
              
              <div className="lg:col-span-6 lg:col-start-7 grid sm:grid-cols-2 gap-8">
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-6 rounded-2xl">
                  <Target className="w-8 h-8 text-blue-400 mb-4" />
                  <h4 className="text-lg font-bold mb-2">Uncompromising Precision</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    We believe that in the world of semiconductors, a single micron is the difference between failure and breakthrough.
                  </p>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-6 rounded-2xl">
                  <Zap className="w-8 h-8 text-blue-400 mb-4" />
                  <h4 className="text-lg font-bold mb-2">Relentless Innovation</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Our engineers are encouraged to question the status quo, pushing the boundaries of what silicon can achieve.
                  </p>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-6 rounded-2xl sm:col-span-2">
                  <Leaf className="w-8 h-8 text-blue-400 mb-4" />
                  <h4 className="text-lg font-bold mb-2">Ethical Engineering</h4>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
                    We aspire to lead the industry in sustainable hardware development, aiming for carbon-neutral production by 2030.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-white pt-20 pb-10 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <Logo className="mb-6" />
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                Innovative electronics solutions specializing in PCB design, manufacturing, and product development.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-brand-blue hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-brand-blue hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-brand-blue hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-brand-blue transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-brand-blue transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-brand-blue transition-colors">Services</a></li>
                <li><a href="#education" className="hover:text-brand-blue transition-colors">Education</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Solutions</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#products" className="hover:text-brand-blue transition-colors">Products</a></li>
                <li><a href="#services" className="hover:text-brand-blue transition-colors">PCB Design</a></li>
                <li><a href="#services" className="hover:text-brand-blue transition-colors">Embedded Systems</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Contact Us</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-brand-blue shrink-0" />
                  <a href="mailto:curiotronicstechnology@gmail.com" className="hover:text-brand-blue transition-colors break-all">
                    curiotronicstechnology@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brand-blue shrink-0" />
                  <a href="tel:+919944014494" className="hover:text-brand-blue transition-colors">
                    +91 99440 14494
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-brand-blue shrink-0" />
                  <a href="https://curiotronicstechnology.com" target="_blank" rel="noreferrer" className="hover:text-brand-blue transition-colors">
                    curiotronicstechnology.com
                  </a>
                </li>
              </ul>
              <div className="mt-6 flex gap-3">
                <a 
                  href="https://wa.me/919944014494" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-green-500 hover:bg-green-600 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </a>
                <a 
                  href="mailto:curiotronicstechnology@gmail.com" 
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © 2026 Curiotronics Technology. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span>Design. Train. Build. Innovate</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
