import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout.jsx';
import AdminLayout from '../layouts/AdminLayout.jsx';
import Home from '../pages/Home.jsx';
import About from '../pages/About.jsx';
import Contact from '../pages/Contact.jsx';
import Verify from '../pages/Verify.jsx';
import Documents from '../pages/Documents.jsx';
import Synopsis from '../pages/Synopsis.jsx';
import Report from '../pages/Report.jsx';
import Viva from '../pages/Viva.jsx';
import NotFound from '../pages/NotFound.jsx';
import Login from '../pages/admin/Login.jsx';
import Dashboard from '../pages/admin/Dashboard.jsx';
import AddCertificate from '../pages/admin/AddCertificate.jsx';
import ManageCertificates from '../pages/admin/ManageCertificates.jsx';
import EditCertificate from '../pages/admin/EditCertificate.jsx';
import VerificationHistory from '../pages/admin/VerificationHistory.jsx';
import ContactMessages from '../pages/admin/ContactMessages.jsx';
import Settings from '../pages/admin/Settings.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/verify/:certificateId" element={<Verify />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/synopsis" element={<Synopsis />} />
        <Route path="/report" element={<Report />} />
        <Route path="/viva" element={<Viva />} />
      </Route>

      <Route path="/admin/login" element={<Login />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="certificates" element={<ManageCertificates />} />
        <Route path="certificates/new" element={<AddCertificate />} />
        <Route path="certificates/:id/edit" element={<EditCertificate />} />
        <Route path="history" element={<VerificationHistory />} />
        <Route path="messages" element={<ContactMessages />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
