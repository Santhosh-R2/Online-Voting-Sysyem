import React from 'react';
import '../admin/AdminDashboard.css';
import HowToVote from '@mui/icons-material/HowToVote';
import History from '@mui/icons-material/History';
import VerifiedUser from '@mui/icons-material/VerifiedUser';

const VoterDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const stats = [
    { label: 'Elections Voted', value: '02', icon: <History />, change: 'Lifetime', status: 'nominal', width: '100%' },
    { label: 'Active Ballots', value: '01', icon: <HowToVote />, change: 'Open Now', status: 'alert', width: '10%' },
    { label: 'KYC Status', value: 'Verified', icon: <VerifiedUser />, change: 'Level 2', status: 'nominal', width: '100%' },
  ];

  return (
    <div className="admin-dashboard-corridor" style={{ padding: '2rem' }}>
      <header className="corridor-header">
        <h2>Voter <span>Dashboard.</span></h2>
        <p>Welcome, {user.name || 'Citizen'}. Exercise your sovereign right to vote in active institutional sessions.</p>
      </header>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className={`stat-card ${stat.status}`}>
            <div className="stat-header">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-change">{stat.change}</span>
            </div>
            <div className="stat-body">
              <h3>{stat.value}</h3>
              <label>{stat.label}</label>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-matrix-sections">
        <div className="matrix-module">
          <header className="module-header">
            <h3>Recent Voting Activity</h3>
            <span>AUDIT_LOG</span>
          </header>
          <div className="module-content">
            <div className="log-entry">
               <span className="log-time">12 APR 2026</span>
               <span className="log-msg">Ballot cast successfully for [Municipality Election 2026].</span>
            </div>
            <div className="log-entry">
               <span className="log-time">10 MAR 2026</span>
               <span className="log-msg">Institutional Identity verified by Regional Node.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoterDashboard;
