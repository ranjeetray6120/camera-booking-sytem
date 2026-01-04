import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import Broadcast from './pages/Broadcast';
import Viewer from './pages/Viewer';
import DeveloperDashboard from './pages/DeveloperDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PhotographerDashboard from './pages/PhotographerDashboard';
import MyBookings from './pages/MyBookings';
import ChatRooms from './pages/ChatRooms';
import RoomChat from './pages/RoomChat';
import About from './pages/About';
import ServicesPage from './pages/ServicesPage';
import Contact from './pages/Contact';
import Explore from './pages/Explore';
import MediaSelection from './pages/MediaSelection';
import Navbar from './layouts/Navbar';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import { Toast } from './components/ui';
import './index.css';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <NotificationProvider>
          <Router>
            <Routes>
              {/* ... routes ... */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/broadcast/:bookingId" element={<Broadcast />} />
              <Route path="/watch/:bookingId" element={<Viewer />} />
              <Route path="/developer" element={<DeveloperDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/chat-rooms" element={<ChatRooms />} />
              <Route path="/chat-room/:roomId" element={<RoomChat />} />
              <Route path="/photographer" element={<PhotographerDashboard />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/media-selection" element={<MediaSelection />} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Router>
          <Toast />
        </NotificationProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
