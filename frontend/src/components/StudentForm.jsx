import React, { useState, useEffect } from 'react';
import { Save, X, PlusCircle, Edit } from 'lucide-react';

export default function StudentForm({ studentToEdit, onSubmit, onCancel, backendErrors }) {
  const isEditMode = !!studentToEdit;
  
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  
  // Local validation errors
  const [errors, setErrors] = useState({});

  // Sync with edit mode values or clear when form mounts
  useEffect(() => {
    if (studentToEdit) {
      setId(studentToEdit.id);
      setName(studentToEdit.name);
      setScore(studentToEdit.score.toString());
    } else {
      setId('');
      setName('');
      setScore('');
    }
    setErrors({});
  }, [studentToEdit]);

  // Sync backend errors from parent state
  useEffect(() => {
    if (backendErrors && Object.keys(backendErrors).length > 0) {
      setErrors(backendErrors);
    }
  }, [backendErrors]);

  const validate = () => {
    const newErrors = {};

    if (!isEditMode) {
      if (!id.trim()) {
        newErrors.id = 'Student ID is required';
      } else if (!/^[A-Za-z0-9_-]+$/.test(id)) {
        newErrors.id = 'ID can only contain letters, numbers, dashes, and underscores';
      }
    }

    if (!name.trim()) {
      newErrors.name = 'Student Name is required';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Student Name must be at least 2 characters';
    } else if (name.trim().length > 50) {
      newErrors.name = 'Student Name cannot exceed 50 characters';
    }

    if (score === '' || score === null || score === undefined) {
      newErrors.score = 'Grade/Score is required';
    } else {
      const scoreNum = parseFloat(score);
      if (isNaN(scoreNum)) {
        newErrors.score = 'Grade/Score must be a number';
      } else if (scoreNum < 0 || scoreNum > 100) {
        newErrors.score = 'Grade/Score must be between 0 and 100';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      id: id.trim(),
      name: name.trim(),
      score: parseFloat(score)
    });
  };

  return (
    <div className="glass-card" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
        {isEditMode ? (
          <>
            <Edit size={20} className="text-primary" style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '18px', color: '#fff' }}>Edit Student Details</h3>
          </>
        ) : (
          <>
            <PlusCircle size={20} className="text-primary" style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '18px', color: '#fff' }}>Register New Student</h3>
          </>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Student ID Field */}
        <div className="form-group">
          <label className="form-label" htmlFor="studentId">Student ID</label>
          <input
            type="text"
            id="studentId"
            className="form-control"
            placeholder="e.g. ST1009"
            value={id}
            onChange={(e) => setId(e.target.value)}
            disabled={isEditMode}
            style={isEditMode ? { opacity: 0.6, cursor: 'not-allowed', background: 'rgba(255,255,255,0.01)' } : {}}
          />
          {errors.id && <div className="form-feedback">{errors.id}</div>}
        </div>

        {/* Student Name Field */}
        <div className="form-group">
          <label className="form-label" htmlFor="studentName">Student Name</label>
          <input
            type="text"
            id="studentName"
            className="form-control"
            placeholder="e.g. Hermione Granger"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={errors.name ? { borderColor: 'var(--danger)' } : {}}
          />
          {errors.name && <div className="form-feedback">{errors.name}</div>}
        </div>

        {/* Grade/Score Field */}
        <div className="form-group">
          <label className="form-label" htmlFor="studentScore">Grade / Score (%)</label>
          <input
            type="number"
            id="studentScore"
            className="form-control"
            placeholder="0.0 - 100.0"
            min="0"
            max="100"
            step="0.1"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            style={errors.score ? { borderColor: 'var(--danger)' } : {}}
          />
          {errors.score && <div className="form-feedback">{errors.score}</div>}
        </div>

        {/* Form Action Buttons */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            <X size={16} />
            <span>Cancel</span>
          </button>
          
          <button
            type="submit"
            className="btn btn-primary"
          >
            <Save size={16} />
            <span>{isEditMode ? 'Update' : 'Save Record'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
