import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User as UserIcon, Shield, GraduationCap, Briefcase, Menu } from 'lucide-react';
import logoImg from '../../assets/logo.png';

export const Navbar = ({ onToggleSidebar }) => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const getRoleBadge = () => {
    if (!role) return null;
    const r = role.toLowerCase();
    if (r === 'student') {
      return (
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'var(--color-primary-light)',
          color: 'var(--color-primary)',
          border: '1px solid var(--primary-200)',
          padding: '5px 12px',
          borderRadius: 'var(--radius-full)',
          fontSize: '12px',
          fontWeight: 600
        }}>
          <GraduationCap size={14} /> Student Portal
        </span>
      );
    }
    if (r === 'faculty') {
      return (
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'var(--color-accent-light)',
          color: 'var(--color-accent-hover)',
          border: '1px solid #FCD5B5',
          padding: '5px 12px',
          borderRadius: 'var(--radius-full)',
          fontSize: '12px',
          fontWeight: 600
        }}>
          <Briefcase size={14} /> Faculty Portal
        </span>
      );
    }
    return (
      <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: '#FEF2F2',
        color: '#DC2626',
        border: '1px solid #FECACA',
        padding: '5px 12px',
        borderRadius: 'var(--radius-full)',
        fontSize: '12px',
        fontWeight: 600
      }}>
        <Shield size={14} /> Administrator
      </span>
    );
  };

  return (
    <header className="uvms-navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          onClick={onToggleSidebar}
          style={{
            background: 'var(--color-bg)',
            border: '1px solid var(--border-light)',
            padding: '8px',
            borderRadius: 'var(--radius-btn)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-primary)',
            transition: 'all var(--transition-fast)'
          }}
          title="Toggle Navigation Menu"
          aria-label="Toggle Navigation Menu"
        >
          <Menu size={20} />
        </button>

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
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div className="user-text-hide">
          {getRoleBadge()}
        </div>

        {user && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            paddingLeft: '14px',
            borderLeft: '1px solid var(--border-light)'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '14px'
            }}>
              {user?.fullName ? user.fullName.charAt(0).toUpperCase() : <UserIcon size={18} />}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }} className="user-text-hide">
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text)' }}>
                {user?.fullName || 'User'}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                {user?.studentId || user?.email}
              </span>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="btn btn-outline btn-sm"
          style={{
            borderColor: '#FECACA',
            color: '#DC2626',
            borderRadius: 'var(--radius-btn)'
          }}
          title="Sign out of account"
        >
          <LogOut size={15} />
          <span className="user-text-hide">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
