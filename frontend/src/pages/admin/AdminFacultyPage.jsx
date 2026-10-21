import React, { useState, useEffect } from 'react';
import userService from '../../services/userService';
import instituteService from '../../services/instituteService';
import departmentService from '../../services/departmentService';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loader from '../../components/common/Loader';
import { Plus, Edit, Trash2, CheckCircle, XCircle, Phone, Mail, Users, Filter, Building } from 'lucide-react';

export const AdminFacultyPage = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [institutes, setInstitutes] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedInstitute, setSelectedInstitute] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [isLoadingMeta, setIsLoadingMeta] = useState(true);
  const [isLoadingFaculty, setIsLoadingFaculty] = useState(false);

  // Modals
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [facultyToDelete, setFacultyToDelete] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    facultyCode: '',
    email: '',
    mobileNumber: '',
    password: '',
    instituteId: '',
    departmentId: ''
  });

  const { showSuccess, showError } = useToast();

  // Load only institutes and departments on mount (do NOT load all faculty)
  const fetchMetadata = async () => {
    setIsLoadingMeta(true);
    try {
      const [instRes, deptRes] = await Promise.all([
        instituteService.listInstitutes(),
        departmentService.listDepartments()
      ]);
      setInstitutes(Array.isArray(instRes) ? instRes : (instRes.data || []));
      setDepartments(Array.isArray(deptRes) ? deptRes : (deptRes.data || []));
    } catch {
      showError('Failed to load institutes and departments');
    } finally {
      setIsLoadingMeta(false);
    }
  };

  useEffect(() => {
    fetchMetadata();
  }, []);

  // Fetch faculty strictly filtered by institute and department
  const fetchFaculty = async (instId, deptId) => {
    if (!instId || !deptId) {
      setFacultyList([]);
      return;
    }
    setIsLoadingFaculty(true);
    try {
      const facRes = await userService.listFaculty({
        instituteId: instId,
        departmentId: deptId
      });
      setFacultyList(Array.isArray(facRes) ? facRes : (facRes.data || []));
    } catch {
      showError('Failed to load faculty directory for selected department');
    } finally {
      setIsLoadingFaculty(false);
    }
  };

  // Filter departments for the directory filter bar
  const directoryDepartments = departments.filter((dept) => {
    const instId = dept.instituteId?._id || dept.instituteId;
    return String(instId) === String(selectedInstitute);
  });

  // Filter departments for the modal form based on the modal's selected institute
  const modalDepartments = departments.filter((dept) => {
    const instId = dept.instituteId?._id || dept.instituteId;
    return String(instId) === String(formData.instituteId);
  });

  const handleInstituteFilterChange = (e) => {
    const instId = e.target.value;
    setSelectedInstitute(instId);
    setSelectedDepartment('');
    setFacultyList([]);
  };

  const handleDepartmentFilterChange = (e) => {
    const deptId = e.target.value;
    setSelectedDepartment(deptId);
    if (deptId && selectedInstitute) {
      fetchFaculty(selectedInstitute, deptId);
    } else {
      setFacultyList([]);
    }
  };

  const handleResetFilter = () => {
    setSelectedInstitute('');
    setSelectedDepartment('');
    setFacultyList([]);
  };

  const handleOpenCreateModal = () => {
    setEditingFaculty(null);
    setFormData({
      fullName: '',
      facultyCode: '',
      email: '',
      mobileNumber: '',
      password: '',
      instituteId: selectedInstitute || '',
      departmentId: selectedDepartment || ''
    });
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (faculty) => {
    setEditingFaculty(faculty);
    setFormData({
      fullName: faculty.fullName || '',
      facultyCode: faculty.facultyCode || '',
      email: faculty.email || '',
      mobileNumber: faculty.mobileNumber || '',
      password: '',
      instituteId: faculty.instituteId?._id || faculty.instituteId || '',
      departmentId: faculty.departmentId?._id || faculty.departmentId || ''
    });
    setIsFormModalOpen(true);
  };

  const handleInstituteModalChange = (e) => {
    const newInstituteId = e.target.value;
    setFormData((prev) => ({
      ...prev,
      instituteId: newInstituteId,
      departmentId: '' // Reset department when institute changes in modal
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      if (editingFaculty) {
        const payload = {
          fullName: formData.fullName,
          facultyCode: formData.facultyCode.trim(),
          email: formData.email,
          mobileNumber: formData.mobileNumber,
          instituteId: formData.instituteId,
          departmentId: formData.departmentId
        };
        if (formData.password) payload.password = formData.password;

        await userService.updateFaculty(editingFaculty._id, payload);
        showSuccess(`Faculty ${formData.fullName} updated!`);
      } else {
        await userService.createFaculty({
          ...formData,
          facultyCode: formData.facultyCode.trim()
        });
        showSuccess(`Faculty member ${formData.fullName} created!`);
      }

      setIsFormModalOpen(false);

      // Auto sync directory to the faculty member's department if changed
      if (formData.instituteId && formData.departmentId) {
        setSelectedInstitute(formData.instituteId);
        setSelectedDepartment(formData.departmentId);
        fetchFaculty(formData.instituteId, formData.departmentId);
      } else if (selectedInstitute && selectedDepartment) {
        fetchFaculty(selectedInstitute, selectedDepartment);
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Operation failed';
      showError(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleToggleStatus = async (faculty) => {
    const newStatus = !faculty.isActive;
    try {
      await userService.toggleFacultyStatus(faculty._id, newStatus);
      showSuccess(`Faculty status updated to ${newStatus ? 'Active' : 'Inactive'}.`);
      if (selectedInstitute && selectedDepartment) {
        fetchFaculty(selectedInstitute, selectedDepartment);
      }
    } catch {
      showError('Failed to toggle faculty status');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!facultyToDelete) return;
    setIsProcessing(true);
    try {
      await userService.deleteFaculty(facultyToDelete._id);
      showSuccess(`Faculty member ${facultyToDelete.fullName} removed.`);
      setFacultyToDelete(null);
      if (selectedInstitute && selectedDepartment) {
        fetchFaculty(selectedInstitute, selectedDepartment);
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to delete faculty';
      showError(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const activeInstituteObj = institutes.find((i) => String(i._id) === String(selectedInstitute));
  const activeDepartmentObj = departments.find((d) => String(d._id) === String(selectedDepartment));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Faculty Directory</h1>
          <p className="page-subtitle">Manage university faculty members, contact phone numbers, and departments.</p>
        </div>
        <button onClick={handleOpenCreateModal} className="btn btn-primary">
          <Plus size={16} /> Add Faculty
        </button>
      </div>

      {/* Cascading Filter Bar */}
      <div className="card" style={{ marginBottom: '24px', padding: '16px 20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={18} color="#2563eb" />
            <span style={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
              Filter Directory:
            </span>
          </div>

          {/* Select Institute */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: '240px' }}>
            <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569', whiteSpace: 'nowrap' }}>
              Institute <span style={{ color: '#ef4444' }}>*</span>:
            </label>
            <select
              className="form-select"
              value={selectedInstitute}
              onChange={handleInstituteFilterChange}
              style={{ flex: 1 }}
            >
              <option value="">-- Select Institute --</option>
              {institutes.map((inst) => (
                <option key={inst._id} value={inst._id}>
                  {inst.code} - {inst.name}
                </option>
              ))}
            </select>
          </div>

          {/* Select Department (Cascaded under selected institute) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: '240px' }}>
            <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569', whiteSpace: 'nowrap' }}>
              Department <span style={{ color: '#ef4444' }}>*</span>:
            </label>
            <select
              className="form-select"
              value={selectedDepartment}
              onChange={handleDepartmentFilterChange}
              disabled={!selectedInstitute}
              style={{
                flex: 1,
                opacity: !selectedInstitute ? 0.6 : 1,
                cursor: !selectedInstitute ? 'not-allowed' : 'pointer'
              }}
            >
              <option value="">
                {!selectedInstitute ? '-- Select Institute First --' : '-- Select Department --'}
              </option>
              {directoryDepartments.map((dept) => (
                <option key={dept._id} value={dept._id}>
                  {dept.code} - {dept.name}
                </option>
              ))}
            </select>
          </div>

          {(selectedInstitute || selectedDepartment) && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleResetFilter}
              style={{ padding: '6px 12px', fontSize: '12px' }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Directory Content Area */}
      {isLoadingMeta ? (
        <Loader message="Loading directory filters..." />
      ) : !selectedInstitute ? (
        <div className="card" style={{ textAlign: 'center', padding: '56px 20px', color: '#64748b' }}>
          <Building size={44} color="#94a3b8" style={{ margin: '0 auto 14px' }} />
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
            Select Institute & Department
          </h3>
          <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '440px', margin: '0 auto' }}>
            To ensure optimal performance and avoid loading large datasets, please select an Institute and Department above to view faculty members.
          </p>
        </div>
      ) : !selectedDepartment ? (
        <div className="card" style={{ textAlign: 'center', padding: '56px 20px', color: '#64748b' }}>
          <Users size={44} color="#94a3b8" style={{ margin: '0 auto 14px' }} />
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
            Select Department
          </h3>
          <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '440px', margin: '0 auto' }}>
            Please select a department under {activeInstituteObj?.code || 'this institute'} to view its faculty directory.
          </p>
        </div>
      ) : isLoadingFaculty ? (
        <Loader message="Loading faculty members for selected department..." />
      ) : facultyList.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px 20px', color: '#64748b' }}>
          <Users size={40} color="#cbd5e1" style={{ margin: '0 auto 14px' }} />
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
            No Faculty Registered
          </h3>
          <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
            No faculty members found in {activeInstituteObj?.code} • {activeDepartmentObj?.name}.
          </p>
          <button onClick={handleOpenCreateModal} className="btn btn-primary btn-sm">
            <Plus size={14} /> Add Faculty to this Department
          </button>
        </div>
      ) : (
        <div className="table-container">
          <div
            style={{
              padding: '12px 18px',
              background: '#f8fafc',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#334155' }}>
              Showing {facultyList.length} faculty member{facultyList.length !== 1 ? 's' : ''} in{' '}
              <strong style={{ color: '#0f172a' }}>{activeInstituteObj?.code} • {activeDepartmentObj?.name}</strong>
            </span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Faculty Name</th>
                <th>Contact</th>
                <th>Institute & Dept</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {facultyList.map((fac) => (
                <tr key={fac._id}>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '14px' }}>
                        {fac.fullName}
                      </span>
                      <span style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>
                        Code: {fac.facultyCode || 'N/A'}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '12px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#334155' }}>
                        <Phone size={12} color="#2563eb" /> {fac.mobileNumber || 'N/A'}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#64748b' }}>
                        <Mail size={12} /> {fac.email}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontSize: '13px', color: '#334155' }}>
                      {fac.instituteId?.code || '—'} • {fac.departmentId?.name || '—'}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(fac)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '12px',
                        fontWeight: 600,
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        background: fac.isActive ? '#ecfdf5' : '#fef2f2',
                        color: fac.isActive ? '#047857' : '#b91c1c',
                        border: '1px solid',
                        borderColor: fac.isActive ? '#a7f3d0' : '#fecaca'
                      }}
                    >
                      {fac.isActive ? <CheckCircle size={12} /> : <XCircle size={12} />}
                      {fac.isActive ? 'Active' : 'Deactivated'}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ padding: '6px 8px' }}
                        onClick={() => handleOpenEditModal(fac)}
                        title="Edit faculty member"
                      >
                        <Edit size={13} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        style={{ padding: '6px 8px' }}
                        onClick={() => setFacultyToDelete(fac)}
                        title="Delete faculty member"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add / Edit Faculty Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={editingFaculty ? 'Edit Faculty Record' : 'Register Faculty Coordinator'}
        maxWidth="540px"
      >
        <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Dr. / Prof. Full Name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Faculty Code *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. FAC-CE-001"
                value={formData.facultyCode}
                onChange={(e) => setFormData({ ...formData, facultyCode: e.target.value })}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Official Email *</label>
              <input
                type="email"
                className="form-input"
                placeholder="name@charusat.ac.in"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Mobile Number *</label>
              <input
                type="tel"
                className="form-input"
                maxLength="10"
                placeholder="10-digit number"
                value={formData.mobileNumber}
                onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {/* Institute Select in Modal */}
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Institute *</label>
              <select
                className="form-select"
                value={formData.instituteId}
                onChange={handleInstituteModalChange}
                required
              >
                <option value="">-- Select Institute --</option>
                {institutes.map((inst) => (
                  <option key={inst._id} value={inst._id}>
                    {inst.code} - {inst.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Cascaded Department Select in Modal */}
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Department *</label>
              <select
                className="form-select"
                value={formData.departmentId}
                onChange={(e) => setFormData({ ...formData, departmentId: e.target.value })}
                disabled={!formData.instituteId}
                required
              >
                {!formData.instituteId ? (
                  <option value="">-- Select Institute First --</option>
                ) : modalDepartments.length === 0 ? (
                  <option value="">No departments available</option>
                ) : (
                  <>
                    <option value="">-- Select Department --</option>
                    {modalDepartments.map((dept) => (
                      <option key={dept._id} value={dept._id}>
                        {dept.code} - {dept.name}
                      </option>
                    ))}
                  </>
                )}
              </select>
            </div>
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">{editingFaculty ? 'New Password (Optional)' : 'Password *'}</label>
            <input
              type="password"
              className="form-input"
              placeholder={editingFaculty ? 'Leave blank to keep unchanged' : 'Min 6 chars'}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required={!editingFaculty}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setIsFormModalOpen(false)}
              disabled={isProcessing}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-sm"
              disabled={isProcessing}
            >
              {isProcessing ? 'Saving...' : editingFaculty ? 'Update Faculty' : 'Create Faculty'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(facultyToDelete)}
        onClose={() => setFacultyToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Faculty Account"
        message={`Are you sure you want to permanently delete faculty member "${facultyToDelete?.fullName}"?`}
        confirmText="Delete Faculty"
        isDestructive={true}
        isLoading={isProcessing}
      />
    </div>
  );
};

export default AdminFacultyPage;
