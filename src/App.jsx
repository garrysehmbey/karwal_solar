import React, { useState, useEffect } from 'react';
import { 
  Sun, Zap, Shield, AppWindow, Cpu, Users, Eye, ArrowRight, 
  Menu, X, Check, Award, ArrowUpRight
} from 'lucide-react';
import SolarCalculator from './components/SolarCalculator';
import ContactForm from './components/ContactForm';

// Sample project list for showcase
const PROJECTS_DATA = [
  { id: 1, title: '50kW Commercial Array', category: 'Commercial', location: 'Kota Industrial Area', capacity: '50 kW', image: '/solar_panels_close.png' },
  { id: 2, title: '10kW Residential Net-Metered Roof', category: 'Residential', location: 'Talwandi, Kota', capacity: '10 kW', image: '/hero_solar.png' },
  { id: 3, title: '150kW Grid-Tied Solar Park', category: 'Industrial', location: 'Ranpur Industrial Zone', capacity: '150 kW', image: '/solar_panels_close.png' },
  { id: 4, title: '5kW Off-Grid Eco-Home', category: 'Residential', location: 'Borkheda, Kota', capacity: '5 kW', image: '/hero_solar.png' },
  { id: 5, title: '30kW School Solar Powerplant', category: 'Commercial', location: 'Kunhari, Kota', capacity: '30 kW', image: '/solar_panels_close.png' },
  { id: 6, title: '8kW Luxury Smart Home Integration', category: 'Residential', location: 'Vigyan Nagar, Kota', capacity: '8 kW', image: '/hero_solar.png' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [ecoCounter, setEcoCounter] = useState(148204.32); // CO2 offset counter in kg

  // Dynamic ticking green metric counter
  useEffect(() => {
    const timer = setInterval(() => {
      setEcoCounter(prev => prev + 0.04);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const filteredProjects = activeTab === 'All' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === activeTab);

  return (
    <div style={{ position: 'relative' }}>
      
      {/* 1. Glassmorphic Navigation Bar */}
      <header className="glass" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        borderRadius: 0,
        borderLeft: 'none',
        borderRight: 'none',
        borderTop: 'none',
        padding: '16px 0',
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--color-accent-green) 0%, var(--color-accent-gold) 100%)',
              padding: '8px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(16, 185, 129, 0.3)'
            }}>
              <Sun size={24} style={{ color: '#060913' }} />
            </div>
            <span style={{
              fontSize: '1.4rem',
              fontWeight: '800',
              fontFamily: 'var(--font-heading)',
              color: '#fff',
              letterSpacing: '-0.02em'
            }}>
              KARWAL <span style={{ color: 'var(--color-accent-green)' }}>SOLAR</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <a href="#home" className="nav-link">Home</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#calculator" className="nav-link">Estimator</a>
            <a href="#why-us" className="nav-link">Why Us</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <a href="#calculator" className="btn btn-primary btn-glow header-calc-btn" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
              Calculate Savings
            </a>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                display: 'none',
                alignItems: 'center'
              }}
              className="mobile-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="glass" style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            borderRadius: '0 0 16px 16px',
            borderTop: 'none',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
            animation: 'fade-in 0.3s ease'
          }}>
            <a href="#home" className="nav-link-mobile" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#services" className="nav-link-mobile" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#calculator" className="nav-link-mobile" onClick={() => setMobileMenuOpen(false)}>Savings Estimator</a>
            <a href="#why-us" className="nav-link-mobile" onClick={() => setMobileMenuOpen(false)}>Why Choose Us</a>
            <a href="#projects" className="nav-link-mobile" onClick={() => setMobileMenuOpen(false)}>Completed Projects</a>
            <a href="#contact" className="nav-link-mobile" onClick={() => setMobileMenuOpen(false)}>Contact Us</a>
          </div>
        )}
      </header>

      {/* 2. Hero Section */}
      <section id="home" style={{ paddingTop: '160px', paddingBottom: '100px', overflow: 'hidden' }}>
        {/* Decorative subtle ambient glows */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          left: '10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.06) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none'
        }} />

        <div className="container">
          <div className="hero-grid">
            {/* Left Copy */}
            <div className="hero-text-block animate-fade-in" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="section-tag">☀️ The Premier Solar Installer in punjab</span>
              <h1 style={{ fontSize: '3.6rem', lineHeight: '1.15', marginBottom: '24px' }}>
                Go Solar. <br />
                <span className="gradient-text-solar">Save Up To 90%</span> <br />
                On Electricity Bills.
              </h1>
              <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', marginBottom: '36px', maxWidth: '550px' }}>
                Join the green energy revolution with **Karwal Solar**. We install high-performance monocrystalline panels and smart home automation to power your home or business sustainably.
              </p>
              
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <a href="#calculator" className="btn btn-primary btn-glow">
                  Estimate Your Savings
                  <ArrowRight size={18} />
                </a>
                <a href="#services" className="btn btn-secondary">
                  Explore Solutions
                </a>
              </div>

              {/* Stats Strip */}
              <div style={{
                display: 'flex',
                gap: '40px',
                marginTop: '48px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                paddingTop: '28px'
              }} className="hero-stats">
                <div>
                  <h3 style={{ fontSize: '2rem', color: '#fff' }}>1,200+</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Homes Installed</span>
                </div>
                <div>
                  <h3 style={{ fontSize: '2rem', color: 'var(--color-accent-green)' }}>8.4 MW</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Capacity</span>
                </div>
                <div>
                  <h3 style={{ fontSize: '2rem', color: 'var(--color-accent-gold)' }}>25 Yrs</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Performance Warranty</span>
                </div>
              </div>
            </div>

            {/* Right Media */}
            <div className="hero-media-block animate-fade-in" style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Main Image Card */}
              <div className="glass" style={{
                position: 'relative',
                width: '100%',
                maxWidth: '520px',
                height: '420px',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <img 
                  src="/hero_solar.png" 
                  alt="Modern Eco Villa Solar Panels" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                
                {/* Visual Glass Overlay Details */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(6, 9, 19, 0.8) 0%, rgba(6, 9, 19, 0) 50%)',
                  pointerEvents: 'none'
                }} />
              </div>

              {/* Floating Badge 1 */}
              <div className="glass animate-float" style={{
                position: 'absolute',
                top: '20px',
                right: '-10px',
                padding: '16px 24px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                backgroundImage: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(0,0,0,0) 100%)'
              }}>
                <div style={{
                  background: 'var(--color-accent-green)',
                  borderRadius: '50%',
                  padding: '6px',
                  display: 'flex'
                }}>
                  <Award size={16} style={{ color: '#060913' }} />
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Rooftop Subsidies</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: '700', color: '#fff' }}>Up to 78,000 INR Off</span>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="glass animate-float" style={{
                position: 'absolute',
                bottom: '20px',
                left: '-10px',
                padding: '16px 20px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                animationDelay: '2s'
              }}>
                <div style={{
                  background: 'var(--color-accent-gold-glow)',
                  borderRadius: '50%',
                  padding: '6px',
                  display: 'flex'
                }}>
                  <Zap size={16} style={{ color: 'var(--color-accent-gold)' }} />
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Average Return</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: '700', color: '#fff' }}>24% Annual ROI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services & Automation Solutions */}
      <section id="services" style={{ background: 'rgba(15, 22, 38, 0.3)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Premium Solutions</span>
            <h2 className="section-title">Our Solar & Smart Automation Services</h2>
            <p className="section-desc">
              From robust commercial grid-tied systems to luxury home automation, we design systems engineered for high efficiency and smart resource control.
            </p>
          </div>

          <div className="card-grid">
            {/* Card 1: On-Grid */}
            <div className="glass service-card" style={{ padding: '36px', transition: 'all 0.3s ease' }}>
              <div className="service-icon-box" style={{
                background: 'var(--color-accent-green-glow)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: '12px',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
              }}>
                <Zap size={24} style={{ color: 'var(--color-accent-green)' }} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>On-Grid Solar Systems</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '20px' }}>
                Ideal for houses and businesses seeking maximum bill reduction. Send excess power back to the government grid via Net-Metering and get paid.
              </p>
              <ul className="service-bullets">
                <li><Check size={14} /> Zero battery maintenance costs</li>
                <li><Check size={14} /> Complete government subsidy integration</li>
                <li><Check size={14} /> Average payback cycle of 4 years</li>
              </ul>
            </div>

            {/* Card 2: Off-Grid */}
            <div className="glass service-card" style={{ padding: '36px', transition: 'all 0.3s ease' }}>
              <div className="service-icon-box" style={{
                background: 'rgba(6, 182, 212, 0.1)',
                border: '1px solid rgba(6, 182, 212, 0.2)',
                borderRadius: '12px',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
              }}>
                <Sun size={24} style={{ color: 'var(--color-accent-teal)' }} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>Off-Grid Solar Solutions</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '20px' }}>
                Perfect for agricultural tubewells, remote farmhouses, or zones experiencing frequent grids blackouts. Secure complete energy independence.
              </p>
              <ul className="service-bullets">
                <li><Check size={14} /> Heavy-duty lithium battery backup</li>
                <li><Check size={14} /> Complete autonomy from power grids</li>
                <li><Check size={14} /> Emergency emergency backup supply</li>
              </ul>
            </div>

            {/* Card 3: Hybrid Systems */}
            <div className="glass service-card" style={{ padding: '36px', transition: 'all 0.3s ease' }}>
              <div className="service-icon-box" style={{
                background: 'var(--color-accent-gold-glow)',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                borderRadius: '12px',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
              }}>
                <Shield size={24} style={{ color: 'var(--color-accent-gold)' }} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>Hybrid Power Systems</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '20px' }}>
                The best of both worlds. Combine Net-Metering utility savings with state-of-the-art battery backups to ensure you never run out of light.
              </p>
              <ul className="service-bullets">
                <li><Check size={14} /> Dynamic power source routing</li>
                <li><Check size={14} /> Peak load shifting to lower tariffs</li>
                <li><Check size={14} /> Seamless blackout transition</li>
              </ul>
            </div>

            {/* Card 4: Home Automation */}
            <div className="glass service-card" style={{ padding: '36px', transition: 'all 0.3s ease' }}>
              <div className="service-icon-box" style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px'
              }}>
                <Cpu size={24} style={{ color: '#a7f3d0' }} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>Smart Automation</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '20px' }}>
                Take total command of your home. Motorized automatic curtains, smart lighting, Wi-Fi switches, and cloud-linked solar power monitors.
              </p>
              <ul className="service-bullets">
                <li><Check size={14} /> Remote energy consumption stats</li>
                <li><Check size={14} /> Automatic curtain schedules</li>
                <li><Check size={14} /> Voice command smart integration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Solar Calculator Section */}
      <section id="calculator">
        <div className="container">
          <div className="section-header" style={{ marginBottom: '40px' }}>
            <span className="section-tag">Interactive Estimate</span>
            <h2 className="section-title">Calculate Your Clean Energy Savings</h2>
            <p className="section-desc">
              Calculate system size, panel counts, setup costs, and annual monetary ROI instantly. Apply your calculations directly to request a site plan survey.
            </p>
          </div>

          <SolarCalculator />
        </div>
      </section>

      {/* 5. Why Choose Us Section */}
      <section id="why-us" style={{ background: 'rgba(15, 22, 38, 0.3)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="why-grid">
            {/* Left column: media */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }} className="why-media">
              <div className="glass" style={{
                borderRadius: '24px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
                width: '100%',
                maxHeight: '400px'
              }}>
                <img 
                  src="/solar_panels_close.png" 
                  alt="High Efficiency Monocrystalline Solar Cells" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Float Card */}
              <div className="glass" style={{
                position: 'absolute',
                bottom: '-20px',
                right: '20px',
                padding: '24px',
                borderRadius: '16px',
                maxWidth: '240px',
                background: 'rgba(6, 9, 19, 0.85)',
                border: '1px solid var(--border-glow)'
              }}>
                <h4 style={{ color: 'var(--color-accent-green)', fontSize: '1.25rem', marginBottom: '8px' }}>99.8%</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Performance reliability score recorded across 1,200+ residential micro-grids.
                </p>
              </div>
            </div>

            {/* Right column: copy info */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="section-tag">Quality Assurance</span>
              <h2 className="section-title">Engineered to Outperform</h2>
              <p className="section-desc" style={{ marginBottom: '32px' }}>
                We believe in zero shortcuts. Every installation is handled by certified in-house structural engineers, ensuring storm resistance and optimal solar angles for peak energy harvest.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="why-bullets">
                {/* Bullet 1 */}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ color: 'var(--color-accent-green)', marginTop: '4px' }}><Check size={18} /></div>
                  <div>
                    <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '6px' }}>Mono-PERC Panels</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Utilizing only A-Grade high-efficiency panels with low-light generation.</p>
                  </div>
                </div>

                {/* Bullet 2 */}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ color: 'var(--color-accent-green)', marginTop: '4px' }}><Check size={18} /></div>
                  <div>
                    <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '6px' }}>Smart App Integration</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Real-time monitoring on iOS and Android to track live power outputs.</p>
                  </div>
                </div>

                {/* Bullet 3 */}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ color: 'var(--color-accent-green)', marginTop: '4px' }}><Check size={18} /></div>
                  <div>
                    <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '6px' }}>Fast Net-Metering</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Full documentation handling and fast approval from local electricity boards.</p>
                  </div>
                </div>

                {/* Bullet 4 */}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ color: 'var(--color-accent-green)', marginTop: '4px' }}><Check size={18} /></div>
                  <div>
                    <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '6px' }}>Dual-Ground Structure</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Wind-resistant structures constructed using hot-dip galvanized steel.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Completed Projects Showcase */}
      <section id="projects">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Case Studies</span>
            <h2 className="section-title">Showcase of Solar Excellence</h2>
            <p className="section-desc">
              Browse our completed residential, commercial, and heavy industrial solar configurations in Rajasthan.
            </p>
            
            {/* Filter Tabs */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              marginTop: '32px'
            }} className="project-tabs">
              {['All', 'Residential', 'Commercial', 'Industrial'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-secondary'}`}
                  style={{
                    padding: '8px 20px',
                    fontSize: '0.85rem',
                    borderRadius: '100px'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px',
            marginTop: '40px'
          }} className="projects-grid">
            {filteredProjects.map(proj => (
              <div 
                key={proj.id} 
                className="glass project-card animate-fade-in" 
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  border: '1px solid rgba(255, 255, 255, 0.05)'
                }}
              >
                {/* Image Wrap */}
                <div style={{ height: '220px', position: 'relative', overflow: 'hidden' }}>
                  <img 
                    src={proj.image} 
                    alt={proj.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    className="project-image"
                  />
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    background: 'rgba(6, 9, 19, 0.8)',
                    backdropFilter: 'blur(8px)',
                    padding: '4px 12px',
                    borderRadius: '100px',
                    fontSize: '0.75rem',
                    color: 'var(--color-accent-green)',
                    fontWeight: '700',
                    border: '1px solid rgba(16, 185, 129, 0.2)'
                  }}>
                    {proj.category}
                  </div>
                </div>

                {/* Details */}
                <div style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{proj.location}</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#fff' }}>{proj.capacity}</span>
                  </div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: '#fff' }}>{proj.title}</h3>
                  <a href="#contact" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.85rem',
                    color: 'var(--color-accent-green)',
                    textDecoration: 'none',
                    fontWeight: '600'
                  }}>
                    Request Case Study Details
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Quote Request & Contact Section */}
      <section id="contact" style={{ background: 'rgba(15, 22, 38, 0.3)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Get in Touch</span>
            <h2 className="section-title">Schedule A Free Site Assessment</h2>
            <p className="section-desc">
              Receive a complete architectural shadow layout and custom engineering quote at zero cost.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* 8. Footer */}
      <footer style={{
        background: '#04070f',
        padding: '60px 0 30px 0',
        borderTop: '1px solid var(--border-color)',
        fontSize: '0.9rem',
        color: 'var(--text-secondary)'
      }}>
        <div className="container">
          <div className="footer-grid" style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr 0.8fr 1.2fr',
            gap: '40px',
            marginBottom: '40px'
          }}>
            {/* Branding */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <div style={{
                  background: 'linear-gradient(135deg, var(--color-accent-green) 0%, var(--color-accent-gold) 100%)',
                  padding: '6px',
                  borderRadius: '8px',
                  display: 'flex'
                }}>
                  <Sun size={18} style={{ color: '#060913' }} />
                </div>
                <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#fff' }}>KARWAL SOLAR</span>
              </div>
              <p style={{ fontSize: '0.85rem', marginBottom: '20px', lineHeight: '1.5' }}>
                Designing premium solar plants and green automated residences in Punjab.Powering clean futures with zero utility costs.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{ color: '#fff', marginBottom: '16px', fontSize: '0.95rem' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
                <li><a href="#home" style={{ color: 'inherit', textDecoration: 'none' }}>Home</a></li>
                <li><a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>Services</a></li>
                <li><a href="#calculator" style={{ color: 'inherit', textDecoration: 'none' }}>Calculator</a></li>
                <li><a href="#projects" style={{ color: 'inherit', textDecoration: 'none' }}>Projects</a></li>
              </ul>
            </div>

            {/* Subsidies info */}
            <div>
              <h4 style={{ color: '#fff', marginBottom: '16px', fontSize: '0.95rem' }}>Government Schemes</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
                <li><a href="#contact" style={{ color: 'inherit', textDecoration: 'none' }}>PM Surya Ghar Yojna</a></li>
                <li><a href="#contact" style={{ color: 'inherit', textDecoration: 'none' }}>Rooftop Subsidies</a></li>
                <li><a href="#contact" style={{ color: 'inherit', textDecoration: 'none' }}>Net Metering Policy</a></li>
                <li><a href="#contact" style={{ color: 'inherit', textDecoration: 'none' }}>Grid Feed Tariffs</a></li>
              </ul>
            </div>

            {/* Eco Ticker */}
            <div className="glass" style={{
              padding: '20px',
              border: '1px solid rgba(16, 185, 129, 0.15)',
              background: 'rgba(16, 185, 129, 0.03)',
              borderRadius: '12px',
              textAlign: 'center'
            }}>
              <h4 style={{ color: 'var(--color-accent-green)', marginBottom: '8px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <span className="spinner" style={{ width: '8px', height: '8px', borderTopColor: 'var(--color-accent-green)', borderWidth: '2px' }} />
                Real-Time Eco Impact
              </h4>
              <span style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', fontFamily: 'monospace' }}>
                {ecoCounter.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span style={{ fontSize: '0.75rem', display: 'block', color: 'var(--text-muted)', marginTop: '4px' }}>
                kg of CO2 Saved Globally
              </span>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            paddingTop: '30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.8rem',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <span>© 2026 The Korwals Solar & Automation LLP. All Rights Reserved.</span>
            <span>Made for Karwal Solar using React + Vite by garrysehmbey</span>
          </div>
        </div>
      </footer>

      {/* Embedded CSS for Page Layout (Header, Grids, Responsive breakpoints) */}
      <style>{`
        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: var(--transition-fast);
          position: relative;
          padding: 4px 0;
        }
        .nav-link:hover {
          color: #fff;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--color-accent-green);
          transition: var(--transition-fast);
        }
        .nav-link:hover::after {
          width: 100%;
        }
        
        .nav-link-mobile {
          color: var(--text-primary);
          text-decoration: none;
          font-weight: 600;
          padding: 8px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .hero-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
        }
        
        .service-bullets {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-size: 0.85rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 16px;
        }
        .service-bullets li {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
        }
        .service-bullets li svg {
          color: var(--color-accent-green);
          flex-shrink: 0;
        }

        .service-card:hover {
          transform: translateY(-8px);
          border-color: var(--border-glow);
          box-shadow: 0 15px 30px var(--color-accent-green-glow);
          background: rgba(15, 22, 38, 0.8);
        }

        .why-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
        }

        .project-card:hover .project-image {
          transform: scale(1.05);
        }
        
        .project-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255,255,255,0.1) !important;
          box-shadow: 0 15px 30px rgba(0,0,0,0.3);
        }

        @media (max-width: 992px) {
          .header-calc-btn {
            display: none !important;
          }
          .hero-grid, .why-grid, .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 40px;
          }
          .hero-media-block {
            order: -1;
          }
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
        
        @media (max-width: 576px) {
          .hero-stats {
            flex-direction: column;
            gap: 20px;
          }
          .project-tabs {
            flex-wrap: wrap;
          }
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
