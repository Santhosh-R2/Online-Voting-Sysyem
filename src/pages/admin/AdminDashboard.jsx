import React from 'react';
import './AdminDashboard.css';
import Groups from '@mui/icons-material/Groups';
import Verified from '@mui/icons-material/Verified';
import HowToVote from '@mui/icons-material/HowToVote';
import Security from '@mui/icons-material/Security';

const AdminDashboard = () => {
   const stats = [
      { label: 'Total Electorate', value: '42,890', icon: <Groups />, change: '+2.4%', status: 'nominal', width: '70%' },
      { label: 'Pending Clearance', value: '18', icon: <Security />, change: 'Action Required', status: 'alert', width: '15%' },
      { label: 'Approved Nodes', value: '124', icon: <Verified />, change: '+5.2%', status: 'nominal', width: '92%' },
      { label: 'Active Ballots', value: '0', icon: <HowToVote />, change: 'Staged', status: 'pending', width: '0%' },
   ];

   return (
      <div className="admin-dashboard-corridor">
         <header className="corridor-header">
            <h2>System <span>Dashboard.</span></h2>
            <p>Global oversight metrics and real-time activity for the Sovereign Electoral Network.</p>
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
                  <div className="stat-graph-stub">
                     <div className="graph-line" style={{ width: stat.width }}></div>
                  </div>
               </div>
            ))}
         </div>

         <div className="dashboard-matrix-sections">
            <div className="matrix-module">
               <header className="module-header">
                  <h3>Live Activity Feed</h3>
                  <span>REAL-TIME STREAM</span>
               </header>
               <div className="module-content">
                  <div className="log-entry">
                     <span className="log-time">10:45:12</span>
                     <span className="log-msg">Identity Node [VID-8829] synchronized on District 01.</span>
                  </div>
                  <div className="log-entry">
                     <span className="log-time">10:44:05</span>
                     <span className="log-msg">Candidate Clearance Request initiated: Johnathan Doe.</span>
                  </div>
                  <div className="log-entry">
                     <span className="log-time">10:42:30</span>
                     <span className="log-msg">Institutional Key Handshake established for Bureau Node.</span>
                  </div>
               </div>
            </div>

            <div className="matrix-module">
               <header className="module-header">
                  <h3>System Health HUD</h3>
                  <span>ENVELOPE_L10</span>
               </header>
               <div className="module-content">
                  <div className="status-item">
                     <label>Database Ledger</label>
                     <div className="status-bar"><div className="fill" style={{ width: '98%' }}></div></div>
                     <span className="percent">98% Sync</span>
                  </div>
                  <div className="status-item">
                     <label>Encryption Layer</label>
                     <div className="status-bar"><div className="fill emerald" style={{ width: '100%' }}></div></div>
                     <span className="percent">Secured</span>
                  </div>
                  <div className="status-item">
                     <label>Network Latency</label>
                     <div className="status-bar"><div className="fill amber" style={{ width: '45%' }}></div></div>
                     <span className="percent">12ms</span>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default AdminDashboard;

