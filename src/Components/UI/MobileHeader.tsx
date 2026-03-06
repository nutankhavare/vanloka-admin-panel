import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

interface MobileHeaderProps {
  onMenuToggle: () => void;
}

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/roles-permissions': 'Roles & Permissions',
  '/masters': 'Masters',
  '/masters/beacon-devices': 'Beacon Devices',
  '/masters/gps-devices': 'GPS Devices',
  '/plans': 'Plan Management',
  '/organisations': 'Organisation Management',
  '/staffs': 'Staff Management',
  '/vendors': 'Vendor Management',
  '/app-users': 'App Users',
  '/travelers': 'Travellers',
  '/feedbacks': 'Feedbacks',
  '/reports': 'Reports',
  '/settings': 'Settings',
};

const MobileHeader: React.FC<MobileHeaderProps> = ({ onMenuToggle }) => {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'Dashboard';

  return (
    <header className="mobile-header">
      <button className="menu-toggle" onClick={onMenuToggle}>
        <span></span><span></span><span></span>
      </button>
      <div className="mobile-brand">VANLOKA</div>
      <div className="mobile-page-title">{title}</div>
    </header>
  );
};

export default MobileHeader;
