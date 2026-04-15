import React, { useState } from 'react';
import './AdminCommon.css';

const ElectionMonitor = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const elections = [
    { id: 'EL-8820', title: 'District 01: Municipal Primary', startTime: '2026-04-12 08:00', status: 'Live Broadcast', votes: 12450 },
    { id: 'EL-8819', title: 'National Governance Referendum', startTime: '2026-03-22 08:00', status: 'Completed Audit', votes: 850320 },
    { id: 'EL-8818', title: 'Council Expansion Vote', startTime: '2026-05-15 09:00', status: 'Schedule Locked', votes: 0 },
  ];

  const filteredElections = elections.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="registry-container">
      <header className="registry-header">
        <div className="registry-header-text">
          <h2>Election <span>Monitor.</span></h2>
          <p>Global oversight of live and historic electoral sessions. Monitor real-time participation and synchronization status.</p>
        </div>
      </header>

      <div className="registry-data-module">
        <div className="rdm-command-bar">
          <div className="rdm-title">
            <div className="rdm-live-dot"></div>
            <h3>Oversight Stream</h3>
          </div>
          
          <div className="command-search-wrapper">
            <div className="search-icon-stub">🔍</div>
            <input 
              type="text" 
              className="command-search-input" 
              placeholder="Search session ID or title..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="rdm-meta">
            <small>
              Sessions: {filteredElections.length}
            </small>
          </div>
        </div>

        <div className="registry-table-wrapper">
          <table className="registry-ledger">
            <thead>
              <tr>
                <th>Session ID</th>
                <th>Session Title</th>
                <th>Participation</th>
                <th>Start Threshold</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredElections.map((election) => (
                <tr key={election.id}>
                  <td className="cell-node-id" style={{ color: 'var(--accent-blue)', fontWeight: 600 }}>
                    {election.id}
                  </td>
                  <td className="cell-citizen">
                    <div className="citizen-avatar" style={{ background: election.status === 'Live Broadcast' ? '#f0fdf4' : '#f1f5f9', color: election.status === 'Live Broadcast' ? 'var(--accent-emerald)' : 'var(--text-main)' }}>
                      {election.id.slice(-2)}
                    </div>
                    <div className="citizen-meta">
                      <strong>{election.title}</strong>
                      <small>Verified Ledger</small>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-main)', fontFamily: 'JetBrains Mono' }}>
                    {election.votes.toLocaleString()} <span style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>VOTES</span>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{election.startTime}</td>
                  <td>
                    <button className="btn-view-details">Oversight HUD</button>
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

export default ElectionMonitor;


