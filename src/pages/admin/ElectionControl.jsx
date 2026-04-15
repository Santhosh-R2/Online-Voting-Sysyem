import React from 'react';
import './AdminCommon.css';

const ElectionControl = () => {
  return (
    <div className="registry-container">
      <header className="registry-header">
        <div className="registry-header-text">
          <h2>Election <span>Control.</span></h2>
          <p>Initialize and broadcast sovereign electoral sessions to the voting network. Ensure all candidates are synchronized before broadcast.</p>
        </div>
      </header>

      <div className="registry-data-module" style={{ padding: '3rem' }}>
        <div className="dossier-grid" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="dossier-item" style={{ marginBottom: '2rem' }}>
            <label>Session Title Anchor</label>
            <div style={{ padding: '1.25rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#1e293b', fontWeight: 600 }}>
              General Election 2026 - District 01
            </div>
          </div>

          <div className="dossier-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div className="dossier-item">
              <label>Start Timestamp</label>
              <div style={{ padding: '1.25rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#475569' }}>
                2026-05-12 08:00 AM
              </div>
            </div>
            <div className="dossier-item">
              <label>End Timestamp</label>
              <div style={{ padding: '1.25rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#475569' }}>
                2026-05-12 08:00 PM
              </div>
            </div>
          </div>

          <div className="dossier-item" style={{ marginBottom: '3rem' }}>
            <label>Candidate Pool Synchronization</label>
            <div style={{ padding: '1.25rem', background: '#f0fdf4', border: '1px solid #dcfce7', borderRadius: '8px', color: '#10b981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div className="badge-dot" style={{ background: '#10b981' }}></div>
              04 Candidates Authorized for Synchronization
            </div>
          </div>

          <button 
            className="btn-view-details" 
            style={{ 
              padding: '1.5rem', 
              fontSize: '1rem', 
              background: 'var(--accent-blue)', 
              color: 'white', 
              border: 'none',
              borderRadius: '12px'
            }}
          >
            Initiate Session Broadcast
          </button>
          
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Note: Once initialized, the session protocol is immutable on the ledger.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ElectionControl;

