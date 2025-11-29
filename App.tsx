
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Barbers from './pages/Barbers';
import Gallery from './pages/Gallery';
import Booking from './pages/Booking';
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import Appointments from './pages/admin/Appointments';
import ManageBarbers from './pages/admin/ManageBarbers';
import ManageServices from './pages/admin/ManageServices';
import ManageGallery from './pages/admin/ManageGallery';
import { LanguageProvider } from './lib/i18n';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/services" element={<Layout><Services /></Layout>} />
          <Route path="/barbers" element={<Layout><Barbers /></Layout>} />
          <Route path="/gallery" element={<Layout><Gallery /></Layout>} />
          <Route path="/booking" element={<Layout><Booking /></Layout>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/*" element={<Dashboard />}>
            <Route path="appointments" element={<Appointments />} />
            <Route path="barbers" element={<ManageBarbers />} />
            <Route path="services" element={<ManageServices />} />
            <Route path="gallery" element={<ManageGallery />} />
          </Route>
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
