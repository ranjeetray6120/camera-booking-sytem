import { Suspense, lazy } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './layouts/Navbar';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import { Toast, ErrorBoundary, LoadingSpinner } from './components/ui';
import './index.css';

// Lazy Load Pages
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Booking = lazy(() => import('./pages/Booking'));
const Broadcast = lazy(() => import('./pages/Broadcast'));
const Viewer = lazy(() => import('./pages/Viewer'));
const DeveloperDashboard = lazy(() => import('./pages/DeveloperDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const PhotographerDashboard = lazy(() => import('./pages/PhotographerDashboard'));
const MyBookings = lazy(() => import('./pages/MyBookings'));
const ChatRooms = lazy(() => import('./pages/ChatRooms'));
const RoomChat = lazy(() => import('./pages/RoomChat'));
const About = lazy(() => import('./pages/About'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const Contact = lazy(() => import('./pages/Contact'));
const Explore = lazy(() => import('./pages/Explore'));
const MediaSelection = lazy(() => import('./pages/MediaSelection'));

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <ThemeProvider>
          <NotificationProvider>
            <Router>
              <Suspense fallback={<LoadingSpinner />}>
                <Routes>
                  {/* Public Routes */}
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />

                  {/* Public Content Routes */}
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/explore" element={<Explore />} />

                  {/* Protected/App Routes */}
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
                  <Route path="/media-selection" element={<MediaSelection />} />

                  {/* Default Redirect */}
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </Suspense>
            </Router>
            <Toast />
          </NotificationProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </QueryClientProvider>
  );
}

export default App;
