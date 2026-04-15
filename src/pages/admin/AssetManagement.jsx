import React from 'react';
import './AdminCommon.css';

const AssetManagement = () => {
  return (
    <div className="registry-container">
      <header className="registry-header">
        <div className="registry-header-text">
          <h2>Asset <span>Management.</span></h2>
          <p>Initialize and synchronize electoral symbols on the sovereign ledger. Ensure high-resolution assets are used for ballot clarity.</p>
        </div>
      </header>

      <div className="dashboard-matrix-sections">
         <div className="matrix-module">
            <header className="module-header">
               <h3>New Symbol Dispatch</h3>
               <span>ASSET_INIT_v1</span>
            </header>
            <div className="module-content">
               <div className="dossier-grid">
                  <div className="dossier-item" style={{ marginBottom: '1.5rem' }}>
                    <label>Symbol Name</label>
                    <div style={{ padding: '0.75rem 1rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', color: '#1e293b' }}>
                      Enter symbol name anchor...
                    </div>
                  </div>
                  <div className="dossier-item" style={{ marginBottom: '2rem' }}>
                    <label>Asset Upload (Image)</label>
                    <div style={{ padding: '2.5rem', border: '2px dashed #e2e8f0', borderRadius: '12px', textAlign: 'center', color: '#64748b', background: '#fbfcfe' }}>
                      Click or drag to upload candidate symbol
                    </div>
                  </div>
                  <button className="btn-view-details" style={{ background: 'var(--accent-blue)', color: 'white', border: 'none' }}>
                    Dispatch to Ledger
                  </button>
               </div>
            </div>
         </div>

         <div className="matrix-module">
            <header className="module-header">
               <h3>Initialized Assets</h3>
               <span>SESSIONS_OK</span>
            </header>
            <div className="module-content">
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div style={{ padding: '1.5rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', textAlign: 'center' }}>
                     <div style={{ width: '48px', height: '48px', bg: '#e2e8f0', margin: '0 auto 1rem', borderRadius: '8px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🏛️</div>
                     <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>National Governance</label>
                  </div>
                  <div style={{ padding: '1.5rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', textAlign: 'center' }}>
                     <div style={{ width: '48px', height: '48px', bg: '#e2e8f0', margin: '0 auto 1rem', borderRadius: '8px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>⚖️</div>
                     <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>Reform Alliance</label>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AssetManagement;

