import React, { useState, useEffect } from 'react';
import userService from '../../services/userService';
import instituteService from '../../services/instituteService';
import departmentService from '../../services/departmentService';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Loader from '../../components/common/Loader';
import { Plus, Edit, Trash2, CheckCircle, XCircle, Phone, Mail, GraduationCap, Filter, Building } from 'lucide-react';

export const AdminStudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [institutes, setInstitutes] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedInstitute, setSelectedInstitute] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [isLoadingMeta, setIsLoadingMeta] = useState(true);
  const [isLoadingStudents, setIsLoadingStudents] = useState(false);

  // Modals
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    email: '',
    mobileNumber: '',
    password: '',
    instituteId: '',
    departmentId: '',
    semester: 1
  });

  const { showSuccess, showError } = useToast();

  // Load only institutes and departments on mount (do NOT load all students)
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

  // Fetch students strictly filtered by institute and department
  const fetchStudents = async (instId, deptId) => {
    if (!instId || !deptId) {
      setStudents([]);
      return;
    }
    setIsLoadingStudents(true);
    try {
      const studRes = await userService.listStudents({
        instituteId: instId,
        departmentId: deptId
      });
      setStudents(Array.isArray(studRes) ? studRes : (studRes.data || []));
    } catch {
      showError('Failed to load students directory for selected department');
    } finally {
      setIsLoadingStudents(false);
    }
  };

  // Filter departments for the directory filter bar
  const directoryDepartments = departments.filter((dept) => {
    const instId = dept.instituteId?._id || dept.instituteId;
    return String(instId) === String(selectedInstitute);
  });

  // Filter departments for the modal form
  const availableDepartments = departments.filter((dept) => {
    const instId = dept.instituteId?._id || dept.instituteId;
    return String(instId) === String(formData.instituteId);
  });

  const handleInstituteFilterChange = (e) => {
    const instId = e.target.value;
    setSelectedInstitute(instId);
    setSelectedDepartment('');
    setStudents([]);
  };

  const handleDepartmentFilterChange = (e) => {
    const deptId = e.target.value;
    setSelectedDepartment(deptId);
    if (deptId && selectedInstitute) {
      fetchStudents(selectedInstitute, deptId);
    } else {
      setStudents([]);
    }
  };

  const handleResetFilter = () => {
    setSelectedInstitute('');
    setSelectedDepartment('');
    setStudents([]);
  };

  const handleOpenCreateModal = () => {
    setEditingStudent(null);
    setFormData({
      fullName: '',
      studentId: '',
      email: '',
      mobileNumber: '',
      password: '',
      instituteId: selectedInstitute || '',
      departmentId: selectedDepartment || '',
      semester: 1
    });
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (student) => {
    setEditingStudent(student);
    setFormData({
      fullName: student.fullName || '',
      studentId: student.studentId || '',
      email: student.email || '',
      mobileNumber: student.mobileNumber || '',
      password: '',
      instituteId: student.instituteId?._id || student.instituteId || '',
      departmentId: student.departmentId?._id || student.departmentId || '',
      semester: student.semester || 1
    });
    setIsFormModalOpen(true);
  };

  const handleInstituteChange = (e) => {
    const newInstituteId = e.target.value;
    setFormData((prev) => ({
      ...prev,
      instituteId: newInstituteId,
      departmentId: '' // Reset department when institute changes
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      if (editingStudent) {
        const updatePayload = {
          fullName: formData.fullName,
          studentId: formData.studentId,
          email: formData.email,
          mobileNumber: formData.mobileNumber,
          instituteId: formData.instituteId,
          departmentId: formData.departmentId,
          semester: Number(formData.semester)
        };
        if (formData.password) updatePayload.password = formData.password;

        await userService.updateStudent(editingStudent._id, updatePayload);
        showSuccess(`Student ${formData.fullName} updated!`);
      } else {
        await userService.createStudent({
          ...formData,
          semester: Number(formData.semester)
        });
        showSuccess(`Student ${formData.fullName} created successfully!`);
      }

      setIsFormModalOpen(false);

      // Auto sync directory to the student's department if changed
      if (formData.instituteId && formData.departmentId) {
        setSelectedInstitute(formData.instituteId);
        setSelectedDepartment(formData.departmentId);
        fetchStudents(formData.instituteId, formData.departmentId);
      } else if (selectedInstitute && selectedDepartment) {
        fetchStudents(selectedInstitute, selectedDepartment);
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Operation failed';
      showError(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleToggleStatus = async (student) => {
    const newStatus = !student.isActive;
    try {
      await userService.toggleStudentStatus(student._id, newStatus);
      showSuccess(`Student account marked as ${newStatus ? 'Active' : 'Inactive'}.`);
      if (selectedInstitute && selectedDepartment) {
        fetchStudents(selectedInstitute, selectedDepartment);
      }
    } catch {
      showError('Failed to update student status');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!studentToDelete) return;
    setIsProcessing(true);
    try {
      await userService.deleteStudent(studentToDelete._id);
      showSuccess(`Student ${studentToDelete.fullName} removed.`);
      setStudentToDelete(null);
      if (selectedInstitute && selectedDepartment) {
        fetchStudents(selectedInstitute, selectedDepartment);
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to delete student';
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
          <h1 className="page-title">Students Directory</h1>
          <p className="page-subtitle">Manage university student records, contact numbers, and access status.</p>
        </div>
        <button onClick={handleOpenCreateModal} className="btn btn-primary">
          <Plus size={16} /> Add Student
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
            To ensure optimal performance and avoid loading large datasets, please select an Institute and Department above to view student records.
          </p>
        </div>
      ) : !selectedDepartment ? (
        <div className="card" style={{ textAlign: 'center', padding: '56px 20px', color: '#64748b' }}>
          <GraduationCap size={44} color="#94a3b8" style={{ margin: '0 auto 14px' }} />
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
            Select Department
          </h3>
          <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '440px', margin: '0 auto' }}>
            Please select a department under {activeInstituteObj?.code || 'this institute'} to view its student directory.
          </p>
        </div>
      ) : isLoadingStudents ? (
        <Loader message="Loading students for selected department..." />
      ) : students.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px 20px', color: '#64748b' }}>
          <GraduationCap size={40} color="#cbd5e1" style={{ margin: '0 auto 14px' }} />
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
            No Students Registered
          </h3>
          <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
            No students found in {activeInstituteObj?.code} • {activeDepartmentObj?.name}.
          </p>
          <button onClick={handleOpenCreateModal} className="btn btn-primary btn-sm">
            <Plus size={14} /> Add Student to this Department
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
              Showing {students.length} student{students.length !== 1 ? 's' : ''} in{' '}
              <strong style={{ color: '#0f172a' }}>{activeInstituteObj?.code} • {activeDepartmentObj?.name}</strong>
            </span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Student Info</th>
                <th>Contact</th>
                <th>Institute & Dept</th>
                <th>Semester</th>
                <th>Account Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((st) => (
                <tr key={st._id}>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '14px' }}>
                        {st.fullName}
                      </span>
                      <span style={{ fontSize: '12px', color: '#64748b' }}>
                        ID: {st.studentId}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '12px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#334155' }}>
                        <Phone size={12} color="#2563eb" /> {st.mobileNumber || 'N/A'}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#64748b' }}>
                        <Mail size={12} /> {st.email}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontSize: '13px', color: '#334155' }}>
                      {st.instituteId?.code || '—'} • {st.departmentId?.name || '—'}
                    </span>
                  </td>
                  <td style={{ fontSize: '13px', fontWeight: 600, color: '#475569' }}>
                    Sem {st.semester}
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(st)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '12px',
                        fontWeight: 600,
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        background: st.isActive ? '#ecfdf5' : '#fef2f2',
                        color: st.isActive ? '#047857' : '#b91c1c',
                        border: '1px solid',
                        borderColor: st.isActive ? '#a7f3d0' : '#fecaca'
                      }}
                      title="Click to toggle account status"
                    >
                      {st.isActive ? <CheckCircle size={12} /> : <XCircle size={12} />}
                      {st.isActive ? 'Active' : 'Deactivated'}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ padding: '6px 8px' }}
                        onClick={() => handleOpenEditModal(st)}
                        title="Edit student"
                      >
                        <Edit size={13} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        style={{ padding: '6px 8px' }}
                        onClick={() => setStudentToDelete(st)}
                        title="Delete student"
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

      {/* Add / Edit Student Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={editingStudent ? 'Edit Student Record' : 'Register New Student'}
        maxWidth="560px"
      >
        <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                className="form-input"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
              />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Student ID *</label>
              <input
                type="text"
                className="form-input"
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">University Email *</label>
              <input
                type="email"
                className="form-input"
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
            {/* Institute Select */}
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Institute *</label>
              <select
                className="form-select"
                value={formData.instituteId}
                onChange={handleInstituteChange}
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

            {/* Filtered Department Select */}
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
                ) : availableDepartments.length === 0 ? (
                  <option value="">No departments available</option>
                ) : (
                  <>
                    <option value="">-- Select Department --</option>
                    {availableDepartments.map((dept) => (
                      <option key={dept._id} value={dept._id}>
                        {dept.code} - {dept.name}
                      </option>
                    ))}
                  </>
                )}
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Semester *</label>
              <select
                className="form-select"
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: Number(e.target.value) })}
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((s) => (
                  <option key={s} value={s}>Semester {s}</option>
                ))}
              </select>
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">{editingStudent ? 'New Password (Optional)' : 'Password *'}</label>
              <input
                type="password"
                className="form-input"
                placeholder={editingStudent ? 'Leave blank to keep current' : 'Min 6 chars'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required={!editingStudent}
              />
            </div>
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
              {isProcessing ? 'Saving...' : editingStudent ? 'Update Student' : 'Create Student'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(studentToDelete)}
        onClose={() => setStudentToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Student Account"
        message={`Are you sure you want to permanently delete student "${studentToDelete?.fullName}" (${studentToDelete?.studentId})?`}
        confirmText="Delete Student"
        isDestructive={true}
        isLoading={isProcessing}
      />
    </div>
  );
};

export default AdminStudentsPage;