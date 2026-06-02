import React from 'react';
import { useLocation } from 'react-router-dom';
import '../admin/AdminNavbar.css';
import MenuIcon from '@mui/icons-material/Menu';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';

const CandidateNavbar = ({ isSidebarOpen, onToggleSidebar, onLogoutClick }) => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  
  const getPathname = () => {
    const segments = location.pathname.split('/').filter(p => p !== '');
    if (segments.length <= 1) return 'Electoral Desk';
    const last = segments[segments.length - 1].replace(/-/g, ' ');
    return last.charAt(0).toUpperCase() + last.slice(1);
  };

  const getInitials = (name) => {
    if (!name) return 'CP';
    return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  };

  return (
    <div className="admin-command-navbar">
      <div className="command-left">
        <button className="mobile-menu-trigger" onClick={onToggleSidebar}>
          <MenuIcon />
        </button>
        <div className="breadcrumb-path">
          <span className="path-root">Candidate</span>
          <span className="path-chevron">/</span>
          <span className="path-current">{getPathname()}</span>
        </div>
      </div>

      <div className="command-right">
        <div className="profile-anchor">
          <div className="profile-details">
            <span>{user.name || 'Candidate Node'}</span>
            <small>Institutional Access</small>
          </div>
          <div className="profile-avatar">
            <div style={{ 
              width: '100%', 
              height: '100%', 
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              color: 'white', 
              fontSize: '0.8rem', 
              fontWeight: 'bold' 
            }}>
              {getInitials(user.name)}
            </div>
          </div>
          <button className="logout-trigger" title="Terminate Session" onClick={onLogoutClick}>
            <PowerSettingsNewIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CandidateNavbar;
