'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Menu,
  X,
  Search,
  Share2,
  Link as LinkIcon,
  Zap,
  BarChart,
  CheckCircle,
  ArrowRight,
  Send,
} from 'lucide-react';

// Navigation Component
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Process', href: '#process' },
    { label: 'Services', href: '#services' },
    { label: 'Tools', href: '#tools' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-slate-950/95 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold gradient-text"
          >
            EPIC
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-slate-300 hover:text-indigo-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden pb-4 space-y-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-4 py-2 text-slate-300 hover:text-indigo-400 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Stop Renting Clicks. Build a{' '}
              <span className="gradient-text">Digital Revenue Engine.</span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Boutique SEO, Social, and Outreach strategies designed for high-growth startups who demand data over fluff.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToContact}
                className="glow-button bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                Get Your Engine Audit
                <ArrowRight size={20} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-slate-600 hover:border-indigo-400 text-white font-bold py-4 px-8 rounded-lg transition-colors w-full sm:w-auto"
              >
                View Our Process
              </motion.button>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=600&fit=crop"
              alt="Digital marketing strategy"
              className="rounded-2xl shadow-2xl shadow-indigo-500/20"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Pain Points Section
function PainPointsSection() {
  const painPoints = [
    {
      icon: Search,
      title: 'Invisible Search Presence',
      description: 'Your competitors dominate the first page while you struggle to get found.',
    },
    {
      icon: Share2,
      title: 'Stagnant Social Growth',
      description: 'Posting content that gets lost in the algorithm noise without meaningful engagement.',
    },
    {
      icon: LinkIcon,
      title: 'Low-Quality Backlink Profiles',
      description: 'Weak domain authority holding back your SEO potential and credibility.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="section-title text-center"
        >
          Your Growth is Invisible
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="section-subtitle text-center"
        >
          You're not alone. Most high-growth startups face these exact barriers.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="card-hover bg-slate-800/50 backdrop-blur border border-slate-700 p-8 rounded-xl"
            >
              <point.icon className="text-indigo-400 mb-4" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">{point.title}</h3>
              <p className="text-slate-300">{point.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-white mb-4">The Epic Solution</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-emerald-500 mx-auto"></div>
        </motion.div>
      </div>
    </section>
  );
}

// Services Grid
function ServicesSection() {
  const services = [
    {
      icon: Search,
      title: 'Dominate Search Intent',
      subtitle: 'SEO Mastery',
      description: 'Data-driven keyword strategies and technical SEO optimizations that put you on page one and keep you there.',
      metric: 'Focus: Lifetime Value',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Share2,
      title: 'Engineered Virality',
      subtitle: 'Social Media Amplification',
      description: 'Content strategies that spark genuine engagement and build authentic communities around your brand.',
      metric: 'Focus: Engagement First',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: LinkIcon,
      title: 'Authority Architecture',
      subtitle: 'Strategic Link Building',
      description: 'Premium backlink placement and relationship building that strengthens your domain authority.',
      metric: 'Focus: Domain Strength',
      color: 'from-emerald-500 to-cyan-500',
    },
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="section-title text-center"
        >
          The Epic Services
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="section-subtitle text-center"
        >
          ROI-focused strategies built for rapid scaling
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="card-hover group relative bg-slate-800/30 border border-slate-700 p-8 rounded-2xl overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity`}
              ></div>
              <div className="relative z-10">
                <service.icon className="text-indigo-400 mb-4" size={40} />
                <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-indigo-400 font-semibold mb-4">{service.subtitle}</p>
                <p className="text-slate-300 mb-6">{service.description}</p>
                <p className="text-emerald-400 font-semibold text-sm">{service.metric}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Process Section
function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Deep-Dive Audit',
      description: 'Comprehensive analysis using Ahrefs & SEMRush',
      icon: BarChart,
    },
    {
      number: '02',
      title: 'Architecture & Blueprinting',
      description: 'Strategic roadmap built on data and insights',
      icon: Zap,
    },
    {
      number: '03',
      title: 'Aggressive Execution',
      description: 'High-velocity implementation with precision',
      icon: ArrowRight,
    },
    {
      number: '04',
      title: 'Continuous Optimization',
      description: 'Ongoing monitoring and performance scaling',
      icon: CheckCircle,
    },
  ];

  return (
    <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="section-title text-center"
        >
          The Four-Step Epic Process
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="section-subtitle text-center"
        >
          How we build trust through transparency
        </motion.p>

        {/* Desktop Stepper (Horizontal) */}
        <div className="hidden md:block">
          <div className="flex justify-between items-start mb-12">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className="w-16 h-16 rounded-full bg-indigo-600/20 border-2 border-indigo-500 flex items-center justify-center mb-4 relative"
                >
                  <step.icon className="text-indigo-400" size={32} />
                </motion.div>

                {index < steps.length - 1 && (
                  <div className="absolute w-32 h-1 bg-gradient-to-r from-indigo-600 to-transparent ml-20 -mt-8"></div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="text-center"
                >
                  <h3 className="text-lg font-bold text-white mb-2">Step {step.number}</h3>
                  <p className="font-semibold text-indigo-400 mb-2">{step.title}</p>
                  <p className="text-sm text-slate-400">{step.description}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Stepper (Vertical) */}
        <div className="md:hidden space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-indigo-600/20 border-2 border-indigo-500 flex items-center justify-center mb-2">
                  <step.icon className="text-indigo-400" size={24} />
                </div>
                {index < steps.length - 1 && <div className="w-1 h-8 bg-indigo-600/50"></div>}
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">Step {step.number}</h3>
                <p className="font-semibold text-indigo-400">{step.title}</p>
                <p className="text-slate-400">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Tech Stack / Tools Section
function ToolsSection() {
  const tools = [
    { name: 'Ahrefs', icon: '🔍' },
    { name: 'SEMRush', icon: '📊' },
    { name: 'Google Analytics 4', icon: '📈' },
    { name: 'Search Console', icon: '🔧' },
    { name: 'Meta Business Suite', icon: '📱' },
  ];

  return (
    <section id="tools" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="section-title text-center"
        >
          Our Arsenal
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="section-subtitle text-center"
        >
          Enterprise-grade tools powering every campaign
        </motion.p>

        {/* Scrolling Marquee (Desktop) */}
        <div className="hidden md:block relative overflow-hidden bg-slate-800/30 rounded-xl border border-slate-700 py-8 mb-8">
          <motion.div
            animate={{ x: ['0%', '-100%'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="flex gap-8"
          >
            {[...tools, ...tools].map((tool, index) => (
              <div
                key={index}
                className="flex-shrink-0 flex items-center gap-3 px-6 py-4 bg-slate-800/50 rounded-lg border border-slate-700"
              >
                <span className="text-2xl">{tool.icon}</span>
                <span className="text-white font-semibold whitespace-nowrap">{tool.name}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Grid (Mobile) */}
        <div className="md:hidden grid grid-cols-2 gap-4">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 border border-slate-700 p-4 rounded-lg text-center"
            >
              <span className="text-3xl block mb-2">{tool.icon}</span>
              <span className="text-white font-semibold text-sm">{tool.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Form Section
function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    bottleneck: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', budget: '', bottleneck: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="section-title text-center"
        >
          Let's Build Your Engine
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="section-subtitle text-center"
        >
          Get a custom analysis of your digital presence in 48 hours
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="bg-slate-800/50 border border-slate-700 p-8 rounded-2xl space-y-6"
        >
          <div>
            <label className="block text-white font-semibold mb-2">Your Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Company Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              placeholder="john@company.com"
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Monthly Budget</label>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              required
              className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            >
              <option value="">Select a budget range</option>
              <option value="under-5k">Under $5,000</option>
              <option value="5k-10k">$5,000 - $10,000</option>
              <option value="10k-25k">$10,000 - $25,000</option>
              <option value="25k-50k">$25,000 - $50,000</option>
              <option value="50k-plus">$50,000+</option>
            </select>
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">What's Your Biggest Bottleneck?</label>
            <textarea
              name="bottleneck"
              value={formData.bottleneck}
              onChange={handleChange}
              rows={4}
              required
              className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
              placeholder="Tell us about your biggest marketing challenge..."
            ></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full glow-button bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-all"
          >
            {submitted ? (
              <>
                <CheckCircle size={20} /> Request Sent!
              </>
            ) : (
              <>
                Send My Audit Request
                <Send size={20} />
              </>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-slate-400 mb-4">
          © 2024 Epic Digital Marketing. All rights reserved.
        </p>
        <p className="text-slate-500 text-sm">
          Built for high-growth startups that demand results.
        </p>
      </div>
    </footer>
  );
}

// Main Page Component
export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navigation />
      <HeroSection />
      <PainPointsSection />
      <ServicesSection />
      <ProcessSection />
      <ToolsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
