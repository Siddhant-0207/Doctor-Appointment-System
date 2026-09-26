import { useContext } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { AdminContext } from './context/AdminContext';
import { DoctorContext } from './context/DoctorContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Admin/Dashboard';
import AllAppointments from './pages/Admin/AllAppointments';
import AddDoctor from './pages/Admin/AddDoctor';
import DoctorsList from './pages/Admin/DoctorsList';
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import DoctorAppointments from './pages/Doctor/DoctorAppointments';
import DoctorProfile from './pages/Doctor/DoctorProfile';

function App() {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  if (!aToken && !dToken) {
    return (
      <div className='bg-[#F8FAFC] min-h-screen'>
        <Login />
      </div>
    );
  }

  return (
    <div className='bg-[#F8FAFC] min-h-screen'>
      <Navbar />
      <div className='flex items-start'>
        <Sidebar />
        <div className='flex-1 p-2 sm:p-6 overflow-x-hidden'>
          {aToken && (
            <Routes>
              <Route path='/' element={<Navigate to='/admin-dashboard' replace />} />
              <Route path='/admin-dashboard' element={<Dashboard />} />
              <Route path='/all-appointments' element={<AllAppointments />} />
              <Route path='/add-doctor' element={<AddDoctor />} />
              <Route path='/doctor-list' element={<DoctorsList />} />
              <Route path='*' element={<Navigate to='/admin-dashboard' replace />} />
            </Routes>
          )}

          {dToken && (
            <Routes>
              <Route path='/' element={<Navigate to='/doctor-dashboard' replace />} />
              <Route path='/doctor-dashboard' element={<DoctorDashboard />} />
              <Route path='/doctor-appointments' element={<DoctorAppointments />} />
              <Route path='/doctor-profile' element={<DoctorProfile />} />
              <Route path='*' element={<Navigate to='/doctor-dashboard' replace />} />
            </Routes>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
