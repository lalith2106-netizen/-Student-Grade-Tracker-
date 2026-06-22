import React from 'react';
import { Users, Award, TrendingUp, TrendingDown, Plus, Download, ChevronRight } from 'lucide-react';

export default function Dashboard({ stats, students, onNavigateToAdd, onDownloadCSV, onNavigateToStudents }) {
  // Get top 5 performing students
  const topStudents = [...students]
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  const getLetterGrade = (score) => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* KPI Stats Grid */}
      <div className="kpi-grid">
        <div className="glass-card kpi-card kpi-blue">
          <div className="kpi-info">
            <h4>Total Students</h4>
            <div className="value">{stats.totalStudents}</div>
          </div>
          <div className="kpi-icon">
            <Users size={24} />
          </div>
        </div>

        <div className="glass-card kpi-card kpi-purple">
          <div className="kpi-info">
            <h4>Class Average</h4>
            <div className="value">{stats.averageScore}%</div>
          </div>
          <div className="kpi-icon">
            <Award size={24} />
          </div>
        </div>

        <div className="glass-card kpi-card kpi-green">
          <div className="kpi-info">
            <h4>Highest Grade</h4>
            <div className="value">{stats.highestScore}%</div>
          </div>
          <div className="kpi-icon">
            <TrendingUp size={24} />
          </div>
        </div>

        <div className="glass-card kpi-card kpi-red">
          <div className="kpi-info">
            <h4>Lowest Grade</h4>
            <div className="value">{stats.lowestScore}%</div>
          </div>
          <div className="kpi-icon">
            <TrendingDown size={24} />
          </div>
        </div>
      </div>

      {/* Main Dashboard Layout split */}
      <div className="dashboard-grid">
        {/* Top Performers Table */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '18px', color: '#fff' }}>Top Performing Students</h3>
            <button 
              className="btn btn-secondary btn-sm"
              onClick={onNavigateToStudents}
              style={{ padding: '6px 10px', fontSize: '12px' }}
            >
              <span>View Directory</span>
              <ChevronRight size={14} />
            </button>
          </div>

          {topStudents.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px 12px' }}>
              <Users size={32} />
              <p>No student records available. Add some to view statistics.</p>
            </div>
          ) : (
            <div className="table-container" style={{ marginTop: '0' }}>
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Grade</th>
                    <th>Letter</th>
                  </tr>
                </thead>
                <tbody>
                  {topStudents.map((s) => (
                    <tr key={s.id}>
                      <td><span className="student-badge-id">{s.id}</span></td>
                      <td style={{ fontWeight: '500' }}>{s.name}</td>
                      <td><span className="score-pill">{s.score}%</span></td>
                      <td>
                        <span className={`grade-badge grade-${getLetterGrade(s.score).toLowerCase()}`}>
                          {getLetterGrade(s.score)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick Actions Panel */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '18px', color: '#fff' }}>Quick Actions</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button 
              className="btn btn-primary"
              onClick={onNavigateToAdd}
              style={{ width: '100%', justifyContent: 'flex-start', padding: '12px 18px' }}
            >
              <Plus size={18} />
              <span>Register New Student</span>
            </button>

            <button 
              className="btn btn-secondary"
              onClick={onDownloadCSV}
              style={{ width: '100%', justifyContent: 'flex-start', padding: '12px 18px' }}
              disabled={students.length === 0}
            >
              <Download size={18} />
              <span>Download CSV Report</span>
            </button>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: '4px' }}>
            <h4 style={{ fontSize: '13px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
              Class Grade Distribution
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {Object.entries(stats.gradeDistribution || {}).map(([grade, count]) => {
                const total = stats.totalStudents || 1;
                const percentage = Math.round((count / total) * 100);
                return (
                  <div key={grade} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span className={`grade-badge grade-${grade.toLowerCase()}`} style={{ width: '20px', height: '20px', fontSize: '10px' }}>{grade}</span>
                    <div style={{ flex: 1, height: '6px', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '3px', margin: '0 12px', overflow: 'hidden' }}>
                      <div 
                        style={{ 
                          height: '100%', 
                          background: grade === 'A' ? 'var(--success)' : grade === 'B' ? 'var(--primary)' : grade === 'C' ? 'var(--accent)' : grade === 'D' ? 'var(--warning)' : 'var(--danger)',
                          width: `${percentage}%`
                        }}
                      />
                    </div>
                    <span style={{ color: 'var(--text-secondary)', width: '32px', textAlign: 'right', fontWeight: '500' }}>
                      {count} ({percentage}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
