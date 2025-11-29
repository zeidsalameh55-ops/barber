import React, { useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const verified = localStorage.getItem('admin_pin_verified');
    if (!verified) {
      navigate('/admin');
    }
  }, [navigate]);

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
};

export default Dashboard;
