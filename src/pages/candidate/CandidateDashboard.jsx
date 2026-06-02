import React from 'react';
import '../admin/AdminDashboard.css';
import Ballot from '@mui/icons-material/Ballot';
import Campaign from '@mui/icons-material/Campaign';
import Verified from '@mui/icons-material/Verified';
import Timeline from '@mui/icons-material/Timeline';

const CandidateDashboard = () => {
   const user = JSON.parse(localStorage.getItem('user') || '{}');
   
   const stats = [
      { label: 'Active Applications', value: '01', icon: <Ballot />, change: 'Reviewing', status: 'pending', width: '50%' },
      { label: 'Elections Won', value: '00', icon: <Verified />, change: 'N/A', status: 'nominal', width: '0%' },
      { label: 'Constituency Rank', value: 'N/A', icon: <Timeline />, change: 'Pre-Poll', status: 'nominal', width: '20%' },
      { label: 'Campaign Reach', value: '450', icon: <Campaign />, change: '+12%', status: 'nominal', width: '65%' },
   ];

   return (
      <div className="admin-dashboard-corridor">
         <header className="corridor-header">
            <h2>Candidate <span>Dashboard.</span></h2>
            <p>Welcome back, {user.name || 'Candidate'}. Monitor your electoral status and campaign metrics in real-time.</p>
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
                  <h3>Electoral Notifications</h3>
                  <span>PERSONAL_LOG</span>
               </header>
               <div className="module-content">
                  <div className="log-entry">
                     <span className="log-time">JUST NOW</span>
                     <span className="log-msg">Your clearance for [Parliamentary Session 2026] is under review.</span>
                  </div>
                  <div className="log-entry">
                     <span className="log-time">1 DAY AGO</span>
                     <span className="log-msg">Profile image updated and verified by Institutional Node.</span>
                  </div>
                  <div className="log-entry">
                     <span className="log-time">2 DAYS AGO</span>
                     <span className="log-msg">Successful login from authorized device.</span>
                  </div>
               </div>
            </div>

            <div className="matrix-module">
               <header className="module-header">
                  <h3>Application Progress</h3>
                  <span>SYNC_STATUS</span>
               </header>
               <div className="module-content">
                  <div className="status-item">
                     <label>KYC Verification</label>
                     <div className="status-bar"><div className="fill emerald" style={{ width: '100%' }}></div></div>
                     <span className="percent">Verified</span>
                  </div>
                  <div className="status-item">
                     <label>Manifesto Submission</label>
                     <div className="status-bar"><div className="fill" style={{ width: '80%' }}></div></div>
                     <span className="percent">80%</span>
                  </div>
                  <div className="status-item">
                     <label>Symbol Allocation</label>
                     <div className="status-bar"><div className="fill amber" style={{ width: '10%' }}></div></div>
                     <span className="percent">Pending</span>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default CandidateDashboard;
