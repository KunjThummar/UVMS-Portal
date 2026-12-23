import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Calendar,
  ClipboardList,
  History,
  User,
  PlusCircle,
  Users,
  Building2,
  Building,
  GraduationCap,
  Compass,
  Image
} from 'lucide-react';

export const Sidebar = ({ isCollapsed, onCloseMobile }) => {
  const { role } = useAuth();
  const normalizedRole = role ? role.toLowerCase() : '';

  const getNavLinks = () => {
    if (normalizedRole === 'student') {
      return [
        { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/student/events', label: 'Browse Events', icon: Calendar },
        { to: '/student/applications', label: 'My Applications', icon: ClipboardList },
        { to: '/student/history', label: 'Participation History', icon: History },
        { to: '/student/profile', label: 'My Profile', icon: User },
      ];
    }

    if (normalizedRole === 'faculty') {
      return [
        { to: '/faculty/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/faculty/explore', label: 'Explore Events', icon: Compass },
        { to: '/faculty/events', label: 'Manage Events', icon: Calendar },
        { to: '/faculty/events/new', label: 'Create New Event', icon: PlusCircle },
        { to: '/faculty/profile', label: 'Faculty Profile', icon: User },
      ];
    }

    if (normalizedRole === 'admin') {
      return [
        { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
        { to: '/admin/events', label: 'Manage Events', icon: Calendar },
        { to: '/admin/applications', label: 'All Applications', icon: ClipboardList },
        { to: '/admin/students', label: 'Students Directory', icon: GraduationCap },
        { to: '/admin/faculty', label: 'Faculty Directory', icon: Users },
        { to: '/admin/institutes', label: 'Institutes', icon: Building2 },
        { to: '/admin/departments', label: 'Departments', icon: Building },
        { to: '/admin/gallery', label: 'Event Gallery', icon: Image },
      ];
    }

    return [];
  };

  const navLinks = getNavLinks();

  const handleLinkClick = () => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768 && onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <>
      {!isCollapsed && (
        <div
          className="uvms-sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside className={`uvms-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
        {navLinks.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={handleLinkClick}
              end={item.to.endsWith('/dashboard') || item.to === '/admin/dashboard'}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: isCollapsed ? '12px 0' : '11px 16px',
                justifyContent: isCollapsed ? 'center' : 'flex-start',
                borderRadius: 'var(--radius-btn)',
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                background: isActive ? 'var(--color-primary-light)' : 'transparent',
                fontFamily: 'var(--font-body)',
                fontWeight: isActive ? 600 : 500,
                fontSize: '14px',
                textDecoration: 'none',
                borderLeft: isActive && !isCollapsed ? '3px solid var(--color-accent)' : '3px solid transparent',
                transition: 'background var(--transition-fast), color var(--transition-fast)'
              })}
              title={item.label}
            >
              <Icon size={20} style={{ flexShrink: 0 }} />
              {!isCollapsed && (
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.label}
                </span>
              )}
            </NavLink>
          );
        })}
      </aside>
    </>
  );
};

export default Sidebar;
