import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import studentService from '../../services/studentService';
import StatusBadge from '../../components/common/StatusBadge';
import RoleBadge from '../../components/common/RoleBadge';
import Loader from '../../components/common/Loader';
import {
  Calendar,
  ClipboardList,
  CheckCircle2,
  Clock,
  History,
  ArrowRight,
  Sparkles,
  Phone
} from 'lucide-react';
import { formatDate } from '../../utils/dateUtils';

export const StudentDashboardPage = () => {
  const { user } = useAuth();
  const { showError } = useToast();

  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [eligibleEventsCount, setEligibleEventsCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [profileRes, appsRes, eventsRes] = await Promise.all([
          studentService.getProfile(),
          studentService.getMyApplications(),
          studentService.getEligibleEvents({ status: 'Open' })
        ]);

        setProfile(profileRes.data || null);
        setApplications(appsRes.data || []);
        setEligibleEventsCount(eventsRes.data ? eventsRes.data.length : 0);
      } catch {
        showError('Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (isLoading) {
    return <Loader message="Loading student dashboard..." />;
  }

  const approvedCount = applications.filter((a) => a.status === 'Approved').length;
  const pendingCount = applications.filter((a) => a.status === 'Pending').length;

  return (
    <div className="fade-in-up">
      {/* Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #123E6A 0%, #1E548A 100%)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px 32px',
        color: '#ffffff',
        marginBottom: '28px',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '26px',
            fontWeight: 700,
            color: '#ffffff',
            marginBottom: '8px',
            letterSpacing: '-0.02em'
          }}>
            Welcome, {profile?.fullName || user?.fullName}!
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', fontSize: '13px', color: '#E2E8F0' }}>
            <span><strong>ID:</strong> {profile?.studentId || user?.studentId}</span>
            <span>•</span>
            <span>{profile?.instituteId?.code || '—'} • {profile?.departmentId?.name || '—'}</span>
            <span>•</span>
            <span>Semester {profile?.semester}</span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Phone size={13} /> {profile?.mobileNumber || 'No mobile set'}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/student/events" className="btn btn-accent">
            <span>Browse Open Events</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
            <Calendar size={24} />
          </div>
          <div>
            <div className="stat-val">{eligibleEventsCount}</div>
            <div className="stat-label">Open Eligible Events</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}>
            <ClipboardList size={24} />
          </div>
          <div>
            <div className="stat-val">{applications.length}</div>
            <div className="stat-label">Total Applications</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#FFFBEB', color: '#D97706' }}>
            <Clock size={24} />
          </div>
          <div>
            <div className="stat-val">{pendingCount}</div>
            <div className="stat-label">Pending Decisions</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#ECFDF5', color: '#059669' }}>
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div className="stat-val">{profile?.totalParticipations ?? approvedCount}</div>
            <div className="stat-label">Past Participations</div>
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '28px' }}>
        <Link to="/student/events" className="card card-interactive" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 'var(--radius-md)' }}>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text)' }}>Explore Opportunities</h4>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Find events and apply for Coordinator or Volunteer positions</p>
          </div>
          <ArrowRight size={20} color="#123E6A" />
        </Link>

        <Link to="/student/history" className="card card-interactive" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 'var(--radius-md)' }}>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text)' }}>Participation History</h4>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Review your role breakdown and past volunteer record</p>
          </div>
          <History size={20} color="#F47920" />
        </Link>
      </div>

      {/* Recent Applications Section */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">My Recent Applications</h3>
          <Link to="/student/applications" style={{ fontSize: '13px', color: 'var(--color-primary)', fontWeight: 600 }}>
            View All ({applications.length}) →
          </Link>
        </div>

        {applications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '36px 16px', color: 'var(--color-text-muted)', fontSize: '14px' }}>
            You have not applied to any events yet.
            <div style={{ marginTop: '14px' }}>
              <Link to="/student/events" className="btn btn-primary btn-sm">
                Browse Opportunities Now
              </Link>
            </div>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Event Title</th>
                  <th>Event Date</th>
                  <th>Applied Role</th>
                  <th>Submission Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.slice(0, 5).map((app) => (
                  <tr key={app._id}>
                    <td style={{ fontWeight: 500, color: 'var(--color-text)' }}>
                      {app.eventId?.title || 'Unknown Event'}
                    </td>
                    <td>
                      {formatDate(app.eventId?.eventDate)}
                    </td>
                    <td>
                      <RoleBadge role={app.appliedRole} />
                    </td>
                    <td style={{ color: 'var(--color-text-muted)' }}>
                      {formatDate(app.appliedAt)}
                    </td>
                    <td>
                      <StatusBadge status={app.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboardPage;
