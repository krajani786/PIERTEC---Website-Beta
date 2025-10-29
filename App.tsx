
import React from "react";
import { Menu, X, Shield, Zap, Users, CheckCircle, Mail, Phone, Lock, Monitor, Cloud, Database, Server, Network, ArrowRight } from "./components/icons";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-200 shadow-sm">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-24">
          <a href="#" className="flex items-center">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68fa4b85dfafa98fc830956b/554fe921a_PIERTECLogo-CDW.jpg" 
              alt="PIERTEC Logo" 
              className="h-14 md:h-16 w-auto"
            />
          </a>

          <div className="hidden md:flex space-x-8 items-center">
            <a href="#services" className="text-gray-700 hover:text-[#FF7F00] transition-colors font-medium">
              Managed Services
            </a>
            <a href="#projects" className="text-gray-700 hover:text-[#FF7F00] transition-colors font-medium">
              Projects
            </a>
            <a href="#consulting" className="text-gray-700 hover:text-[#FF7F00] transition-colors font-medium">
              Consulting
            </a>
            <a href="#team" className="text-gray-700 hover:text-[#FF7F00] transition-colors font-medium">
              Our Team
            </a>
            <a 
              href="#contact" 
              className="bg-[#FF7F00] hover:bg-[#e67300] text-white px-6 py-2.5 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get in Touch
            </a>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 hover:text-[#FF7F00]"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block text-gray-700 hover:bg-gray-50 px-4 py-3 font-medium">
              Managed Services
            </a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="block text-gray-700 hover:bg-gray-50 px-4 py-3 font-medium">
              Projects
            </a>
            <a href="#consulting" onClick={() => setMobileMenuOpen(false)} className="block text-gray-700 hover:bg-gray-50 px-4 py-3 font-medium">
              Consulting
            </a>
            <a href="#team" onClick={() => setMobileMenuOpen(false)} className="block text-gray-700 hover:bg-gray-50 px-4 py-3 font-medium">
              Our Team
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block bg-[#FF7F00] text-white text-center px-4 py-3 m-4 rounded-lg font-semibold"
            >
              Get in Touch
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center py-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2940&auto=format&fit=crop" 
              alt="A diverse group of professionals working together in a modern office" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-white/80"></div>
          </div>
          
          <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-100/70 rounded-full filter blur-xl" />
          <div className="absolute -right-48 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-100/70 rounded-full filter blur-xl" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-4">
              Smarter, Lighter IT Management
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-[#FF7F00] mb-6">
              Trust is the Foundation
            </p>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Enterprise-grade IT tools and security for your SMB, without the traditional MSP overhead. 
              We provide the stack, you get the support you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#services" 
                className="bg-[#FF7F00] hover:bg-[#e67300] text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                Explore Our Services
              </a>
              <a 
                href="#contact" 
                className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-lg hover:shadow-xl"
              >
                Schedule a Call
              </a>
            </div>
          </div>
        </section>

        {/* IT Foundation Section */}
        <section className="py-20 bg-white relative dot-pattern">
          <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-white/90"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Your Proactive IT Foundation
              </h2>
              <div className="w-24 h-1 bg-[#FF7F00] mx-auto mb-6" />
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our "light-weight managed" stack keeps you secure, patched, and productive.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-[#FF7F00] transition-all shadow-md hover:shadow-xl">
                <div className="w-14 h-14 bg-[#FF7F00] rounded-lg flex items-center justify-center mb-4">
                  <Lock className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Endpoint Security</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our next-generation endpoint security goes beyond traditional antivirus. We deploy advanced threat protection and ransomware defense across all your devices, ensuring your team can work safely from anywhere.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-[#FF7F00] transition-all shadow-md hover:shadow-xl">
                <div className="w-14 h-14 bg-[#FF7F00] rounded-lg flex items-center justify-center mb-4">
                  <Monitor className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">RMM & Monitoring</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We keep a constant watch on your systems with our 24/7 remote monitoring and management (RMM) platform. This proactive approach allows us to identify and resolve potential issues before they can disrupt your business operations.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-[#FF7F00] transition-all shadow-md hover:shadow-xl">
                <div className="w-14 h-14 bg-[#FF7F00] rounded-lg flex items-center justify-center mb-4">
                  <Server className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Patch Management</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Keeping software up-to-date is critical for security and performance. Our automated patch management service ensures all your operating systems and applications are consistently updated, closing security gaps.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-[#FF7F00] transition-all shadow-md hover:shadow-xl">
                <div className="w-14 h-14 bg-[#FF7F00] rounded-lg flex items-center justify-center mb-4">
                  <Cloud className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Backup & Recovery</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Protect your critical business data with our robust cloud backup and disaster recovery solutions. In the event of data loss, we can quickly restore your information to minimize downtime and keep your business running.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-[#FF7F00] transition-all shadow-md hover:shadow-xl">
                <div className="w-14 h-14 bg-[#FF7F00] rounded-lg flex items-center justify-center mb-4">
                  <Database className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Microsoft 365</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Unlock the full potential of Microsoft 365 with our expert management services. We handle everything from security configuration and compliance to user support, ensuring your team collaborates effectively and securely.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-[#FF7F00] transition-all shadow-md hover:shadow-xl">
                <div className="w-14 h-14 bg-[#FF7F00] rounded-lg flex items-center justify-center mb-4">
                  <Network className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Network Security</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Your network is your first line of defense against cyber threats. We secure your perimeter with managed firewalls, secure VPN access, and continuous network monitoring to protect your data from unauthorized access.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Our Services
              </h2>
              <div className="w-24 h-1 bg-[#FF7F00] mx-auto mb-6" />
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive IT solutions tailored to your business needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border-2 border-gray-200 hover:border-[#FF7F00] transition-all shadow-lg hover:shadow-2xl transform hover:-translate-y-2 flex flex-col">
                <div className="w-16 h-16 bg-[#FF7F00] rounded-xl flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Managed Services</h3>
                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                  Our comprehensive IT stack provides enterprise-grade security and management tools without the enterprise price tag or complexity.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF7F00] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Complete IT Stack: RMM, Security, Backup & More</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF7F00] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Proactive Monitoring & Maintenance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF7F00] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Flexible Support When You Need It</span>
                  </li>
                </ul>
                <a 
                  href="#contact" 
                  className="flex items-center justify-center gap-2 bg-white border-2 border-[#FF7F00] text-[#FF7F00] hover:bg-[#FF7F00] hover:text-white px-6 py-3 rounded-lg font-semibold transition-all group mt-auto"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div id="projects" className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl border-2 border-[#FF7F00] shadow-xl transform md:-translate-y-2 flex flex-col">
                <div className="w-16 h-16 bg-[#FF7F00] rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">IT Projects</h3>
                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                  From office moves to cloud migrations, we execute strategic IT projects with precision and minimal disruption to your business.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF7F00] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Office Relocations & Setups</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF7F00] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Cloud Migration & Implementation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF7F00] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Infrastructure Upgrades</span>
                  </li>
                </ul>
                <a 
                  href="#contact" 
                  className="flex items-center justify-center gap-2 bg-[#FF7F00] hover:bg-[#e67300] text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl group mt-auto"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              <div id="consulting" className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border-2 border-gray-200 hover:border-[#FF7F00] transition-all shadow-lg hover:shadow-2xl transform hover:-translate-y-2 flex flex-col">
                <div className="w-16 h-16 bg-[#FF7F00] rounded-xl flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">IT Consulting</h3>
                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                  Strategic guidance to align your technology with business goals. We help you make informed decisions without the sales pressure.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF7F00] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">IT Strategy & Roadmap Planning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF7F00] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Technology Assessment & Audit</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-[#FF7F00] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Vendor Evaluation & Management</span>
                  </li>
                </ul>
                <a 
                  href="#contact" 
                  className="flex items-center justify-center gap-2 bg-white border-2 border-[#FF7F00] text-[#FF7F00] hover:bg-[#FF7F00] hover:text-white px-6 py-3 rounded-lg font-semibold transition-all group mt-auto"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-white relative grid-pattern">
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 to-white/90"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Why Choose PIERTEC?
              </h2>
              <div className="w-24 h-1 bg-[#FF7F00] mx-auto mb-6" />
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We're different from traditional MSPs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "No Bloat", desc: "Only the services you need, nothing you don't" },
                { title: "Transparent", desc: "Clear pricing and honest communication" },
                { title: "Responsive", desc: "Fast support when you actually need it" },
                { title: "Flexible", desc: "Scale up or down as your business evolves" }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all border-2 border-gray-200 hover:border-[#FF7F00]">
                  <div className="w-12 h-12 bg-[#FF7F00] rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-white">{i + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Meet Our Team
              </h2>
              <div className="w-24 h-1 bg-[#FF7F00] mx-auto mb-6" />
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Dedicated professionals committed to your IT success.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-200">
                <img 
                  src="https://via.placeholder.com/150/FF7F00/FFFFFF?text=DC" 
                  alt="Team Member Danny Coggles" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-1">Danny Coggles</h3>
                <p className="text-orange-600 font-medium mb-3">Founder & CEO</p>
                <p className="text-gray-600 text-sm">
                  With over 20 years in IT, Danny leads our strategic vision and client success.
                </p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-200">
                <img 
                  src="https://via.placeholder.com/150/FF7F00/FFFFFF?text=KP" 
                  alt="Team Member Keith Peters" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-1">Keith Peters</h3>
                <p className="text-orange-600 font-medium mb-3">Head of Technology</p>
                <p className="text-gray-600 text-sm">
                  Keith ensures our managed services run seamlessly and securely for all clients.
                </p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-200">
                <img 
                  src="https://via.placeholder.com/150/FF7F00/FFFFFF?text=N" 
                  alt="Team Member Naim" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-1">Naim</h3>
                <p className="text-orange-600 font-medium mb-3">Senior IT Consultant</p>
                <p className="text-gray-600 text-sm">
                  Naim specializes in crafting custom IT solutions and strategic roadmaps for clients.
                </p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-200">
                <img 
                  src="https://via.placeholder.com/150/FF7F00/FFFFFF?text=C" 
                  alt="Team Member Chad" 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-1">Chad</h3>
                <p className="text-orange-600 font-medium mb-3">Client Success Manager</p>
                <p className="text-gray-600 text-sm">
                  Chad is the primary point of contact, ensuring clients receive responsive support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-[#FF7F00] to-[#FF9933]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your IT?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help your business thrive with smarter IT management
            </p>
            <a 
              href="#contact" 
              className="inline-block bg-white hover:bg-gray-100 text-[#FF7F00] px-10 py-4 rounded-lg text-lg font-bold transition-all shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
            >
              Schedule Your Free Consultation
            </a>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Get in Touch
              </h2>
              <div className="w-24 h-1 bg-[#FF7F00] mx-auto mb-6" />
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Ready to start the conversation? We're here to help.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FF7F00] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
                    <p className="text-gray-600">info@piertec.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FF7F00] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
                    <p className="text-gray-600">(555) 123-4567</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-orange-50 p-8 rounded-2xl border-2 border-gray-200">
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                    <input 
                      id="name"
                      type="text" 
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF7F00] focus:ring-2 focus:ring-[#FF7F00]/20 outline-none transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input 
                      id="email"
                      type="email" 
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF7F00] focus:ring-2 focus:ring-[#FF7F00]/20 outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                    <textarea 
                      id="message"
                      rows={4} 
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF7F00] focus:ring-2 focus:ring-[#FF7F00]/20 outline-none transition-all resize-none"
                      placeholder="Tell us about your IT needs..."
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-[#FF7F00] hover:bg-[#e67300] text-white px-6 py-4 rounded-lg font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-100 to-gray-200 border-t-2 border-gray-300 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68fa4b85dfafa98fc830956b/554fe921a_PIERTECLogo-CDW.jpg" 
                alt="PIERTEC" 
                className="h-12 w-auto"
              />
            </div>
            <p className="text-gray-600 text-sm font-medium">
              © {new Date().getFullYear()} PIERTEC. All rights reserved. Trust is the Foundation.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-600 hover:text-[#FF7F00] transition-colors font-medium">Privacy</a>
              <a href="#" className="text-gray-600 hover:text-[#FF7F00] transition-colors font-medium">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
