import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import authService from '../../services/authService';
import logoImg from '../../assets/logo.png';
import campusImg from '../../assets/charusat-campus.jpg';
import { Mail, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

const getDetectedRoleLabel = (email) => {
  const normalized = email.trim().toLowerCase();
  if (normalized.endsWith('@charusat.edu.in')) {
    return { label: 'Student Portal', color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' };
  }
  if (normalized.endsWith('@charusat.ac.in')) {
    return { label: 'Faculty / Admin Portal', color: '#7c3aed', bg: '#faf5ff', border: '#ddd6fe' };
  }
  return null;
};

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const detectedRole = getDetectedRoleLabel(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      await authService.forgotPassword(email);
      setIsSubmitted(true);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to send reset link. Please check your email.';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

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
      {/* Centered Forgot Password Card */}
      <div
        className="fade-in-up"
        style={{
          width: '100%',
          maxWidth: '480px',
          background: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          padding: '36px 36px',
          boxShadow: 'var(--shadow-xl)',
        }}
      >
        <div style={{ marginBottom: '20px' }}>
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
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text)' }}>Forgot Password</h2>
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
            We&apos;ll send a password reset link to your official CHARUSAT email.
          </p>
        </div>

        {errorMsg && (
          <div
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              padding: '12px 14px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 500,
              marginBottom: '20px',
            }}
          >
            {errorMsg}
          </div>
        )}

        {isSubmitted ? (
          <div
            style={{
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
              borderRadius: '12px',
              padding: '24px',
              textAlign: 'center',
            }}
          >
            <CheckCircle2 size={44} color="#16a34a" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#166534', marginBottom: '8px' }}>
              Check Your Inbox
            </h3>
            <p style={{ fontSize: '14px', color: '#15803d', lineHeight: 1.5, marginBottom: '20px' }}>
              If an account exists for <strong>{email}</strong>, a password reset link has been sent. Please check your inbox and spam folder.
            </p>
            <Link
              to="/login"
              className="btn btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
            >
              <ArrowLeft size={16} /> Return to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label">University Email</label>
                {detectedRole && (
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: detectedRole.color,
                      background: detectedRole.bg,
                      border: `1px solid ${detectedRole.border}`,
                      padding: '2px 8px',
                      borderRadius: '9999px',
                    }}
                  >
                    {detectedRole.label}
                  </span>
                )}
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  className="form-input"
                  style={{ paddingLeft: '38px' }}
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Mail
                  size={16}
                  color="#94a3b8"
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                />
              </div>
              <span style={{ fontSize: '11px', color: '#64748b', display: 'block', marginTop: '6px' }}>
                Must be an official @charusat.edu.in or @charusat.ac.in email
              </span>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '12px' }}
              disabled={isLoading}
            >
              {isLoading ? (
                'Sending Link...'
              ) : (
                <>
                  <span>Send Reset Link</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>
        )}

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
          Remembered your password?{' '}
          <Link to="/login" style={{ color: '#2563eb', fontWeight: 600 }}>
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
