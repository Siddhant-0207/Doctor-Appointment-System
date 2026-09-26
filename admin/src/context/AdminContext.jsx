import { createContext, useState, useCallback } from 'react';
import axios from 'axios';

export const AdminContext = createContext();

const AdminContextProvider = ({ children }) => {
  const [aToken, setAToken] = useState(() => localStorage.getItem('aToken') || '');
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [dashData, setDashData] = useState(null);
  const [loading, setLoading] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  const getAllDoctors = useCallback(async () => {
    if (!aToken) return;
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/admin/all-doctors`, {
        headers: { token: aToken }
      });
      if (data.success) {
        setDoctors(data.doctors);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [aToken, backendUrl]);

  const changeAvailability = async (docId) => {
    if (!aToken) return;
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/admin/change-availability`,
        { docId },
        { headers: { token: aToken } }
      );
      if (data.success) {
        getAllDoctors();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getAllAppointments = useCallback(async () => {
    if (!aToken) return;
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/admin/appointments`, {
        headers: { token: aToken }
      });
      if (data.success) {
        setAppointments(data.appointments);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [aToken, backendUrl]);

  const cancelAppointment = async (appointmentId) => {
    if (!aToken) return;
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/admin/cancel-appointment`,
        { appointmentId },
        { headers: { token: aToken } }
      );
      if (data.success) {
        getAllAppointments();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getDashData = useCallback(async () => {
    if (!aToken) return;
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/admin/dashboard`, {
        headers: { token: aToken }
      });
      if (data.success) {
        setDashData(data.dashData);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [aToken, backendUrl]);

  const adminLogout = () => {
    localStorage.removeItem('aToken');
    setAToken('');
    setDoctors([]);
    setAppointments([]);
    setDashData(null);
  };

  const value = {
    aToken,
    setAToken,
    backendUrl,
    doctors,
    getAllDoctors,
    changeAvailability,
    appointments,
    getAllAppointments,
    cancelAppointment,
    dashData,
    getDashData,
    adminLogout,
    loading
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};

export default AdminContextProvider;
