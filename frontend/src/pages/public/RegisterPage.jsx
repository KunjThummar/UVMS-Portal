import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';
import campusImg from '../../assets/charusat-campus.jpg';
import { GraduationCap, Briefcase, ArrowLeft, ArrowRight } from 'lucide-react';

export const RegisterPage = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#f8fafc' }}>
      {/* Left Pane - Campus Background */}
      <div
        style={{
          flex: '1',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '48px',
          position: 'relative',
          backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.88) 0%, rgba(30, 58, 138, 0.88) 100%), url(${campusImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#ffffff',
        }}
        className="auth-campus-pane"
      >
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#e2e8f0',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          <ArrowLeft size={16} /> Back to University Home
        </Link>

        <div style={{ maxWidth: '460px' }}>
          <h2
            style={{
              fontSize: '32px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
              marginBottom: '14px',
            }}
          >
            Create Your University Account
          </h2>
          <p style={{ fontSize: '15px', color: '#cbd5e1', lineHeight: 1.6 }}>
            Join the University Volunteer Management System to participate in campus events or coordinate volunteer teams.
          </p>
        </div>

        <div style={{ fontSize: '12px', color: '#94a3b8' }}>
          CHARUSAT • Charotar University of Science and Technology
        </div>
      </div>

      {/* Right Pane - Role Selection */}
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          background: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '48px 40px',
          boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.05)',
        }}
      >
        <div style={{ marginBottom: '28px' }}>
          <img
            src={logoImg}
            alt="CHARUSAT"
            style={{ height: '48px', objectFit: 'contain', marginBottom: '20px' }}
          />
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>Register</h2>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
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
