import React, { useState, useEffect } from 'react';
import { api } from './utils/api';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StatisticsView from './components/StatisticsView';
import { X, CheckCircle, AlertTriangle } from 'lucide-react';

export default function App() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({
    averageScore: 0.0,
    highestScore: 0.0,
    lowestScore: 0.0,
    totalStudents: 0,
    gradeDistribution: { A: 0, B: 0, C: 0, D: 0, F: 0 }
  });
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);
  const [backendErrors, setBackendErrors] = useState({});
  const [toasts, setToasts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load students and statistics on startup
  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const studentRes = await api.getStudents();
      const statsRes = await api.getStatistics();

      if (studentRes.success && statsRes.success) {
        setStudents(studentRes.data);
        setStats(statsRes.data);
      } else {
        showToast('error', 'Failed to load initial grade records.');
      }
    } catch (err) {
      showToast('error', 'Error connecting to the backend grade server.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch updated stats and list
  const refreshData = async () => {
    try {
      const studentRes = await api.getStudents();
      const statsRes = await api.getStatistics();
      if (studentRes.success && statsRes.success) {
        setStudents(studentRes.data);
        setStats(statsRes.data);
      }
    } catch (err) {
      console.error('Failed to refresh data', err);
    }
  };

  // Toast notification helper
  const showToast = (type, message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, type, message }]);
    
    // Auto remove after 4.5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // CSV Report Downloader
  const handleDownloadCSV = () => {
    window.location.href = '/api/students/export/csv';
    showToast('success', 'Student CSV report download initiated.');
  };

  // Add or edit submit handler
  const handleFormSubmit = async (studentData) => {
    setBackendErrors({});
    
    try {
      let res;
      if (studentToEdit) {
        res = await api.updateStudent(studentToEdit.id, studentData);
      } else {
        res = await api.createStudent(studentData);
      }

      if (res.success) {
        showToast(
          'success', 
          studentToEdit 
            ? `Student "${studentData.name}" updated successfully!` 
            : `Student "${studentData.name}" registered successfully!`
        );
        setIsFormOpen(false);
        setStudentToEdit(null);
        refreshData();
      } else {
        if (res.validationErrors) {
          setBackendErrors(res.validationErrors);
          showToast('error', res.message || 'Please correct the validation errors below.');
        } else {
          showToast('error', res.message || 'An error occurred during submission.');
        }
      }
    } catch (err) {
      showToast('error', 'Connection timed out. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete student record "${id}"? This cannot be undone.`);
    if (!confirmDelete) return;

    try {
      const res = await api.deleteStudent(id);
      if (res.success) {
        showToast('success', `Student record "${id}" deleted successfully.`);
        refreshData();
      } else {
        showToast('error', res.message || 'Failed to delete student.');
      }
    } catch (err) {
      showToast('error', 'Failed to communicate deletion command to backend.');
    }
  };

  const handleEditClick = (student) => {
    setStudentToEdit(student);
    setBackendErrors({});
    setIsFormOpen(true);
  };

  const handleAddClick = () => {
    setStudentToEdit(null);
    setBackendErrors({});
    setIsFormOpen(true);
  };

  const handleCancelForm = () => {
    setIsFormOpen(false);
    setStudentToEdit(null);
    setBackendErrors({});
  };

  return (
    <div className="app-container">
      {/* Toast Notification Drawer */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type === 'success' ? 'toast-success' : 'toast-error'}`}>
            {t.type === 'success' ? (
              <CheckCircle size={18} style={{ color: 'var(--success)' }} />
            ) : (
              <AlertTriangle size={18} style={{ color: 'var(--danger)' }} />
            )}
            <div className="toast-message">{t.message}</div>
            <button className="toast-close" onClick={() => removeToast(t.id)}>
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Header Navigation */}
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsFormOpen(false); // Close form when swapping tabs
        }} 
        totalStudents={stats.totalStudents} 
      />

      {/* Main Content Area */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', gap: '16px' }}>
          <div style={{ width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.05)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Connecting to grade tracker backend service...</p>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      ) : (
        <main style={{ minHeight: '400px' }}>
          {isFormOpen ? (
            <StudentForm 
              studentToEdit={studentToEdit}
              onSubmit={handleFormSubmit}
              onCancel={handleCancelForm}
              backendErrors={backendErrors}
            />
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <Dashboard 
                  stats={stats} 
                  students={students}
                  onNavigateToAdd={handleAddClick}
                  onDownloadCSV={handleDownloadCSV}
                  onNavigateToStudents={() => setActiveTab('students')}
                />
              )}

              {activeTab === 'students' && (
                <StudentList 
                  students={students}
                  onEditClick={handleEditClick}
                  onDeleteClick={handleDelete}
                  onAddClick={handleAddClick}
                  onDownloadCSV={handleDownloadCSV}
                />
              )}

              {activeTab === 'statistics' && (
                <StatisticsView 
                  stats={stats} 
                  students={students} 
                />
              )}
            </>
          )}
        </main>
      )}
      
      {/* Footer Info */}
      <footer style={{ borderTop: '1px solid var(--border-color)', marginTop: '4px', paddingTop: '16px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
        Student Grade Tracker &copy; 2026. Made with Spring Boot &amp; React.
      </footer>
    </div>
  );
}
