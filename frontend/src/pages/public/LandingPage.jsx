import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';
import campusImg from '../../assets/charusat-campus.jpg';
import galleryService from '../../services/galleryService';
import {
  Image as ImageIcon,
  X
} from 'lucide-react';

export const LandingPage = () => {
  const [galleryImages, setGalleryImages] = useState([]);
  const [isLoadingGallery, setIsLoadingGallery] = useState(true);
  const [activeImage, setActiveImage] = useState(null);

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

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      {/* Top University Nav */}
      <header style={{
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '12px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <img src={logoImg} alt="CHARUSAT Logo" style={{ height: '48px', objectFit: 'contain' }} />
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', lineHeight: 1.1 }}>
              CHARUSAT UVMS
            </h1>
            <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 500 }}>
              University Volunteer Management System
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link to="/login" className="btn btn-outline btn-sm">
            Login
          </Link>
          <Link to="/register" className="btn btn-primary btn-sm">
            Register
          </Link>
        </div>
      </header>

      {/* Hero Section with Campus Background */}
      <section style={{
        position: 'relative',
        minHeight: '540px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '72px 24px 56px',
        color: '#ffffff',
        backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(30, 58, 138, 0.86) 100%), url(${campusImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '44px',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.18,
            marginBottom: '20px'
          }}>
            Charotar University of Science & Technology
          </h2>

          <p style={{
            fontSize: '18px',
            color: '#e2e8f0',
            lineHeight: 1.65,
            maxWidth: '680px',
            margin: '0 auto'
          }}>
            Empowering students to connect with campus opportunities, coordinate university festivals,
            and build a verified volunteer leadership portfolio across all institutes and departments.
          </p>
        </div>
      </section>

      {/* Past Events & Campus Gallery Section */}
      <section style={{ maxWidth: '1140px', margin: '0 auto', padding: '64px 24px 72px', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{
            display: 'inline-block',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#2563eb',
            background: '#eff6ff',
            padding: '4px 12px',
            borderRadius: '9999px',
            marginBottom: '12px'
          }}>
            Campus Moments
          </span>
          <h3 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
            Past Events & Campus Gallery
          </h3>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '8px', maxWidth: '580px', margin: '8px auto 0' }}>
            Highlights from university festivals, volunteer drives, and leadership milestones across CHARUSAT.
          </p>
        </div>

        {isLoadingGallery ? (
          <div style={{ textAlign: 'center', padding: '48px 16px', color: '#64748b', fontSize: '14px' }}>
            Loading gallery...
          </div>
        ) : galleryImages.length === 0 ? (
          <div style={{
            background: '#ffffff',
            border: '1px dashed #cbd5e1',
            borderRadius: '16px',
            padding: '56px 24px',
            textAlign: 'center',
            color: '#64748b'
          }}>
            <ImageIcon size={40} color="#94a3b8" style={{ margin: '0 auto 12px' }} />
            <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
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
                  onClick={() => setActiveImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveImage(item);
                  }}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 6px rgba(15, 23, 42, 0.05)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <div style={{ height: '210px', background: '#f1f5f9', overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={galleryService.getImageUrl(item._id)}
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <span style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      background: 'rgba(15, 23, 42, 0.78)',
                      color: '#ffffff',
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      backdropFilter: 'blur(4px)'
                    }}>
                      {item.category}
                    </span>
                  </div>
                  <div style={{ padding: '18px 20px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: item.caption ? '6px' : 0 }}>
                      {item.title}
                    </h4>
                    {item.caption && (
                      <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.55 }}>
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
                  onClick={() => setActiveImage(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveImage(item);
                  }}
                  style={{
                    flex: '0 0 320px',
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 6px rgba(15, 23, 42, 0.05)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                  }}
                >
                  <div style={{ height: '210px', background: '#f1f5f9', overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={galleryService.getImageUrl(item._id)}
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <span style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      background: 'rgba(15, 23, 42, 0.78)',
                      color: '#ffffff',
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      backdropFilter: 'blur(4px)'
                    }}>
                      {item.category}
                    </span>
                  </div>
                  <div style={{ padding: '18px 20px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: item.caption ? '6px' : 0 }}>
                      {item.title}
                    </h4>
                    {item.caption && (
                      <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.55 }}>
                        {item.caption}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Lightbox Modal for Full-Size Image Preview */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            zIndex: 100
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              maxWidth: '820px',
              width: '100%',
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45)',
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
                borderRadius: '9999px',
                background: 'rgba(15, 23, 42, 0.75)',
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
              style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', background: '#0f172a', display: 'block' }}
            />
            <div style={{ padding: '18px 24px' }}>
              <span style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#2563eb',
                background: '#eff6ff',
                padding: '3px 10px',
                borderRadius: '9999px'
              }}>
                {activeImage.category}
              </span>
              <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', marginTop: '8px' }}>
                {activeImage.title}
              </h4>
              {activeImage.caption && (
                <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px', lineHeight: 1.5 }}>
                  {activeImage.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={{
        marginTop: 'auto',
        background: '#0f172a',
        color: '#94a3b8',
        padding: '36px 24px',
        borderTop: '1px solid #1e293b',
        fontSize: '13px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '15px' }}>CHARUSAT </span>
            <span>•</span>
            <span>University Volunteer Management System</span>
            <span>•</span>
            <Link to="/about" style={{ color: '#93c5fd', fontWeight: 600, textDecoration: 'none' }}>
              About
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
