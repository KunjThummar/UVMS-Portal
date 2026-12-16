import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import authService from '../../services/authService';
import logoImg from '../../assets/logo.png';
import campusImg from '../../assets/charusat-campus.jpg';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';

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

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { login } = useAuth();
  const { showSuccess } = useToast();
  const navigate = useNavigate();

  const detectedRole = getDetectedRoleLabel(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const res = await authService.login(email, password);
      const token = res.token || res.data?.token;
      const user = res.user || res.data?.user;
      const role = res.role || res.data?.role;

      if (!token || !role) {
        throw new Error('Invalid login response from server.');
      }

      login(token, user, role);

      const displayName = user?.fullName || (role === 'admin' ? 'Admin' : role === 'faculty' ? 'Faculty' : 'Student');
      showSuccess(`Welcome back, ${displayName}!`);

      if (role === 'admin') {
        navigate('/admin/dashboard');
      } else if (role === 'faculty') {
        navigate('/faculty/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0] ||
        err.message ||
        'Invalid email or password';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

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
            Serve, Lead, and Inspire at CHARUSAT
          </h2>
          <p style={{ fontSize: '15px', color: '#cbd5e1', lineHeight: 1.6 }}>
            Sign in with your official CHARUSAT email. Your portal role (Student, Faculty, or Admin) is automatically matched from your email domain.
          </p>
        </div>

        <div style={{ fontSize: '12px', color: '#94a3b8' }}>
          CHARUSAT • Charotar University of Science and Technology
        </div>
      </div>

      {/* Right Pane - Login Form */}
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
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>Portal Login</h2>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
            Enter your official CHARUSAT credentials to continue.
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
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label">Password</label>
              <Link
                to="/forgot-password"
                style={{ fontSize: '12px', color: '#2563eb', textDecoration: 'none', fontWeight: 500 }}
              >
                Forgot Password?
              </Link>
            </div>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                style={{ paddingLeft: '38px', paddingRight: '38px' }}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Lock
                size={16}
                color="#94a3b8"
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#94a3b8',
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: '12px' }}
            disabled={isLoading}
          >
            {isLoading ? (
              'Signing In...'
            ) : (
              <>
                <span>Sign In to Portal</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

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
          New to UVMS?{' '}
          <Link to="/register/student" style={{ color: '#2563eb', fontWeight: 600 }}>
            Student Registration
          </Link>
          {' • '}
          <Link to="/register/faculty" style={{ color: '#7c3aed', fontWeight: 600 }}>
            Faculty Registration
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
