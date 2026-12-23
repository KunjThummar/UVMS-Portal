import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import adminEventService from '../../services/adminEventService';
import userService from '../../services/userService';
import instituteService from '../../services/instituteService';
import departmentService from '../../services/departmentService';
import { useToast } from '../../context/ToastContext';
import Loader from '../../components/common/Loader';
import {
  Shield,
  Calendar,
  ClipboardList,
  GraduationCap,
  Users,
  Building2,
  Building,
  ArrowRight
} from 'lucide-react';

export const AdminDashboardPage = () => {
  const [counts, setCounts] = useState({
    events: 0,
    applications: 0,
    students: 0,
    faculty: 0,
    institutes: 0,
    departments: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  const { showError } = useToast();

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const [evRes, appRes, studRes, facRes, instRes, deptRes] = await Promise.all([
          adminEventService.getAllEvents(),
          adminEventService.getAllApplications(),
          userService.listStudents(),
          userService.listFaculty(),
          instituteService.listInstitutes(),
          departmentService.listDepartments()
        ]);

        const instList = Array.isArray(instRes) ? instRes : (instRes.data || []);
        const deptList = Array.isArray(deptRes) ? deptRes : (deptRes.data || []);

        setCounts({
          events: evRes.data?.length || 0,
          applications: appRes.data?.length || 0,
          students: studRes.data?.length || 0,
          faculty: facRes.data?.length || 0,
          institutes: instList.length,
          departments: deptList.length
        });
      } catch {
        showError('Could not fetch administrator statistics');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAdminStats();
  }, []);

  if (isLoading) {
    return <Loader message="Loading platform overview..." />;
  }

  return (
    <div className="fade-in-up">
      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #172B4D 0%, #123E6A 100%)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px 32px',
        color: '#ffffff',
        marginBottom: '28px',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '26px',
            fontWeight: 700,
            color: '#ffffff',
            marginBottom: '6px'
          }}>
            CHARUSAT University Control Hub
          </h1>
          <p style={{ fontSize: '14px', color: '#CBD5E1' }}>
            Platform-wide governance, event supervision, user accounts, and university structure.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link to="/admin/institutes" className="btn btn-accent btn-sm">
            <Building2 size={15} /> Manage Institutes
          </Link>
          <Link
            to="/admin/events"
            className="btn btn-sm"
            style={{
              background: 'rgba(255, 255, 255, 0.14)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.25)'
            }}
          >
            <Calendar size={15} /> Supervise Events
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
            <GraduationCap size={24} />
          </div>
          <div>
            <div className="stat-val">{counts.students}</div>
            <div className="stat-label">Registered Students</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}>
            <Users size={24} />
          </div>
          <div>
            <div className="stat-val">{counts.faculty}</div>
            <div className="stat-label">Faculty Coordinators</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#ECFDF5', color: '#059669' }}>
            <Calendar size={24} />
          </div>
          <div>
            <div className="stat-val">{counts.events}</div>
            <div className="stat-label">Total Platform Events</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#FFFBEB', color: '#D97706' }}>
            <ClipboardList size={24} />
          </div>
          <div>
            <div className="stat-val">{counts.applications}</div>
            <div className="stat-label">Processed Applications</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#F1F5F9', color: 'var(--color-text)' }}>
            <Building2 size={24} />
          </div>
          <div>
            <div className="stat-val">{counts.institutes}</div>
            <div className="stat-label">University Institutes</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'var(--color-bg)', color: 'var(--color-text-muted)' }}>
            <Building size={24} />
          </div>
          <div>
            <div className="stat-val">{counts.departments}</div>
            <div className="stat-label">Active Departments</div>
          </div>
        </div>
      </div>

      {/* Quick Access Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        <Link to="/admin/students" className="card card-interactive" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 'var(--radius-md)' }}>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text)' }}>Students Directory</h4>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Inspect student records, mobile numbers, active status</p>
          </div>
          <ArrowRight size={20} color="#123E6A" />
        </Link>

        <Link to="/admin/faculty" className="card card-interactive" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 'var(--radius-md)' }}>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text)' }}>Faculty Directory</h4>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Manage faculty coordinators and department allocations</p>
          </div>
          <ArrowRight size={20} color="#F47920" />
        </Link>

        <Link to="/admin/applications" className="card card-interactive" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 'var(--radius-md)' }}>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-text)' }}>Master Applications</h4>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>View all volunteer and coordinator applications across events</p>
          </div>
          <ArrowRight size={20} color="#059669" />
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
