import React from 'react';
import { Navbar } from '../components/Navbar';
import './AdminLayout.css';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="admin-layout">
      <Navbar />
      <div className="admin-content">
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;
