import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';
import { ArrowLeft, Code2, ShieldCheck, Users } from 'lucide-react';

const TEAM_GROUPS = [
  {
    title: 'Main Coordinators',
    icon: ShieldCheck,
    accent: '#0f172a',
    accentBg: '#f1f5f9',
    accentBorder: '#cbd5e1',
    members: [
      {
        name: 'Dr. Nikita Bhatt',
        initials: 'NB',
        role: 'HOD, CE'
      }
    ]
  },
  {
    title: 'Faculty Core Team',
    icon: Users,
    accent: '#7c3aed',
    accentBg: '#faf5ff',
    accentBorder: '#ddd6fe',
    members: [
      {
        name: 'Prof. Sarita Thummar',
        initials: 'ST',
        role: 'Faculty Core Team'
      },
      {
        name: 'Prof. Rikita Choksi',
        initials: 'RC',
        role: 'Faculty Core Team'
      }
    ]
  },
  {
    title: 'Current Development Team',
    icon: Code2,
    accent: '#2563eb',
    accentBg: '#eff6ff',
    accentBorder: '#bfdbfe',
    members: [
      {
        name: 'Kunj Thummar',
        initials: 'KT',
        role: 'Full Stack Developer',
        id: '24CE128'
      },
      {
        name: 'Jayrajsinh Barad',
        initials: 'JB',
        role: 'Full Stack Developer',
        id: '24CE006'
      }
    ]
  }
];

export const AboutPage = () => {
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
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none' }}>
          <img src={logoImg} alt="CHARUSAT Logo" style={{ height: '48px', objectFit: 'contain' }} />
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', lineHeight: 1.1 }}>
              CHARUSAT UVMS
            </h1>
            <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 500 }}>
              University Volunteer Management System
            </span>
          </div>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link to="/" className="btn btn-outline btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ArrowLeft size={14} /> Home
          </Link>
          <Link to="/login" className="btn btn-outline btn-sm">
            Login
          </Link>
          <Link to="/register" className="btn btn-primary btn-sm">
            Register
          </Link>
        </div>
      </header>

      {/* About & Team Content */}
      <main style={{ maxWidth: '1140px', margin: '0 auto', padding: '56px 24px 72px', width: '100%', flex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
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
            About & Team
          </span>
          <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
            About CHARUSAT UVMS
          </h2>
          <p style={{ fontSize: '15px', color: '#64748b', maxWidth: '660px', margin: '12px auto 0', lineHeight: 1.65 }}>
            The CHARUSAT University Volunteer Management System is built to streamline event volunteering,
            coordinator recruitment, and participation tracking across all institutes and departments.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {TEAM_GROUPS.map((group) => {
            const GroupIcon = group.icon;
            return (
              <section key={group.title}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '18px'
                }}>
                  <div style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '9px',
                    background: group.accentBg,
                    border: `1px solid ${group.accentBorder}`,
                    color: group.accent,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <GroupIcon size={17} />
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>
                    {group.title}
                  </h3>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
                  gap: '20px'
                }}>
                  {group.members.map((member) => (
                    <div
                      key={member.name}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '14px',
                        padding: '22px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        boxShadow: '0 2px 6px rgba(15, 23, 42, 0.05)'
                      }}
                    >
                      <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '12px',
                        background: group.accentBg,
                        border: `1px solid ${group.accentBorder}`,
                        color: group.accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '15px',
                        fontWeight: 800,
                        flexShrink: 0
                      }}>
                        {member.initials}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', lineHeight: 1.3 }}>
                          {member.name}
                        </div>
                        <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px', fontWeight: 500 }}>
                          {member.role}
                        </div>
                        {member.id && (
                          <span style={{
                            display: 'inline-block',
                            marginTop: '8px',
                            fontSize: '11px',
                            fontWeight: 700,
                            color: group.accent,
                            background: group.accentBg,
                            border: `1px solid ${group.accentBorder}`,
                            padding: '2px 9px',
                            borderRadius: '9999px',
                            letterSpacing: '0.03em'
                          }}>
                            {member.id}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>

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
            <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '15px' }}>CHARUSAT</span>
            <span>•</span>
            <span>Charotar University of Science and Technology, Changa - 388421</span>
          </div>
          <p>© {new Date().getFullYear()} CHARUSAT University Volunteer Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;
