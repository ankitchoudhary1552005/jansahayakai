import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, PieChart, Pie, Cell } from 'recharts';
import { ShieldAlert, Users, FileCheck2, Award, Download, BarChart3, PieChart as PieIcon, MapPin } from 'lucide-react';
import { analyticsAPI } from '../services/api';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsAPI.getStats()
      .then(res => {
        if (res.data.success) {
          setData(res.data);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];

  const handleExportCSV = () => {
    if (!data) return;
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Metric,Value\n"
      + `Total Users,${data.summary.totalUsers}\n`
      + `Total Grievances,${data.summary.totalGrievances}\n`
      + `Resolved Grievances,${data.summary.resolvedGrievances}\n`
      + `Resolution Rate,${data.summary.resolutionRate}\n`;

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Jan_Sahayak_Analytics_Report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading || !data) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center', color: '#94a3b8' }}>
        Loading administrative analytics dashboard...
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <div className="badge badge-purple" style={{ marginBottom: '8px' }}>
            <BarChart3 size={14} /> Module 6: Executive Analytics
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#fff' }}>
            Administrative Analytics & System Insights
          </h1>
        </div>
        <button onClick={handleExportCSV} className="btn btn-accent">
          <Download size={18} /> Export Analytics CSV Report
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ color: '#94a3b8', fontSize: '0.875rem', fontWeight: 600 }}>Total Registered Users</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#60a5fa', margin: '8px 0' }}>
            {data.summary.totalUsers?.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#34d399' }}>+12% growth this month</div>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ color: '#94a3b8', fontSize: '0.875rem', fontWeight: 600 }}>Total Grievances Submitted</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#fb923c', margin: '8px 0' }}>
            {data.summary.totalGrievances?.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>Across all 75 districts</div>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ color: '#94a3b8', fontSize: '0.875rem', fontWeight: 600 }}>Resolved Grievances</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#34d399', margin: '8px 0' }}>
            {data.summary.resolvedGrievances?.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#34d399' }}>Resolution Rate: {data.summary.resolutionRate}</div>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ color: '#94a3b8', fontSize: '0.875rem', fontWeight: 600 }}>Active Welfare Schemes</div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#c084fc', margin: '8px 0' }}>
            {data.summary.totalSchemes}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#a78bfa' }}>AI Engine Verified</div>
        </div>
      </div>

      {/* Interactive Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '40px' }}>
        {/* Category Statistics Bar Chart */}
        <div className="glass-card" style={{ padding: '28px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={20} color="#60a5fa" /> Scheme Recommendations vs Applications
          </h2>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={data.categoryStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="category" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff' }} />
                <Legend wrapperStyle={{ color: '#fff' }} />
                <Bar dataKey="recommendations" name="AI Recommendations" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="applications" name="Direct Applications" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* District-wise Usage Report Pie Chart */}
        <div className="glass-card" style={{ padding: '28px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PieIcon size={20} color="#34d399" /> District-wise Service Distribution
          </h2>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={data.districtStats}
                  dataKey="users"
                  nameKey="district"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ district, percent }) => `${district} (${(percent * 100).toFixed(0)}%)`}
                >
                  {data.districtStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* District Usage Detailed Data Table */}
      <div className="glass-card" style={{ padding: '28px' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MapPin size={20} color="#fb923c" /> District-wise Performance Report
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', color: '#cbd5e1', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', textAlign: 'left' }}>
                <th style={{ padding: '12px', color: '#94a3b8' }}>District</th>
                <th style={{ padding: '12px', color: '#94a3b8' }}>Active Users</th>
                <th style={{ padding: '12px', color: '#94a3b8' }}>Total Grievances</th>
                <th style={{ padding: '12px', color: '#94a3b8' }}>Resolved</th>
                <th style={{ padding: '12px', color: '#94a3b8' }}>Clearance Rate</th>
              </tr>
            </thead>
            <tbody>
              {data.districtStats.map((d, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '12px', fontWeight: 700, color: '#fff' }}>{d.district}</td>
                  <td style={{ padding: '12px' }}>{d.users.toLocaleString()}</td>
                  <td style={{ padding: '12px' }}>{d.grievances.toLocaleString()}</td>
                  <td style={{ padding: '12px', color: '#34d399', fontWeight: 600 }}>{d.resolved.toLocaleString()}</td>
                  <td style={{ padding: '12px' }}>
                    <span className="badge badge-success">
                      {((d.resolved / d.grievances) * 100).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
