import React, { useState } from 'react';
import { Award, TrendingUp, TrendingDown, Users, BarChart3, HelpCircle } from 'lucide-react';

export default function StatisticsView({ stats, students }) {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Parse distribution counts
  const distribution = stats.gradeDistribution || { A: 0, B: 0, C: 0, D: 0, F: 0 };
  const total = stats.totalStudents || 0;
  
  // Calculate percentage rates
  const getRate = (count) => {
    if (total === 0) return 0;
    return Math.round((count / total) * 100);
  };

  // Find pass rate (Grade D or above: score >= 60)
  const passCount = students.filter(s => s.score >= 60).length;
  const passRate = total > 0 ? Math.round((passCount / total) * 100) : 0;

  // Preparation for Grade Bar Chart (SVG)
  const grades = ['A', 'B', 'C', 'D', 'F'];
  const maxCount = Math.max(...Object.values(distribution), 1);
  const chartHeight = 180;
  const barWidth = 40;
  const gap = 30;
  const chartWidth = grades.length * (barWidth + gap) + gap;

  // Preparation for Student Performance Curve (SVG Area Chart)
  // Sort students by score to show the score curve
  const sortedStudents = [...students].sort((a, b) => a.score - b.score);
  const curveWidth = 500;
  const curveHeight = 180;
  const paddingX = 40;
  const paddingY = 20;

  // Generate SVG Path data for Area Curve
  const generatePathData = () => {
    if (sortedStudents.length === 0) return { linePath: '', areaPath: '', points: [] };

    const points = sortedStudents.map((s, index) => {
      const x = paddingX + (index / Math.max(sortedStudents.length - 1, 1)) * (curveWidth - 2 * paddingX);
      const y = curveHeight - paddingY - (s.score / 100) * (curveHeight - 2 * paddingY);
      return { x, y, student: s };
    });

    if (points.length === 1) {
      const p = points[0];
      return {
        linePath: `M ${paddingX} ${p.y} L ${curveWidth - paddingX} ${p.y}`,
        areaPath: `M ${paddingX} ${p.y} L ${curveWidth - paddingX} ${p.y} L ${curveWidth - paddingX} ${curveHeight - paddingY} L ${paddingX} ${curveHeight - paddingY} Z`,
        points
      };
    }

    let linePath = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      linePath += ` L ${points[i].x} ${points[i].y}`;
    }

    const areaPath = `${linePath} L ${points[points.length - 1].x} ${curveHeight - paddingY} L ${points[0].x} ${curveHeight - paddingY} Z`;

    return { linePath, areaPath, points };
  };

  const { linePath, areaPath, points } = generatePathData();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Overview Cards */}
      <div className="kpi-grid">
        <div className="glass-card kpi-card kpi-blue">
          <div className="kpi-info">
            <h4>Total Records</h4>
            <div className="value">{total}</div>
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
            <h4>Pass Rate</h4>
            <div className="value">{passRate}%</div>
          </div>
          <div className="kpi-icon">
            <TrendingUp size={24} />
          </div>
        </div>

        <div className="glass-card kpi-card kpi-red">
          <div className="kpi-info">
            <h4>Fail Rate</h4>
            <div className="value">{total > 0 ? (100 - passRate) : 0}%</div>
          </div>
          <div className="kpi-icon">
            <TrendingDown size={24} />
          </div>
        </div>
      </div>

      {/* SVG Charts Section */}
      <div className="analytics-grid">
        {/* Grade Distribution Bar Chart */}
        <div className="glass-card">
          <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '16px' }}>Grade Distribution Chart</h3>
          
          {total === 0 ? (
            <div className="empty-state">
              <BarChart3 size={36} />
              <p>No statistics. Add students to generate chart.</p>
            </div>
          ) : (
            <div className="chart-wrapper">
              <svg viewBox={`0 0 ${chartWidth} 230`} className="svg-chart" style={{ width: '100%', maxWidth: '380px' }}>
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" />
                    <stop offset="100%" stopColor="var(--accent)" />
                  </linearGradient>
                </defs>

                {/* X Axis Gridline */}
                <line 
                  x1="10" 
                  y1={chartHeight} 
                  x2={chartWidth - 10} 
                  y2={chartHeight} 
                  stroke="rgba(255, 255, 255, 0.1)" 
                  strokeWidth="1.5" 
                />

                {grades.map((grade, index) => {
                  const count = distribution[grade] || 0;
                  const percent = count / maxCount;
                  const barHeight = percent * (chartHeight - 40); // Leave spacing for value top
                  const x = gap + index * (barWidth + gap);
                  const y = chartHeight - barHeight;

                  return (
                    <g key={grade}>
                      {/* Bar Value Count */}
                      <text 
                        x={x + barWidth / 2} 
                        y={y - 8} 
                        fill="#fff" 
                        fontSize="12" 
                        fontWeight="600" 
                        textAnchor="middle"
                      >
                        {count}
                      </text>

                      {/* Bar Rectangle */}
                      <rect
                        x={x}
                        y={y}
                        width={barWidth}
                        height={barHeight}
                        fill="url(#barGrad)"
                        rx="4"
                        ry="4"
                        opacity="0.85"
                        style={{ transition: 'all 0.5s ease-in-out' }}
                      />

                      {/* Grade Label */}
                      <text 
                        x={x + barWidth / 2} 
                        y={chartHeight + 20} 
                        fill="var(--text-secondary)" 
                        fontSize="13" 
                        fontWeight="500" 
                        textAnchor="middle"
                      >
                        Grade {grade}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>

        {/* Student Performance Area Curve */}
        <div className="glass-card">
          <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '4px' }}>Performance Curve</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '16px' }}>Student scores ordered from lowest to highest. Hover dots to inspect.</p>
          
          {total === 0 ? (
            <div className="empty-state">
              <BarChart3 size={36} />
              <p>No statistics. Add students to generate curve.</p>
            </div>
          ) : (
            <div className="chart-wrapper" style={{ position: 'relative' }}>
              <svg viewBox={`0 0 ${curveWidth} ${curveHeight}`} className="svg-chart">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Y Axis Gridlines (0%, 50%, 100%) */}
                {[0, 50, 100].map((level) => {
                  const y = curveHeight - paddingY - (level / 100) * (curveHeight - 2 * paddingY);
                  return (
                    <g key={level}>
                      <line 
                        x1={paddingX} 
                        y1={y} 
                        x2={curveWidth - paddingX} 
                        y2={y} 
                        stroke="rgba(255, 255, 255, 0.05)" 
                        strokeDasharray="4 4" 
                      />
                      <text 
                        x={paddingX - 10} 
                        y={y + 4} 
                        fill="var(--text-muted)" 
                        fontSize="10" 
                        textAnchor="end"
                      >
                        {level}%
                      </text>
                    </g>
                  );
                })}

                {/* Filled Area */}
                {areaPath && (
                  <path d={areaPath} fill="url(#areaGrad)" />
                )}

                {/* Path line */}
                {linePath && (
                  <path 
                    d={linePath} 
                    fill="none" 
                    stroke="var(--primary)" 
                    strokeWidth="2.5" 
                    strokeLinecap="round"
                  />
                )}

                {/* Dots on points */}
                {points.map((p, i) => (
                  <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={hoveredPoint && hoveredPoint.id === p.student.id ? 6 : 4}
                    fill={hoveredPoint && hoveredPoint.id === p.student.id ? '#fff' : 'var(--accent)'}
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                    style={{ cursor: 'pointer', transition: 'all 0.15s ease' }}
                    onMouseEnter={() => setHoveredPoint(p.student)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                ))}
              </svg>

              {/* Tooltip Overlay */}
              {hoveredPoint && (
                <div 
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(12, 17, 34, 0.95)',
                    border: '1px solid var(--border-color)',
                    padding: '8px 14px',
                    borderRadius: 'var(--radius-sm)',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
                    pointerEvents: 'none',
                    textAlign: 'center',
                    fontSize: '13px'
                  }}
                >
                  <div style={{ fontWeight: '600', color: '#fff' }}>{hoveredPoint.name}</div>
                  <div style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Score: <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{hoveredPoint.score}%</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Grade Details Table */}
      <div className="glass-card">
        <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '16px' }}>Grade Band Distribution Metrics</h3>
        <div className="table-container" style={{ marginTop: '0' }}>
          <table className="custom-table">
            <thead>
              <tr>
                <th>Grade Band</th>
                <th>Score Range</th>
                <th>Student Count</th>
                <th>Class Percentage</th>
                <th>Letter Grade Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="grade-badge grade-a">A</span></td>
                <td>90.0% - 100%</td>
                <td style={{ fontWeight: '600' }}>{distribution.A || 0}</td>
                <td>{getRate(distribution.A || 0)}%</td>
                <td style={{ color: 'var(--success)', fontWeight: '500' }}>Excellent / Outstanding</td>
              </tr>
              <tr>
                <td><span className="grade-badge grade-b">B</span></td>
                <td>80.0% - 89.9%</td>
                <td style={{ fontWeight: '600' }}>{distribution.B || 0}</td>
                <td>{getRate(distribution.B || 0)}%</td>
                <td style={{ color: 'var(--primary)', fontWeight: '500' }}>Good / Above Average</td>
              </tr>
              <tr>
                <td><span className="grade-badge grade-c">C</span></td>
                <td>70.0% - 79.9%</td>
                <td style={{ fontWeight: '600' }}>{distribution.C || 0}</td>
                <td>{getRate(distribution.C || 0)}%</td>
                <td style={{ color: 'var(--accent)', fontWeight: '500' }}>Satisfactory / Average</td>
              </tr>
              <tr>
                <td><span className="grade-badge grade-d">D</span></td>
                <td>60.0% - 69.9%</td>
                <td style={{ fontWeight: '600' }}>{distribution.D || 0}</td>
                <td>{getRate(distribution.D || 0)}%</td>
                <td style={{ color: 'var(--warning)', fontWeight: '500' }}>Passing / Needs Work</td>
              </tr>
              <tr>
                <td><span className="grade-badge grade-f">F</span></td>
                <td>Below 60.0%</td>
                <td style={{ fontWeight: '600' }}>{distribution.F || 0}</td>
                <td>{getRate(distribution.F || 0)}%</td>
                <td style={{ color: 'var(--danger)', fontWeight: '500' }}>Failing / No Credit</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
