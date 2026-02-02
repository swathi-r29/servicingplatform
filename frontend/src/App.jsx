import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import MyBookings from './pages/MyBookings';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import Support from './pages/Support';
import SupportChat from './pages/SupportChat';
import Profile from './pages/Profile';
import Payments from './pages/Payments';
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/bookings" replace />} />
        <Route path="bookings" element={<MyBookings />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="explore" element={<Explore />} />
        <Route path="support" element={<Support />} />
        <Route path="support-chat" element={<SupportChat />} />
        <Route path="profile" element={<Profile />} />
        <Route path="payments" element={<Payments />} />
      </Route>
    </Routes>
  );
}

export default App;
