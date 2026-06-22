import React, { useState, useMemo } from 'react';
import { Search, Edit, Trash2, Download, Plus, Printer, HelpCircle } from 'lucide-react';

export default function StudentList({ 
  students, 
  onEditClick, 
  onDeleteClick, 
  onAddClick,
  onDownloadCSV 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [gradeFilter, setGradeFilter] = useState('ALL');

  const getLetterGrade = (score) => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  // Filter and Sort students locally for instant client-side responsiveness
  const processedStudents = useMemo(() => {
    let result = [...students];

    // 1. Search Filter
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase().trim();
      result = result.filter(
        (s) => s.name.toLowerCase().includes(query) || s.id.toLowerCase().includes(query)
      );
    }

    // 2. Grade Band Filter
    if (gradeFilter !== 'ALL') {
      result = result.filter((s) => getLetterGrade(s.score) === gradeFilter);
    }

    // 3. Sorting
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'name') {
        comparison = a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
      } else if (sortBy === 'score') {
        comparison = a.score - b.score;
      } else {
        comparison = a.id.localeCompare(b.id, undefined, { numeric: true });
      }
      return sortDir === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [students, searchTerm, sortBy, sortDir, gradeFilter]);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDir('asc');
    }
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="glass-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '20px', color: '#fff', marginBottom: '4px' }}>Student Directory</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Manage student records, search, filter, and export reports.</p>
        </div>
        
        <button className="btn btn-primary" onClick={onAddClick}>
          <Plus size={16} />
          <span>Add Student</span>
        </button>
      </div>

      {/* Filter and Search Bar Container */}
      <div className="filter-bar">
        {/* Search Input */}
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon-svg" />
          <input
            type="text"
            className="form-control"
            placeholder="Search by ID or Name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Grade Filter Pills */}
        <div className="grade-filter-pills">
          {['ALL', 'A', 'B', 'C', 'D', 'F'].map((g) => (
            <button
              key={g}
              className={`pill-filter ${gradeFilter === g ? 'active' : ''}`}
              onClick={() => setGradeFilter(g)}
            >
              Grade {g === 'ALL' ? 'All' : g}
            </button>
          ))}
        </div>

        {/* Export Controls */}
        <div className="filter-actions">
          <button 
            className="btn btn-secondary btn-sm"
            onClick={onDownloadCSV}
            title="Download CSV Report"
            disabled={students.length === 0}
          >
            <Download size={14} />
            <span>CSV</span>
          </button>
          
          <button 
            className="btn btn-secondary btn-sm"
            onClick={handlePrintPDF}
            title="Print Grade Sheet as PDF"
            disabled={students.length === 0}
          >
            <Printer size={14} />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Student List Table */}
      {processedStudents.length === 0 ? (
        <div className="empty-state">
          <Search size={40} />
          <h3>No students match your criteria</h3>
          <p style={{ marginTop: '4px' }}>Try adjusting your search terms or filters.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th onClick={() => toggleSort('id')} style={{ cursor: 'pointer', userSelect: 'none' }}>
                  Student ID {sortBy === 'id' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
                <th onClick={() => toggleSort('name')} style={{ cursor: 'pointer', userSelect: 'none' }}>
                  Student Name {sortBy === 'name' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
                <th onClick={() => toggleSort('score')} style={{ cursor: 'pointer', userSelect: 'none' }}>
                  Grade / Score {sortBy === 'score' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
                <th>Letter Grade</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {processedStudents.map((s) => (
                <tr key={s.id}>
                  <td>
                    <span className="student-badge-id">{s.id}</span>
                  </td>
                  <td style={{ fontWeight: '500' }}>
                    {s.name}
                  </td>
                  <td>
                    <span className="score-pill">{s.score.toFixed(1)}%</span>
                  </td>
                  <td>
                    <span className={`grade-badge grade-${getLetterGrade(s.score).toLowerCase()}`}>
                      {getLetterGrade(s.score)}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="action-buttons" style={{ justifyContent: 'flex-end' }}>
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => onEditClick(s)}
                        title="Edit Details"
                        style={{ padding: '6px' }}
                      >
                        <Edit size={14} style={{ color: 'var(--primary)' }} />
                      </button>
                      <button 
                        className="btn btn-danger btn-sm"
                        onClick={() => onDeleteClick(s.id)}
                        title="Delete Student"
                        style={{ padding: '6px' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
