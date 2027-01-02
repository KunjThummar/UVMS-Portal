import React, { useState, useEffect } from 'react';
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

  const { user, role, isFirstLogin, isLoading: authLoading, login } = useAuth();
  const { showSuccess } = useToast();
  const navigate = useNavigate();

  const detectedRole = getDetectedRoleLabel(email);

  useEffect(() => {
    if (authLoading || !user || !role) return;

    if (isFirstLogin) {
      navigate('/first-login-change-password', { replace: true });
      return;
    }

    if (role === 'admin') {
      navigate('/admin/dashboard', { replace: true });
    } else if (role === 'faculty') {
      navigate('/faculty/dashboard', { replace: true });
    } else {
      navigate('/student/dashboard', { replace: true });
    }
  }, [authLoading, user, role, isFirstLogin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const res = await authService.login(email, password);
      const token = res.token || res.data?.token;
      const user = res.user || res.data?.user;
      const role = res.role || res.data?.role;
      const isFirstLogin = Boolean(res.isFirstLogin ?? res.data?.isFirstLogin ?? user?.isFirstLogin);

      if (!token || !role) {
        throw new Error('Invalid login response from server.');
      }

      login(token, user, role, isFirstLogin);

      if (isFirstLogin) {
        navigate('/first-login-change-password', { replace: true });
        return;
      }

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

  if (authLoading) {
    return null;
  }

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
      {/* Centered Login Card */}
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
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text)' }}>Portal Login</h2>
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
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
