import React from 'react';
import { LayoutDashboard, Users, BarChart3, GraduationCap } from 'lucide-react';

export default function Navigation({ activeTab, setActiveTab, totalStudents }) {
  return (
    <nav className="navbar glass-card" style={{ padding: '12px 24px', borderRadius: 'var(--radius-md)' }}>
      <div className="nav-brand">
        <GraduationCap size={28} className="text-primary" style={{ color: 'var(--primary)' }} />
        <span style={{ letterSpacing: '-0.02em', background: 'linear-gradient(135deg, #fff, #9ca3af)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          GradeTracker
        </span>
      </div>
      
      <div className="nav-links">
        <button 
          className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </button>
        
        <button 
          className={`nav-link ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          <Users size={18} />
          <span>Students</span>
          {totalStudents > 0 && <span className="badge">{totalStudents}</span>}
        </button>
        
        <button 
          className={`nav-link ${activeTab === 'statistics' ? 'active' : ''}`}
          onClick={() => setActiveTab('statistics')}
        >
          <BarChart3 size={18} />
          <span>Analytics</span>
        </button>
      </div>
    </nav>
  );
}
