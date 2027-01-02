import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';
import campusImg from '../../assets/charusat-campus.jpg';
import galleryService from '../../services/galleryService';
import RevealOnScroll from '../../hooks/useScrollReveal';
import {
  Image as ImageIcon,
  X,
  ArrowRight,
  Building2,
  CalendarCheck,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  Menu,
  Eye,
  Target,
  Compass,
  Users,
  CheckCircle2,
  ShieldCheck,
  Layers,
  ExternalLink
} from 'lucide-react';

const CONSTITUENT_INSTITUTES = [
  { code: 'ARIP', name: 'Ashok and Rita Patel Institute of Physiotherapy', url: 'https://www.charusat.ac.in/arip/' },
  { code: 'BDIAS', name: 'Bapubhai Desaibhai Patel Institute of Allied and Healthcare Sciences', url: 'https://www.charusat.ac.in/bdips/' },
  { code: 'CSPIT', name: 'Chandubhai S. Patel Institute of Technology', url: 'https://cspit.charusat.ac.in/' },
  { code: 'CLASS', name: 'Charotar Institute of Languages, Arts and Social Studies', url: 'https://class.charusat.ac.in/' },
  { code: 'DEPSTAR', name: 'Devang Patel Institute of Advance Technology and Research', url: 'https://depstar.charusat.ac.in/' },
  { code: 'IIIM', name: 'Indukaka Ipcowala Institute of Management', url: 'https://iiim.charusat.ac.in/' },
  { code: 'MTIN', name: 'Manikaka Topawala Institute of Nursing', url: 'https://www.charusat.ac.in/mtin/' },
  { code: 'PDPIAS', name: 'P. D. Patel Institute of Applied Sciences', url: 'https://www.charusat.ac.in/pdpias/' },
  { code: 'RPCP', name: 'Ramanbhai Patel College of Pharmacy', url: 'https://www.charusat.ac.in/rpcp/' },
  { code: 'CMPICA', name: 'Smt. Chandaben Mohanbhai Patel Institute of Computer Applications', url: 'https://www.charusat.ac.in/cmpica/' }
];

const ABOUT_HIGHLIGHTS = [
  {
    icon: Building2,
    title: 'Unified Campus Portal',
    description: 'Connects all 10 constituent institutes of CHARUSAT under one volunteer ecosystem.'
  },
  {
    icon: Users,
    title: 'Role-Based Leadership',
    description: 'Structured opportunities for Coordinators, Sub-Coordinators, and Event Volunteers.'
  },
  {
    icon: ShieldCheck,
    title: 'Faculty-Verified Records',
    description: 'Every approved event contribution is logged into an official student history.'
  },
  {
    icon: CalendarCheck,
    title: 'Seamless Coordination',
    description: 'Streamlined publishing, application tracking, and team selection workflows.'
  }
];

const METHODOLOGY_STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'Discover & Apply',
    description: 'Browse upcoming university-wide and institute-level events, and apply for Coordinator, Sub-Coordinator, or Volunteer roles.'
  },
  {
    step: '02',
    icon: Layers,
    title: 'Coordinate & Collaborate',
    description: 'Collaborate with faculty mentors and cross-department student teams to plan and execute campus initiatives.'
  },
  {
    step: '03',
    icon: CheckCircle2,
    title: 'Build Verified Portfolio',
    description: 'Earn faculty-approved participation records that showcase your leadership journey across CHARUSAT.'
  }
];

export const LandingPage = () => {
  const [galleryImages, setGalleryImages] = useState([]);
  const [isLoadingGallery, setIsLoadingGallery] = useState(true);
  const [activeImage, setActiveImage] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const items = await galleryService.listImages();
        setGalleryImages(Array.isArray(items) ? items : []);
      } catch {
        setGalleryImages([]);
      } finally {
        setIsLoadingGallery(false);
      }
    };
    fetchGallery();
  }, []);

  useEffect(() => {
    if (!activeImage) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImage]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleNavScroll = (e, sectionId) => {
    e.preventDefault();
    closeMobileMenu();
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      {/* Clean White Navbar Matching Reference Header */}
      <header className="uvms-navbar" style={{ padding: '0 32px' }}>



        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <img src={logoImg} alt="CHARUSAT" style={{ height: '42px', objectFit: 'contain' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>


            <span style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '28px',
              fontWeight: 850,
              letterSpacing: '-1px',
              color: '#123e6a',
              display: 'inline-flex',
              alignItems: 'center',
            }}>
              UVMS
              <span style={{
                color: '#f47920',
                fontWeight: 600,
                marginLeft: '6px',
                letterSpacing: '-0.5px'
              }}>Portal</span>
            </span>




            {/* <span className="font-heading" style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-primary)', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                        UVMS
                      </span> */}
            {/* <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                        University Volunteer Management
                      </span> */}
          </div>
        </Link>


        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <nav className="uvms-nav-links-desktop" style={{ display: 'flex', alignItems: 'center', gap: '26px' }}>
            <a href="#top" onClick={(e) => handleNavScroll(e, 'top')} className="uvms-nav-link">Home</a>
            <a href="#about-uvms" onClick={(e) => handleNavScroll(e, 'about-uvms')} className="uvms-nav-link">Overview</a>
            <a href="#institutes" onClick={(e) => handleNavScroll(e, 'institutes')} className="uvms-nav-link">Institutes</a>
            <a href="#gallery" onClick={(e) => handleNavScroll(e, 'gallery')} className="uvms-nav-link">Highlights</a>
            <Link to="/about" className="uvms-nav-link">About</Link>
          </nav>

          <div className="uvms-nav-links-desktop" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link to="/login" className="btn btn-outline btn-sm">
              Login
            </Link>
            <Link to="/register" className="btn btn-accent btn-sm">
              Register Now
            </Link>
          </div>

          <button
            type="button"
            className="public-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            style={{
              padding: '8px',
              borderRadius: 'var(--radius-btn)',
              border: '1px solid var(--border-light)',
              background: 'var(--color-bg)',
              color: 'var(--color-primary)',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div
          style={{
            background: 'var(--color-surface)',
            borderBottom: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-md)',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            position: 'sticky',
            top: '72px',
            zIndex: 99
          }}
        >
          <a href="#top" onClick={(e) => handleNavScroll(e, 'top')} style={{ fontWeight: 500, fontSize: '14px', color: 'var(--color-text)' }}>Home</a>
          <a href="#about-uvms" onClick={(e) => handleNavScroll(e, 'about-uvms')} style={{ fontWeight: 500, fontSize: '14px', color: 'var(--color-text)' }}>Overview</a>
          <a href="#institutes" onClick={(e) => handleNavScroll(e, 'institutes')} style={{ fontWeight: 500, fontSize: '14px', color: 'var(--color-text)' }}>Institutes</a>
          <a href="#gallery" onClick={(e) => handleNavScroll(e, 'gallery')} style={{ fontWeight: 500, fontSize: '14px', color: 'var(--color-text)' }}>Campus Moments</a>
          <Link to="/about" onClick={closeMobileMenu} style={{ fontWeight: 500, fontSize: '14px', color: 'var(--color-text)' }}>About</Link>
          <div style={{ display: 'flex', gap: '10px', paddingTop: '8px', borderTop: '1px solid var(--border-subtle)' }}>
            <Link to="/login" onClick={closeMobileMenu} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
              Login
            </Link>
            <Link to="/register" onClick={closeMobileMenu} className="btn btn-accent btn-sm" style={{ flex: 1 }}>
              Register Now
            </Link>
          </div>
        </div>
      )}

      {/* Hero Section with Natural Campus Background */}
      <section style={{
        position: 'relative',
        minHeight: 'calc(100vh - 72px)',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '72px 24px 56px',
        color: '#ffffff',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.42)), url(${campusImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        textAlign: 'center'
      }}>
        <div className="fade-in-up" style={{ maxWidth: '880px', margin: '0 auto' }}>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(32px, 4.5vw, 48px)',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.02em',
            lineHeight: 1.16,
            marginBottom: '18px'
          }}>
            UVMS Portal
          </h1>

          <p style={{
            fontSize: '17px',
            color: '#E2E8F0',
            lineHeight: 1.65,
            maxWidth: '700px',
            margin: '0 auto 32px'
          }}>
            Empowering students across CHARUSAT to connect with campus opportunities, coordinate university festivals,
            and build a verified volunteer leadership portfolio across all constituent institutes.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '44px' }}>
            <Link to="/register" className="btn btn-accent btn-lg">
              <span>Join as Volunteer</span>
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/login"
              className="btn btn-lg"
              style={{
                background: 'rgba(255, 255, 255, 0.14)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.38)'
              }}
            >
              Sign In to Portal
            </Link>
          </div>
        </div>
      </section>

      {/* About UVMS Overview Section */}
      <section id="about-uvms" className="section-band-white">
        <div className="section-container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
            alignItems: 'center'
          }}>
            <RevealOnScroll>
              <div>
                <span className="section-kicker">
                  <Building2 size={13} /> About UVMS Portal
                </span>
                <h2 className="section-heading">
                  Centralized Volunteer Ecosystem for CHARUSAT
                </h2>
                <div className="section-divider" />
                <p style={{ fontSize: '15px', color: 'var(--color-text-muted)', lineHeight: 1.75, marginTop: '20px' }}>
                  The University Volunteer Management System (UVMS) brings together students, faculty coordinators,
                  and administrators across all CHARUSAT institutes on a single transparent platform.
                </p>
                <p style={{ fontSize: '15px', color: 'var(--color-text-muted)', lineHeight: 1.75, marginTop: '12px', marginBottom: '24px' }}>
                  From technical symposia and cultural festivals to social outreach drives, UVMS streamlines
                  event publishing, role applications, and verified participation tracking.
                </p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <Link to="/register/student" className="btn btn-primary btn-sm">
                    Student Registration <ArrowRight size={15} />
                  </Link>
                  <Link to="/about" className="btn btn-outline btn-sm">
                    Meet the Team
                  </Link>
                </div>
              </div>
            </RevealOnScroll>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <RevealOnScroll key={item.title} delay={idx * 80} style={{ height: '100%' }}>
                    <div className="card card-interactive" style={{ padding: '20px', height: '100%' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--color-primary-light)',
                        color: 'var(--color-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '12px'
                      }}>
                        <Icon size={20} />
                      </div>
                      <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text)', marginBottom: '6px' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.55 }}>
                        {item.description}
                      </p>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Split Section */}
      <section className="section-band-navy">
        <div className="section-container">
          <RevealOnScroll>
            <div style={{ textAlign: 'center', marginBottom: '36px' }}>
              <h2 className="section-heading" style={{ color: '#ffffff' }}>Our Vision &amp; Mission</h2>
              <div className="section-divider" style={{ margin: '12px auto 0' }} />
            </div>
          </RevealOnScroll>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            <RevealOnScroll delay={60} style={{ height: '100%' }}>
              <div className="vm-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(96, 165, 250, 0.18)',
                    color: '#93C5FD',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Eye size={20} />
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff' }}>
                    Our Vision
                  </h3>
                </div>
                <p style={{ fontSize: '14.5px', color: '#E2E8F0', lineHeight: 1.7 }}>
                  To nurture socially responsible, collaborative, and leadership-ready students across CHARUSAT
                  by providing an inclusive, transparent ecosystem for campus volunteering and event management.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={140} style={{ height: '100%' }}>
              <div className="vm-card vm-mission">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(244, 121, 32, 0.18)',
                    color: '#FCD5B5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Target size={20} />
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#FCD5B5' }}>
                    Our Mission
                  </h3>
                </div>
                <p style={{ fontSize: '14.5px', color: '#E2E8F0', lineHeight: 1.7 }}>
                  To connect students and faculty coordinators seamlessly, recognize every volunteer contribution
                  with verified participation records, and empower cross-institute teamwork across the university.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Past Events & Campus Gallery Section */}
      <section id="gallery" className="section-band-white">
        <div className="section-container">
          <RevealOnScroll>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <h2 className="section-heading">
                Past Events &amp; Highlights
              </h2>
              <div className="section-divider" style={{ margin: '12px auto 0' }} />
              <p style={{ fontSize: '14.5px', color: 'var(--color-text-muted)', maxWidth: '580px', margin: '14px auto 0' }}>
                Highlights from university festivals, volunteer drives, and leadership milestones across CHARUSAT.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={120}>
            {isLoadingGallery ? (
              <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--color-text-muted)', fontSize: '14px' }}>
                Loading gallery...
              </div>
            ) : galleryImages.length === 0 ? (
              <div style={{
                background: 'var(--color-surface)',
                border: '1px dashed var(--border-dark)',
                borderRadius: 'var(--radius-lg)',
                padding: '56px 24px',
                textAlign: 'center',
                color: 'var(--color-text-muted)'
              }}>
                <ImageIcon size={40} color="#94A3B8" style={{ margin: '0 auto 12px' }} />
                <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text)', marginBottom: '6px' }}>
                  Event Gallery Coming Soon
                </h4>
                <p style={{ fontSize: '13px', maxWidth: '420px', margin: '0 auto' }}>
                  Photos from past university events and campus activities will appear here once added by the administrator.
                </p>
              </div>
            ) : galleryImages.length === 1 ? (
              <div style={{ maxWidth: '340px', margin: '0 auto' }}>
                {(() => {
                  const item = galleryImages[0];
                  return (
                    <div
                      className="gallery-card"
                      onClick={() => setActiveImage(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setActiveImage(item);
                      }}
                      style={{
                        background: 'var(--color-surface)',
                        border: '1px solid var(--border-light)',
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-sm)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column'
                      }}
                    >
                      <div style={{ height: '210px', background: '#F1F5F9', overflow: 'hidden', position: 'relative' }}>
                        <img
                          src={galleryService.getImageUrl(item._id)}
                          alt={item.title}
                          className="gallery-card-img"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                        <span style={{
                          position: 'absolute',
                          top: '12px',
                          left: '12px',
                          background: 'rgba(18, 62, 106, 0.85)',
                          color: '#ffffff',
                          fontSize: '11px',
                          fontWeight: 600,
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-full)',
                          backdropFilter: 'blur(4px)',
                          zIndex: 2
                        }}>
                          {item.category}
                        </span>
                        <div className="gallery-card-overlay">
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            background: 'rgba(255, 255, 255, 0.94)',
                            color: 'var(--color-primary)',
                            fontSize: '11px',
                            fontWeight: 600,
                            padding: '5px 10px',
                            borderRadius: 'var(--radius-full)'
                          }}>
                            <Eye size={13} /> View Photo
                          </span>
                        </div>
                      </div>
                      <div style={{ padding: '18px 20px' }}>
                        <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text)', marginBottom: item.caption ? '6px' : 0 }}>
                          {item.title}
                        </h4>
                        {item.caption && (
                          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.55 }}>
                            {item.caption}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <div
                className="gallery-marquee-wrapper"
                style={{
                  WebkitMaskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
                  maskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)'
                }}
              >
                <div
                  className="gallery-marquee-track"
                  style={{ '--marquee-duration': `${Math.max(18, galleryImages.length * 6)}s` }}
                >
                  {[...galleryImages, ...galleryImages].map((item, idx) => (
                    <div
                      key={`${item._id}-${idx}`}
                      className="gallery-card"
                      onClick={() => setActiveImage(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setActiveImage(item);
                      }}
                      style={{
                        flex: '0 0 320px',
                        background: 'var(--color-surface)',
                        border: '1px solid var(--border-light)',
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-sm)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column'
                      }}
                    >
                      <div style={{ height: '210px', background: '#F1F5F9', overflow: 'hidden', position: 'relative' }}>
                        <img
                          src={galleryService.getImageUrl(item._id)}
                          alt={item.title}
                          className="gallery-card-img"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                        <span style={{
                          position: 'absolute',
                          top: '12px',
                          left: '12px',
                          background: 'rgba(18, 62, 106, 0.85)',
                          color: '#ffffff',
                          fontSize: '11px',
                          fontWeight: 600,
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-full)',
                          backdropFilter: 'blur(4px)',
                          zIndex: 2
                        }}>
                          {item.category}
                        </span>
                        <div className="gallery-card-overlay">
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            background: 'rgba(255, 255, 255, 0.94)',
                            color: 'var(--color-primary)',
                            fontSize: '11px',
                            fontWeight: 600,
                            padding: '5px 10px',
                            borderRadius: 'var(--radius-full)'
                          }}>
                            <Eye size={13} /> View Photo
                          </span>
                        </div>
                      </div>
                      <div style={{ padding: '18px 20px' }}>
                        <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text)', marginBottom: item.caption ? '6px' : 0 }}>
                          {item.title}
                        </h4>
                        {item.caption && (
                          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.55 }}>
                            {item.caption}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </RevealOnScroll>
        </div>
      </section>


      {/* Constituent Institutes Grid */}
      <section id="institutes" className="section-band-navy">
        <div className="section-container">
          <RevealOnScroll>
            <div style={{ textAlign: 'center', marginBottom: '36px' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                color: '#FCD5B5',
                background: 'rgba(244, 121, 32, 0.16)',
                padding: '5px 12px',
                borderRadius: 'var(--radius-full)',
                marginBottom: '10px'
              }}>
                <Building2 size={13} /> CHARUSAT Ecosystem
              </span>
              <h2 className="section-heading" style={{ color: '#ffffff' }}>
                Constituent Institutes Connected
              </h2>
              <div className="section-divider" style={{ margin: '12px auto 0' }} />
              <p style={{ fontSize: '14.5px', color: '#CBD5E1', maxWidth: '580px', margin: '14px auto 0' }}>
                Unified volunteer coordination across all CHARUSAT faculties and academic departments.
              </p>
            </div>
          </RevealOnScroll>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
            {CONSTITUENT_INSTITUTES.map((inst, idx) => (
              <RevealOnScroll key={inst.code} delay={idx * 45} style={{ height: '100%' }}>
                <a
                  href={inst.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="institute-navy-card"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <span className="font-heading" style={{
                      display: 'inline-block',
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#FCD5B5',
                      background: 'rgba(244, 121, 32, 0.18)',
                      border: '1px solid rgba(244, 121, 32, 0.35)',
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)'
                    }}>
                      {inst.code}
                    </span>
                    <ExternalLink size={14} color="#94A3B8" />
                  </div>
                  <span style={{ fontSize: '13px', color: '#E2E8F0', lineHeight: 1.45 }}>
                    {inst.name}
                  </span>
                </a>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>


      {/* Volunteer Methodology / How It Works Section */}
      <section className="section-band-white">
        <div className="section-container">
          <RevealOnScroll>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <span className="section-kicker">
                <Layers size={13} /> How UVMS Works
              </span>
              <h2 className="section-heading">Structured Volunteer Journey</h2>
              <div className="section-divider" style={{ margin: '12px auto 0' }} />
              <p style={{ fontSize: '14.5px', color: 'var(--color-text-muted)', maxWidth: '580px', margin: '14px auto 0' }}>
                A clear three-step workflow designed for student volunteers and faculty event coordinators.
              </p>
            </div>
          </RevealOnScroll>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '22px' }}>
            {METHODOLOGY_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealOnScroll key={item.step} delay={idx * 90} style={{ height: '100%' }}>
                  <div className="method-card">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <div style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--color-primary-light)',
                        color: 'var(--color-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Icon size={22} />
                      </div>
                      <span className="font-heading" style={{
                        fontSize: '26px',
                        fontWeight: 700,
                        color: 'var(--primary-200)'
                      }}>
                        {item.step}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-text)', marginBottom: '8px' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
                      {item.description}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Full-Size Image Preview */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(23, 43, 77, 0.85)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            zIndex: 120
          }}
        >
          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
              maxWidth: '820px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)',
              position: 'relative'
            }}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              aria-label="Close preview"
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(23, 43, 77, 0.75)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>
            <img
              src={galleryService.getImageUrl(activeImage._id)}
              alt={activeImage.title}
              style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', background: '#172B4D', display: 'block' }}
            />
            <div style={{ padding: '18px 24px' }}>
              <span style={{
                fontSize: '11px',
                fontWeight: 600,
                color: 'var(--color-primary)',
                background: 'var(--color-primary-light)',
                padding: '4px 10px',
                borderRadius: 'var(--radius-full)'
              }}>
                {activeImage.category}
              </span>
              <h4 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-text)', marginTop: '8px' }}>
                {activeImage.title}
              </h4>
              {activeImage.caption && (
                <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginTop: '4px', lineHeight: 1.5 }}>
                  {activeImage.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Institutional Footer */}
      <footer style={{
        marginTop: 'auto',
        background: 'var(--color-primary)',
        color: '#CBD5E1',
        borderTop: '3px solid var(--color-accent)',
        fontSize: '13px'
      }}>
        <RevealOnScroll>
          <div style={{
            maxWidth: '1160px',
            margin: '0 auto',
            padding: '48px 24px 36px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px'
          }}>
            <div>
              <div className="font-heading" style={{ color: '#ffffff', fontWeight: 700, fontSize: '17px', marginBottom: '10px' }}>
                CHARUSAT UVMS
              </div>
              <p style={{ color: '#CBD5E1', lineHeight: 1.65, fontSize: '13px' }}>
                Centralized University Volunteer Management System connecting students, faculty coordinators, and institutes across CHARUSAT.
              </p>
            </div>

            <div>
              <div className="font-heading" style={{ color: '#ffffff', fontWeight: 600, fontSize: '14px', marginBottom: '12px' }}>
                Campus Address
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', lineHeight: 1.5 }}>
                <span style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <MapPin size={15} color="#F47920" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>CHARUSAT Campus, Off. Nadiad-Petlad Highway, Changa - 388421, Anand, Gujarat</span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Phone size={14} color="#F47920" style={{ flexShrink: 0 }} />
                  <span>+91 2697 265011</span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={14} color="#F47920" style={{ flexShrink: 0 }} />
                  <span>info@charusat.ac.in</span>
                </span>
              </div>
            </div>

            <div>
              <div className="font-heading" style={{ color: '#ffffff', fontWeight: 600, fontSize: '14px', marginBottom: '12px' }}>
                Quick Links
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontWeight: 500 }}>
                <a href="#about-uvms" onClick={(e) => handleNavScroll(e, 'about-uvms')} style={{ color: '#E2E8F0' }}>Overview</a>
                <a href="#institutes" onClick={(e) => handleNavScroll(e, 'institutes')} style={{ color: '#E2E8F0' }}>Constituent Institutes</a>
                <a href="#gallery" onClick={(e) => handleNavScroll(e, 'gallery')} style={{ color: '#E2E8F0' }}>Campus Moments</a>
                <Link to="/about" style={{ color: '#E2E8F0' }}>About UVMS</Link>
              </div>
            </div>

            <div>
              <div className="font-heading" style={{ color: '#ffffff', fontWeight: 600, fontSize: '14px', marginBottom: '12px' }}>
                Portal Access
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontWeight: 500 }}>
                <Link to="/login" style={{ color: '#FCD5B5' }}>Sign In</Link>
                <Link to="/register/student" style={{ color: '#E2E8F0' }}>Student Registration</Link>
                <Link to="/register/faculty" style={{ color: '#E2E8F0' }}>Faculty Registration</Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          padding: '16px 24px',
          textAlign: 'center',
          fontSize: '12px',
          color: '#94A3B8'
        }}>
          © {new Date().getFullYear()} Charotar University of Science &amp; Technology (CHARUSAT). All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
