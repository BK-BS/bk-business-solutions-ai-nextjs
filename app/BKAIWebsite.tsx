'use client'

import React, { useState } from 'react';
import {
  ChevronRight, ChevronDown, Zap, Bot, FileText, Users, ArrowRight,
  Check, Globe, Mail, Phone, Menu, X, Play, Star, Quote,
  Linkedin, Twitter, Github, ExternalLink, Clock, Calendar,
  Building, Cpu, Workflow, MessageSquare, BarChart3, Shield,
  Sparkles, Target, TrendingUp, Layers, Code, Database,
  LucideIcon
} from 'lucide-react';

// ============================================
// TYPES
// ============================================

type Lang = 'nl' | 'en';

interface LanguageToggleProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

interface NavigationProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features?: string[];
}

interface CaseCardProps {
  title: string;
  client: string;
  category: string;
  image?: string;
  results?: { value: string; label: string }[];
}

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
}

interface LangProps {
  lang: Lang;
}

// ============================================
// COMPONENTS
// ============================================

// Language Toggle Component
const LanguageToggle = ({ lang, setLang }: LanguageToggleProps) => (
  <button 
    onClick={() => setLang(lang === 'nl' ? 'en' : 'nl')}
    className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
  >
    <Globe size={14} />
    <span className="uppercase font-medium">{lang}</span>
  </button>
);

// Navigation Component
const Navigation = ({ lang, setLang, currentPage, setCurrentPage }: NavigationProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = {
    nl: ['Diensten', 'Cases', 'Blog', 'Over ons', 'Contact'],
    en: ['Services', 'Cases', 'Blog', 'About', 'Contact']
  };

  const pages = ['services', 'cases', 'blog', 'about', 'contact'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-gray-800/50">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <Zap className="text-white" size={18} />
            </div>
            <div>
              <span className="font-bold text-white text-lg">BK</span>
              <span className="font-bold text-violet-400 text-lg">.ai</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems[lang].map((item, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(pages[i])}
                className={`text-sm transition-colors ${
                  currentPage === pages[i] 
                    ? 'text-white' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            <LanguageToggle lang={lang} setLang={setLang} />
            <button className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2">
              {lang === 'nl' ? 'Start nu' : 'Get started'} 
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2">
            {navItems[lang].map((item, i) => (
              <button
                key={i}
                onClick={() => {
                  setCurrentPage(pages[i]);
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left py-3 text-gray-300 hover:text-white"
              >
                {item}
              </button>
            ))}
            <div className="pt-4 flex items-center gap-4">
              <LanguageToggle lang={lang} setLang={setLang} />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// Section Title Component
const SectionTitle = ({ badge, title, subtitle, center = true }: SectionTitleProps) => (
  <div className={`mb-12 ${center ? 'text-center' : ''}`}>
    {badge && (
      <div className={`inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/30 text-violet-400 px-4 py-1.5 rounded-full text-sm mb-4`}>
        <Sparkles size={14} />
        {badge}
      </div>
    )}
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
    {subtitle && (
      <p className={`text-gray-400 ${center ? 'max-w-2xl mx-auto' : ''}`}>{subtitle}</p>
    )}
  </div>
);

// Service Card Component
const ServiceCard = ({ icon: Icon, title, description, features }: ServiceCardProps) => (
  <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-violet-500/50 transition-all group hover:bg-gray-900/80">
    <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-violet-500/20 transition-colors">
      <Icon className="text-violet-400" size={24} />
    </div>
    <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{description}</p>
    {features && (
      <ul className="space-y-2">
        {features.map((feature, i) => (
          <li key={i} className="text-sm text-gray-500 flex items-center gap-2">
            <Check size={14} className="text-violet-400" />
            {feature}
          </li>
        ))}
      </ul>
    )}
  </div>
);

// Case Card Component
const CaseCard = ({ title, client, category, results }: CaseCardProps) => (
  <div className="group cursor-pointer">
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-violet-500/50 transition-all">
      {/* Image placeholder */}
      <div className="h-48 bg-gradient-to-br from-violet-900/30 to-fuchsia-900/30 flex items-center justify-center">
        <div className="w-16 h-16 bg-violet-500/20 rounded-xl flex items-center justify-center">
          <Layers className="text-violet-400" size={32} />
        </div>
      </div>
      <div className="p-6">
        <div className="text-violet-400 text-xs font-medium uppercase tracking-wider mb-2">{category}</div>
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-violet-400 transition-colors">{title}</h3>
        <p className="text-gray-500 text-sm mb-4">{client}</p>
        {results && (
          <div className="flex gap-4">
            {results.map((result, i) => (
              <div key={i} className="text-center">
                <div className="text-xl font-bold text-violet-400">{result.value}</div>
                <div className="text-xs text-gray-500">{result.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);

// Blog Card Component
const BlogCard = ({ title, excerpt, readTime, category }: BlogCardProps) => (
  <div className="group cursor-pointer">
    <div className="bg-gray-900/50 rounded-xl border border-gray-800 hover:border-violet-500/50 transition-all overflow-hidden">
      <div className="h-40 bg-gradient-to-br from-violet-900/20 to-fuchsia-900/20"></div>
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="text-violet-400 font-medium">{category}</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Clock size={12} /> {readTime}</span>
        </div>
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-violet-400 transition-colors">{title}</h3>
        <p className="text-gray-400 text-sm line-clamp-2">{excerpt}</p>
      </div>
    </div>
  </div>
);

// Testimonial Card Component
const TestimonialCard = ({ quote, author, role, company }: TestimonialCardProps) => (
  <div className="bg-gray-900/50 p-8 rounded-xl border border-gray-800">
    <Quote className="text-violet-500/30 mb-4" size={32} />
    <p className="text-gray-300 mb-6 leading-relaxed">{quote}</p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-full"></div>
      <div>
        <div className="text-white font-medium">{author}</div>
        <div className="text-gray-500 text-sm">{role}, {company}</div>
      </div>
    </div>
  </div>
);

// Footer Component
const Footer = ({ lang }: LangProps) => {
  const content = {
    nl: {
      tagline: 'AI & Automatisering voor het MKB',
      services: 'Diensten',
      company: 'Bedrijf',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Voorwaarden',
      rights: 'Alle rechten voorbehouden'
    },
    en: {
      tagline: 'AI & Automation for SMBs',
      services: 'Services',
      company: 'Company',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
      rights: 'All rights reserved'
    }
  };

  const t = content[lang];

  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
                <Zap className="text-white" size={18} />
              </div>
              <div>
                <span className="font-bold text-white text-lg">BK</span>
                <span className="font-bold text-violet-400 text-lg">.ai</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm mb-6">{t.tagline}</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-500 hover:text-violet-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-violet-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-violet-400 transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.services}</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-violet-400 transition-colors">Workflow Automation</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Invoice Processing</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">AI Integrations</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Custom Solutions</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.company}</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-violet-400 transition-colors">About</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Cases</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.contact}</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-violet-400" />
                info@bk-ai.nl
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-violet-400" />
                +31 20 123 4567
              </li>
              <li className="flex items-center gap-2">
                <Building size={14} className="text-violet-400" />
                Amsterdam, NL
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 BK.ai. {t.rights}.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-violet-400 transition-colors">{t.privacy}</a>
            <a href="#" className="hover:text-violet-400 transition-colors">{t.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================
// PAGES
// ============================================

// HOME PAGE
const HomePage = ({ lang }: LangProps) => {
  const content = {
    nl: {
      badge: 'AI-Powered Business Solutions',
      heroTitle1: 'Supercharge your business',
      heroTitle2: 'with intelligent automation',
      heroSubtitle: 'Wij bouwen custom AI-workflows die 20+ uur per week besparen. Van factuurverwerking tot klantenservice — volledig geautomatiseerd.',
      cta1: 'Plan een demo',
      cta2: 'Bekijk cases',
      statsTitle: 'Resultaten die tellen',
      servicesTitle: 'Wat wij bouwen',
      servicesSubtitle: 'Praktische AI-oplossingen die direct waarde toevoegen aan uw bedrijf',
      processTitle: 'Hoe wij werken',
      processSubtitle: 'Van idee naar implementatie in 4 weken',
      casesTitle: 'Recent werk',
      casesSubtitle: 'Bekijk hoe wij bedrijven helpen automatiseren',
      testimonialsTitle: 'Wat klanten zeggen',
      blogTitle: 'Laatste artikelen',
      ctaTitle: 'Klaar om te automatiseren?',
      ctaSubtitle: 'Plan een vrijblijvend gesprek en ontdek hoe AI uw bedrijf kan versnellen.',
      ctaButton: 'Plan een gesprek'
    },
    en: {
      badge: 'AI-Powered Business Solutions',
      heroTitle1: 'Supercharge your business',
      heroTitle2: 'with intelligent automation',
      heroSubtitle: 'We build custom AI workflows that save 20+ hours per week. From invoice processing to customer support — fully automated.',
      cta1: 'Book a demo',
      cta2: 'View cases',
      statsTitle: 'Results that matter',
      servicesTitle: 'What we build',
      servicesSubtitle: 'Practical AI solutions that add immediate value to your business',
      processTitle: 'How we work',
      processSubtitle: 'From idea to implementation in 4 weeks',
      casesTitle: 'Recent work',
      casesSubtitle: 'See how we help businesses automate',
      testimonialsTitle: 'What clients say',
      blogTitle: 'Latest articles',
      ctaTitle: 'Ready to automate?',
      ctaSubtitle: 'Schedule a free consultation and discover how AI can accelerate your business.',
      ctaButton: 'Schedule a call'
    }
  };

  const t = content[lang];

  const services = [
    {
      icon: Workflow,
      title: lang === 'nl' ? 'Workflow Automatisering' : 'Workflow Automation',
      description: lang === 'nl' 
        ? 'Verbind al uw tools met N8n of Make. Elimineer handmatig werk en verminder fouten.'
        : 'Connect all your tools with N8n or Make. Eliminate manual work and reduce errors.',
      features: ['API integrations', 'Automated triggers', 'Custom workflows']
    },
    {
      icon: FileText,
      title: lang === 'nl' ? 'Factuur Processing' : 'Invoice Processing',
      description: lang === 'nl'
        ? 'AI-gestuurde verwerking van facturen met UBL parsing en slimme validatie.'
        : 'AI-driven invoice processing with UBL parsing and smart validation.',
      features: ['Email monitoring', 'Data extraction', 'Human-in-the-loop']
    },
    {
      icon: Bot,
      title: 'AI Assistants',
      description: lang === 'nl'
        ? 'Custom ChatGPT of Claude integraties voor klantenservice en intern gebruik.'
        : 'Custom ChatGPT or Claude integrations for customer service and internal use.',
      features: ['Knowledge base AI', 'Chatbots', 'Document analysis']
    },
    {
      icon: Database,
      title: 'Data Pipelines',
      description: lang === 'nl'
        ? 'Geautomatiseerde data flows tussen systemen met real-time synchronisatie.'
        : 'Automated data flows between systems with real-time synchronization.',
      features: ['ETL processes', 'Data validation', 'Reporting automation']
    },
    {
      icon: MessageSquare,
      title: lang === 'nl' ? 'Klantenservice AI' : 'Customer Service AI',
      description: lang === 'nl'
        ? 'Intelligente chatbots die 80% van vragen automatisch beantwoorden.'
        : 'Intelligent chatbots that automatically answer 80% of questions.',
      features: ['Multi-channel', '24/7 availability', 'Seamless handoff']
    },
    {
      icon: BarChart3,
      title: lang === 'nl' ? 'Analytics & Reporting' : 'Analytics & Reporting',
      description: lang === 'nl'
        ? 'Geautomatiseerde rapportages en dashboards met AI-gegenereerde insights.'
        : 'Automated reports and dashboards with AI-generated insights.',
      features: ['Custom dashboards', 'Scheduled reports', 'Trend analysis']
    }
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Discovery',
      description: lang === 'nl' 
        ? 'We analyseren uw processen en identificeren automatiseringskansen'
        : 'We analyze your processes and identify automation opportunities'
    },
    {
      number: '02',
      title: 'Design',
      description: lang === 'nl'
        ? 'We ontwerpen de optimale workflow en selecteren de juiste tools'
        : 'We design the optimal workflow and select the right tools'
    },
    {
      number: '03',
      title: 'Build',
      description: lang === 'nl'
        ? 'We bouwen en testen de automatisering met uw team'
        : 'We build and test the automation with your team'
    },
    {
      number: '04',
      title: 'Launch',
      description: lang === 'nl'
        ? 'We lanceren, monitoren en optimaliseren continu'
        : 'We launch, monitor, and continuously optimize'
    }
  ];

  const cases = [
    {
      title: lang === 'nl' ? 'Factuurverwerking Geautomatiseerd' : 'Invoice Processing Automated',
      client: 'E-commerce Startup',
      category: 'Automation',
      results: [
        { value: '85%', label: lang === 'nl' ? 'Tijdsbesparing' : 'Time saved' },
        { value: '€40K', label: lang === 'nl' ? 'Jaarlijks bespaard' : 'Saved yearly' }
      ]
    },
    {
      title: lang === 'nl' ? 'AI Klantenservice Bot' : 'AI Customer Service Bot',
      client: 'SaaS Platform',
      category: 'AI Integration',
      results: [
        { value: '80%', label: lang === 'nl' ? 'Auto-resolved' : 'Auto-resolved' },
        { value: '24/7', label: lang === 'nl' ? 'Beschikbaar' : 'Available' }
      ]
    },
    {
      title: lang === 'nl' ? 'Sales Pipeline Automation' : 'Sales Pipeline Automation',
      client: 'B2B Agency',
      category: 'Workflow',
      results: [
        { value: '3x', label: lang === 'nl' ? 'Meer leads' : 'More leads' },
        { value: '20h', label: lang === 'nl' ? 'Per week bespaard' : 'Saved weekly' }
      ]
    }
  ];

  return (
    <div className="bg-gray-950">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-3xl"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDIwMjAiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRoLTJ2LTJoMnYyem0wLTRoLTJ2LTJoMnYyem0tNC00aC0ydi0yaDJ2MnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/30 text-violet-400 px-4 py-2 rounded-full text-sm mb-8">
            <span className="w-2 h-2 bg-violet-500 rounded-full animate-pulse"></span>
            {t.badge}
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            {t.heroTitle1}
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
              {t.heroTitle2}
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t.heroSubtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
              {t.cta1} <ArrowRight size={18} />
            </button>
            <button className="w-full sm:w-auto text-white px-8 py-4 rounded-xl border border-gray-700 hover:border-gray-500 transition-colors flex items-center justify-center gap-2">
              <Play size={18} /> {t.cta2}
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-16 pt-16 border-t border-gray-800">
            <p className="text-gray-500 text-sm mb-6">Trusted by innovative companies</p>
            <div className="flex items-center justify-center gap-12 opacity-50">
              {['TechCorp', 'StartupNL', 'ScaleUp', 'InnovateBV'].map((name, i) => (
                <span key={i} className="text-gray-400 font-medium">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-gray-800 bg-gray-900/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '40%', label: lang === 'nl' ? 'Kostenbesparing' : 'Cost reduction' },
              { value: '20h+', label: lang === 'nl' ? 'Per week bespaard' : 'Saved weekly' },
              { value: '99%', label: lang === 'nl' ? 'Nauwkeurigheid' : 'Accuracy' },
              { value: '4 wk', label: lang === 'nl' ? 'Time to launch' : 'Time to launch' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle 
            badge={lang === 'nl' ? 'Onze diensten' : 'Our services'}
            title={t.servicesTitle}
            subtitle={t.servicesSubtitle}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={i} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle 
            badge={lang === 'nl' ? 'Ons proces' : 'Our process'}
            title={t.processTitle}
            subtitle={t.processSubtitle}
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <div key={i} className="relative">
                <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 h-full">
                  <div className="text-5xl font-bold text-violet-500/20 mb-4">{step.number}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.description}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-gray-700">
                    <ChevronRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle 
            badge="Portfolio"
            title={t.casesTitle}
            subtitle={t.casesSubtitle}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cases.map((caseItem, i) => (
              <CaseCard key={i} {...caseItem} />
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="text-violet-400 hover:text-violet-300 font-medium flex items-center gap-2 mx-auto">
              {lang === 'nl' ? 'Bekijk alle cases' : 'View all cases'} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle 
            title={t.testimonialsTitle}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TestimonialCard 
              quote={lang === 'nl' 
                ? "BK.ai heeft onze factuurverwerking volledig getransformeerd. Wat voorheen 2 dagen per week kostte, gebeurt nu automatisch."
                : "BK.ai completely transformed our invoice processing. What used to take 2 days per week now happens automatically."
              }
              author="Jan de Vries"
              role="CEO"
              company="TechStartup BV"
            />
            <TestimonialCard 
              quote={lang === 'nl'
                ? "De AI-chatbot die ze voor ons hebben gebouwd beantwoordt 80% van onze klantvragen automatisch. Fantastische ROI."
                : "The AI chatbot they built for us automatically answers 80% of our customer questions. Fantastic ROI."
              }
              author="Maria Santos"
              role="Operations Manager"
              company="ScaleUp NL"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-gradient-to-br from-violet-900/50 to-fuchsia-900/50 rounded-2xl p-12 border border-violet-500/20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t.ctaTitle}
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              {t.ctaSubtitle}
            </p>
            <button className="bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
              {t.ctaButton} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

// SERVICES PAGE
const ServicesPage = ({ lang }: LangProps) => {
  const services = [
    {
      icon: Workflow,
      title: 'Workflow Automation',
      description: lang === 'nl' 
        ? 'Automatiseer repetitieve taken en verbind al uw business tools. Wij bouwen custom workflows met N8n, Make (Zapier) en custom API integraties.'
        : 'Automate repetitive tasks and connect all your business tools. We build custom workflows with N8n, Make (Zapier) and custom API integrations.',
      features: ['N8n & Make workflows', 'API integrations', 'Custom triggers', 'Error handling', 'Monitoring & alerts'],
      benefits: lang === 'nl' ? 'Bespaar 10+ uur per week' : 'Save 10+ hours per week'
    },
    {
      icon: FileText,
      title: 'Invoice Processing',
      description: lang === 'nl'
        ? 'AI-gestuurde factuurverwerking met automatische data extractie, validatie en boekhouding integratie. Inclusief human-in-the-loop voor edge cases.'
        : 'AI-driven invoice processing with automatic data extraction, validation and accounting integration. Includes human-in-the-loop for edge cases.',
      features: ['Email ingestion', 'AI data extraction', 'UBL parsing', 'Validation rules', 'ERP integration'],
      benefits: lang === 'nl' ? '85% snellere verwerking' : '85% faster processing'
    },
    {
      icon: Bot,
      title: 'AI Assistants & Chatbots',
      description: lang === 'nl'
        ? 'Custom AI assistenten getraind op uw bedrijfsdata. Van klantenservice bots tot interne kennisbank assistenten.'
        : 'Custom AI assistants trained on your company data. From customer service bots to internal knowledge base assistants.',
      features: ['Custom training', 'Multi-channel deployment', 'Human handoff', 'Analytics dashboard', 'Continuous learning'],
      benefits: lang === 'nl' ? '24/7 beschikbaarheid' : '24/7 availability'
    },
    {
      icon: Code,
      title: 'Custom AI Solutions',
      description: lang === 'nl'
        ? 'Op maat gemaakte AI-oplossingen voor complexe business challenges. Van document analyse tot predictive analytics.'
        : 'Tailor-made AI solutions for complex business challenges. From document analysis to predictive analytics.',
      features: ['Custom development', 'ML model training', 'Data pipelines', 'Cloud deployment', 'Ongoing support'],
      benefits: lang === 'nl' ? 'Op maat voor uw business' : 'Tailored to your business'
    }
  ];

  return (
    <div className="bg-gray-950 pt-24">
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle 
            badge={lang === 'nl' ? 'Onze diensten' : 'Our services'}
            title={lang === 'nl' ? 'Wat wij voor u kunnen betekenen' : 'What we can do for you'}
            subtitle={lang === 'nl' 
              ? 'Van workflow automatisering tot custom AI-oplossingen — wij helpen u tijd en geld besparen.'
              : 'From workflow automation to custom AI solutions — we help you save time and money.'
            }
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <div key={i} className="bg-gray-900/50 rounded-xl border border-gray-800 overflow-hidden hover:border-violet-500/50 transition-all group">
                <div className="p-8">
                  <div className="flex items-start gap-5 mb-5">
                    <div className="w-14 h-14 bg-violet-500/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-violet-500/20 transition-colors">
                      <service.icon className="text-violet-400" size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{service.title}</h3>
                      <span className="text-violet-400 text-sm font-medium">{service.benefits}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feature, j) => (
                      <span key={j} className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <button className="text-violet-400 hover:text-violet-300 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    {lang === 'nl' ? 'Meer informatie' : 'Learn more'} <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process mini section */}
      <section className="py-16 border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold text-white mb-8">
            {lang === 'nl' ? 'Hoe werkt het?' : 'How does it work?'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                step: '01', 
                title: lang === 'nl' ? 'Gesprek' : 'Discovery',
                desc: lang === 'nl' ? 'We bespreken uw wensen en uitdagingen' : 'We discuss your needs and challenges'
              },
              { 
                step: '02', 
                title: lang === 'nl' ? 'Voorstel' : 'Proposal',
                desc: lang === 'nl' ? 'U ontvangt een plan op maat' : 'You receive a tailored plan'
              },
              { 
                step: '03', 
                title: lang === 'nl' ? 'Realisatie' : 'Delivery',
                desc: lang === 'nl' ? 'Wij bouwen en implementeren' : 'We build and implement'
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-bold text-violet-500/30 mb-2">{item.step}</div>
                <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-gradient-to-br from-violet-900/50 to-fuchsia-900/50 rounded-2xl p-12 border border-violet-500/20">
            <h2 className="text-3xl font-bold text-white mb-4">
              {lang === 'nl' ? 'Benieuwd wat wij voor u kunnen doen?' : 'Curious what we can do for you?'}
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              {lang === 'nl' 
                ? 'Plan een vrijblijvend adviesgesprek. We bespreken uw situatie en denken mee over de beste aanpak.'
                : 'Schedule a free consultation. We\'ll discuss your situation and help determine the best approach.'
              }
            </p>
            <button className="bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
              {lang === 'nl' ? 'Plan een gesprek' : 'Schedule a call'} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

// CASES PAGE
const CasesPage = ({ lang }: LangProps) => {
  const cases = [
    {
      title: lang === 'nl' ? 'Geautomatiseerde Factuurverwerking' : 'Automated Invoice Processing',
      client: 'E-commerce Scale-up',
      category: 'Invoice Processing',
      description: lang === 'nl'
        ? 'Een snelgroeiende e-commerce onderneming verwerkte handmatig 500+ facturen per maand. We bouwden een volledig geautomatiseerde pipeline met AI data extractie.'
        : 'A fast-growing e-commerce company was manually processing 500+ invoices per month. We built a fully automated pipeline with AI data extraction.',
      results: [
        { value: '85%', label: lang === 'nl' ? 'Tijdsbesparing' : 'Time saved' },
        { value: '€40K', label: lang === 'nl' ? 'Jaarlijkse besparing' : 'Yearly savings' },
        { value: '99%', label: lang === 'nl' ? 'Nauwkeurigheid' : 'Accuracy' }
      ],
      tools: ['N8n', 'OpenAI', 'Google Sheets', 'Email']
    },
    {
      title: lang === 'nl' ? 'AI Klantenservice Chatbot' : 'AI Customer Service Chatbot',
      client: 'SaaS Platform',
      category: 'AI Chatbot',
      description: lang === 'nl'
        ? 'Een B2B SaaS platform kreeg 200+ support tickets per dag. We implementeerden een AI chatbot die 80% van de vragen automatisch beantwoordt.'
        : 'A B2B SaaS platform received 200+ support tickets daily. We implemented an AI chatbot that automatically answers 80% of questions.',
      results: [
        { value: '80%', label: lang === 'nl' ? 'Auto-resolved' : 'Auto-resolved' },
        { value: '24/7', label: lang === 'nl' ? 'Beschikbaarheid' : 'Availability' },
        { value: '4.8', label: lang === 'nl' ? 'Klantscore' : 'CSAT score' }
      ],
      tools: ['Claude AI', 'Intercom', 'Notion', 'N8n']
    },
    {
      title: lang === 'nl' ? 'Sales Pipeline Automatisering' : 'Sales Pipeline Automation',
      client: 'B2B Marketing Agency',
      category: 'Workflow Automation',
      description: lang === 'nl'
        ? 'Een marketing agency besteedde 20+ uur per week aan lead kwalificatie en follow-ups. We automatiseerden de complete sales pipeline.'
        : 'A marketing agency spent 20+ hours weekly on lead qualification and follow-ups. We automated the complete sales pipeline.',
      results: [
        { value: '3x', label: lang === 'nl' ? 'Meer conversies' : 'More conversions' },
        { value: '20h', label: lang === 'nl' ? 'Per week bespaard' : 'Saved weekly' },
        { value: '€25K', label: 'Pipeline value' }
      ],
      tools: ['Make', 'HubSpot', 'LinkedIn', 'Gmail']
    }
  ];

  return (
    <div className="bg-gray-950 pt-24">
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle 
            badge="Portfolio"
            title={lang === 'nl' ? 'Onze projecten' : 'Our projects'}
            subtitle={lang === 'nl'
              ? 'Bekijk hoe wij bedrijven helpen tijd en geld te besparen met slimme automatisering.'
              : 'See how we help businesses save time and money with smart automation.'
            }
          />
          
          <div className="space-y-12">
            {cases.map((caseItem, i) => (
              <div key={i} className="bg-gray-900/50 rounded-xl border border-gray-800 overflow-hidden">
                <div className="grid md:grid-cols-2">
                  {/* Image */}
                  <div className="h-64 md:h-auto bg-gradient-to-br from-violet-900/30 to-fuchsia-900/30 flex items-center justify-center">
                    <div className="w-20 h-20 bg-violet-500/20 rounded-xl flex items-center justify-center">
                      <Layers className="text-violet-400" size={40} />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-8">
                    <div className="text-violet-400 text-sm font-medium uppercase tracking-wider mb-2">
                      {caseItem.category}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{caseItem.title}</h3>
                    <p className="text-gray-500 mb-4">{caseItem.client}</p>
                    <p className="text-gray-400 mb-6">{caseItem.description}</p>
                    
                    {/* Results */}
                    <div className="flex gap-6 mb-6">
                      {caseItem.results.map((result, j) => (
                        <div key={j}>
                          <div className="text-2xl font-bold text-violet-400">{result.value}</div>
                          <div className="text-xs text-gray-500">{result.label}</div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Tools */}
                    <div className="flex flex-wrap gap-2">
                      {caseItem.tools.map((tool, j) => (
                        <span key={j} className="bg-gray-800 text-gray-400 px-3 py-1 rounded-full text-xs">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// BLOG PAGE
const BlogPage = ({ lang }: LangProps) => {
  const posts = [
    {
      title: lang === 'nl' ? '5 Manieren om Factuurverwerking te Automatiseren' : '5 Ways to Automate Invoice Processing',
      excerpt: lang === 'nl'
        ? 'Ontdek hoe AI en automatisering uw factuurverwerking kunnen transformeren en 80% tijd kunnen besparen.'
        : 'Discover how AI and automation can transform your invoice processing and save 80% of time.',
      date: '2025-01-02',
      readTime: '5 min',
      category: 'Automation'
    },
    {
      title: lang === 'nl' ? 'N8n vs Make: Welke Tool Past Bij U?' : 'N8n vs Make: Which Tool is Right for You?',
      excerpt: lang === 'nl'
        ? 'Een uitgebreide vergelijking van de twee populairste workflow automation tools voor het MKB.'
        : 'A comprehensive comparison of the two most popular workflow automation tools for SMBs.',
      date: '2024-12-28',
      readTime: '8 min',
      category: 'Tools'
    },
    {
      title: lang === 'nl' ? 'AI Chatbots voor Klantenservice: Complete Gids' : 'AI Chatbots for Customer Service: Complete Guide',
      excerpt: lang === 'nl'
        ? 'Leer hoe u een AI chatbot implementeert die 80% van klantvragen automatisch beantwoordt.'
        : 'Learn how to implement an AI chatbot that automatically answers 80% of customer questions.',
      date: '2024-12-20',
      readTime: '10 min',
      category: 'AI'
    },
    {
      title: lang === 'nl' ? 'ROI van Automatisering: Hoe Bereken Je Het?' : 'ROI of Automation: How to Calculate It?',
      excerpt: lang === 'nl'
        ? 'Een praktische gids voor het berekenen van de return on investment van automatiseringsprojecten.'
        : 'A practical guide to calculating the return on investment of automation projects.',
      date: '2024-12-15',
      readTime: '6 min',
      category: 'Business'
    },
    {
      title: lang === 'nl' ? 'De Toekomst van AI in het MKB' : 'The Future of AI in SMBs',
      excerpt: lang === 'nl'
        ? 'Welke AI-trends zijn relevant voor het MKB en hoe kun je er nu al van profiteren?'
        : 'Which AI trends are relevant for SMBs and how can you benefit from them now?',
      date: '2024-12-10',
      readTime: '7 min',
      category: 'Trends'
    },
    {
      title: lang === 'nl' ? 'Integreer ChatGPT in Uw Workflow' : 'Integrate ChatGPT into Your Workflow',
      excerpt: lang === 'nl'
        ? 'Stap-voor-stap handleiding voor het integreren van ChatGPT in uw dagelijkse werkprocessen.'
        : 'Step-by-step guide to integrating ChatGPT into your daily work processes.',
      date: '2024-12-05',
      readTime: '9 min',
      category: 'Tutorial'
    }
  ];

  return (
    <div className="bg-gray-950 pt-24">
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle 
            badge="Blog"
            title={lang === 'nl' ? 'Artikelen & Inzichten' : 'Articles & Insights'}
            subtitle={lang === 'nl'
              ? 'Praktische tips en inzichten over AI, automatisering en productiviteit.'
              : 'Practical tips and insights about AI, automation and productivity.'
            }
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <BlogCard key={i} {...post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ABOUT PAGE
const AboutPage = ({ lang }: LangProps) => {
  return (
    <div className="bg-gray-950 pt-24">
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <SectionTitle 
            badge={lang === 'nl' ? 'Over ons' : 'About us'}
            title={lang === 'nl' ? 'Wie wij zijn' : 'Who we are'}
          />
          
          <div className="prose prose-invert prose-lg max-w-none">
            <div className="bg-gray-900/50 rounded-xl border border-gray-800 p-8 md:p-12 mb-12">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                {lang === 'nl'
                  ? 'BK.ai is een AI consultancy gericht op het MKB. Wij helpen bedrijven tijd en geld te besparen door slimme automatisering en AI-integraties.'
                  : 'BK.ai is an AI consultancy focused on SMBs. We help businesses save time and money through smart automation and AI integrations.'
                }
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                {lang === 'nl'
                  ? 'Met jarenlange ervaring in software development en een passie voor efficiëntie, bouwen we oplossingen die direct resultaat opleveren. Van factuurverwerking tot klantenservice — wij automatiseren wat geautomatiseerd kan worden.'
                  : 'With years of experience in software development and a passion for efficiency, we build solutions that deliver immediate results. From invoice processing to customer service — we automate what can be automated.'
                }
              </p>
              <p className="text-gray-400 leading-relaxed">
                {lang === 'nl'
                  ? 'Gevestigd in Amsterdam, werken we met klanten door heel Nederland en Europa.'
                  : 'Based in Amsterdam, we work with clients throughout the Netherlands and Europe.'
                }
              </p>
            </div>

            {/* Values */}
            <h3 className="text-2xl font-bold text-white mb-6">
              {lang === 'nl' ? 'Onze waarden' : 'Our values'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Target,
                  title: lang === 'nl' ? 'Resultaatgericht' : 'Results-driven',
                  description: lang === 'nl' 
                    ? 'We focussen op meetbare resultaten en ROI'
                    : 'We focus on measurable results and ROI'
                },
                {
                  icon: Shield,
                  title: lang === 'nl' ? 'Betrouwbaar' : 'Reliable',
                  description: lang === 'nl'
                    ? 'Transparante communicatie en realistische verwachtingen'
                    : 'Transparent communication and realistic expectations'
                },
                {
                  icon: TrendingUp,
                  title: lang === 'nl' ? 'Innovatief' : 'Innovative',
                  description: lang === 'nl'
                    ? 'We blijven voorop lopen met de nieuwste AI-technologie'
                    : 'We stay ahead with the latest AI technology'
                }
              ].map((value, i) => (
                <div key={i} className="bg-gray-900/50 p-6 rounded-xl border border-gray-800">
                  <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center mb-4">
                    <value.icon className="text-violet-400" size={24} />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">{value.title}</h4>
                  <p className="text-gray-400 text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// CONTACT PAGE
const ContactPage = ({ lang }: LangProps) => {
  return (
    <div className="bg-gray-950 pt-24">
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle 
            badge="Contact"
            title={lang === 'nl' ? 'Neem contact op' : 'Get in touch'}
            subtitle={lang === 'nl'
              ? 'Klaar om te automatiseren? Plan een vrijblijvend gesprek.'
              : 'Ready to automate? Schedule a free consultation.'
            }
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gray-900/50 rounded-xl border border-gray-800 p-8">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    {lang === 'nl' ? 'Naam' : 'Name'}
                  </label>
                  <input 
                    type="text"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                    placeholder={lang === 'nl' ? 'Uw naam' : 'Your name'}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input 
                    type="email"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    {lang === 'nl' ? 'Bedrijf' : 'Company'}
                  </label>
                  <input 
                    type="text"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                    placeholder={lang === 'nl' ? 'Uw bedrijf' : 'Your company'}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    {lang === 'nl' ? 'Bericht' : 'Message'}
                  </label>
                  <textarea 
                    rows={4}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                    placeholder={lang === 'nl' ? 'Vertel ons over uw project...' : 'Tell us about your project...'}
                  />
                </div>
                <button className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-6 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                  {lang === 'nl' ? 'Verstuur bericht' : 'Send message'} <ArrowRight size={18} />
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {lang === 'nl' ? 'Direct contact' : 'Direct contact'}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-gray-400">
                    <div className="w-10 h-10 bg-violet-500/10 rounded-lg flex items-center justify-center">
                      <Mail className="text-violet-400" size={20} />
                    </div>
                    <span>info@bk-ai.nl</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-400">
                    <div className="w-10 h-10 bg-violet-500/10 rounded-lg flex items-center justify-center">
                      <Phone className="text-violet-400" size={20} />
                    </div>
                    <span>+31 20 123 4567</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-400">
                    <div className="w-10 h-10 bg-violet-500/10 rounded-lg flex items-center justify-center">
                      <Building className="text-violet-400" size={20} />
                    </div>
                    <span>Amsterdam, Netherlands</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {lang === 'nl' ? 'Plan een gesprek' : 'Schedule a call'}
                </h3>
                <p className="text-gray-400 mb-4">
                  {lang === 'nl'
                    ? 'Liever direct praten? Plan een videocall in onze agenda.'
                    : 'Prefer to talk directly? Schedule a video call in our calendar.'
                  }
                </p>
                <button className="bg-gray-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors flex items-center gap-2">
                  <Calendar size={18} />
                  {lang === 'nl' ? 'Open agenda' : 'Open calendar'}
                </button>
              </div>

              <div className="bg-gradient-to-br from-violet-900/30 to-fuchsia-900/30 rounded-xl p-6 border border-violet-500/20">
                <h4 className="text-white font-semibold mb-2">
                  {lang === 'nl' ? 'Snelle response' : 'Quick response'}
                </h4>
                <p className="text-gray-400 text-sm">
                  {lang === 'nl'
                    ? 'We reageren binnen 24 uur op werkdagen.'
                    : 'We respond within 24 hours on business days.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================
// MAIN APP
// ============================================

export default function BKAIWebsite() {
  const [lang, setLang] = useState<Lang>('nl');
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesPage lang={lang} />;
      case 'cases':
        return <CasesPage lang={lang} />;
      case 'blog':
        return <BlogPage lang={lang} />;
      case 'about':
        return <AboutPage lang={lang} />;
      case 'contact':
        return <ContactPage lang={lang} />;
      default:
        return <HomePage lang={lang} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Navigation 
        lang={lang} 
        setLang={setLang} 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      {renderPage()}
      <Footer lang={lang} />
    </div>
  );
}
