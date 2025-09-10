import React from 'react';
import { Outlet } from 'react-router-dom';
import AppSidebar from '../../../widgets/AppSidebar';
import './MainLayout.scss';

const MainLayout: React.FC = () => {
  return (
    <div className="MainLayout">
      <AppSidebar />
      <div className="MainLayout__content">
        <Outlet />
      </div>
    </div>
  )
}

export default MainLayout