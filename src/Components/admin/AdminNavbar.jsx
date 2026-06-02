import React from 'react';
import { useLocation } from 'react-router-dom';
import './AdminNavbar.css';
import MenuIcon from '@mui/icons-material/Menu';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
import SearchIcon from '@mui/icons-material/Search';

const AdminNavbar = ({ isSidebarOpen, onToggleSidebar, onLogoutClick }) => {
  const location = useLocation();
  
  const getPathname = () => {
    const segments = location.pathname.split('/').filter(p => p !== '');
    if (segments.length <= 1) return 'Console';
    const last = segments[segments.length - 1].replace(/-/g, ' ');
    return last.charAt(0).toUpperCase() + last.slice(1);
  };

  return (
    <div className="admin-command-navbar">
      <div className="command-left">
        <button className="mobile-menu-trigger" onClick={onToggleSidebar}>
          <MenuIcon />
        </button>
        <div className="breadcrumb-path">
          <span className="path-root">Admin</span>
          <span className="path-chevron">/</span>
          <span className="path-current">{getPathname()}</span>
        </div>
      </div>

      <div className="command-right">
      

        <div className="profile-anchor">
          <div className="profile-details">
            <span>VOTECORE_Admin</span>
            <small>Session Active</small>
          </div>
          <div className="profile-avatar">
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #2563eb, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.8rem', fontWeight: 'bold' }}>
              AD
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

export default AdminNavbar;
