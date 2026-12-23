import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';
import campusImg from '../../assets/charusat-campus.jpg';
import { GraduationCap, Briefcase, ArrowLeft, ArrowRight } from 'lucide-react';

export const RegisterPage = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.42)), url(${campusImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Centered Register Card */}
      <div
        className="fade-in-up"
        style={{
          width: '100%',
          maxWidth: '500px',
          background: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          padding: '36px 36px',
          boxShadow: 'var(--shadow-xl)',
        }}
      >
        <div style={{ marginBottom: '24px' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--color-text-muted)',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 500,
              marginBottom: '20px',
            }}
          >
            <ArrowLeft size={15} /> Back to University Home
          </Link>
          <div style={{ display: 'block' }}>
            <img
              src={logoImg}
              alt="CHARUSAT"
              style={{ height: '44px', objectFit: 'contain', marginBottom: '16px' }}
            />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text)' }}>Register</h2>
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
            Select your university account type to continue.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Link
            to="/register/student"
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '20px',
              textDecoration: 'none',
              border: '1px solid #e2e8f0',
              borderLeft: '4px solid #2563eb',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                background: '#eff6ff',
                color: '#2563eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <GraduationCap size={22} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>Student</div>
              <div style={{ fontSize: '13px', color: '#64748b' }}>
                Register to apply for volunteer & coordinator roles
              </div>
            </div>
            <ArrowRight size={18} color="#2563eb" />
          </Link>

          <Link
            to="/register/faculty"
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '20px',
              textDecoration: 'none',
              border: '1px solid #e2e8f0',
              borderLeft: '4px solid #7c3aed',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                background: '#faf5ff',
                color: '#7c3aed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Briefcase size={22} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>Faculty</div>
              <div style={{ fontSize: '13px', color: '#64748b' }}>
                Register to organize events and manage volunteers
              </div>
            </div>
            <ArrowRight size={18} color="#7c3aed" />
          </Link>
        </div>

        <div
          style={{
            marginTop: '28px',
            paddingTop: '20px',
            borderTop: '1px solid #e2e8f0',
            textAlign: 'center',
            fontSize: '13px',
            color: '#64748b',
          }}
        >
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#2563eb', fontWeight: 600 }}>
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
