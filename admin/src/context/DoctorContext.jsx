import { createContext, useState, useCallback } from 'react';
import axios from 'axios';

export const DoctorContext = createContext();

const DoctorContextProvider = ({ children }) => {
  const [dToken, setDToken] = useState(() => localStorage.getItem('dToken') || '');
  const [appointments, setAppointments] = useState([]);
  const [dashData, setDashData] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  const getAppointments = useCallback(async () => {
    if (!dToken) return;
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/doctor/appointments`, {
        headers: { token: dToken }
      });
      if (data.success) {
        setAppointments(data.appointments);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [dToken, backendUrl]);

  const completeAppointment = async (appointmentId) => {
    if (!dToken) return;
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/doctor/complete-appointment`,
        { appointmentId },
        { headers: { token: dToken } }
      );
      if (data.success) {
        getAppointments();
        getDashData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const cancelAppointment = async (appointmentId) => {
    if (!dToken) return;
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/doctor/cancel-appointment`,
        { appointmentId },
        { headers: { token: dToken } }
      );
      if (data.success) {
        getAppointments();
        getDashData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getDashData = useCallback(async () => {
    if (!dToken) return;
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/doctor/dashboard`, {
        headers: { token: dToken }
      });
      if (data.success) {
        setDashData(data.dashData);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [dToken, backendUrl]);

  const getProfileData = useCallback(async () => {
    if (!dToken) return;
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/doctor/profile`, {
        headers: { token: dToken }
      });
      if (data.success) {
        setProfileData(data.profile || data.profileData);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [dToken, backendUrl]);

  const doctorLogout = () => {
    localStorage.removeItem('dToken');
    setDToken('');
    setAppointments([]);
    setDashData(null);
    setProfileData(null);
  };

  const value = {
    dToken,
    setDToken,
    backendUrl,
    appointments,
    getAppointments,
    completeAppointment,
    cancelAppointment,
    dashData,
    getDashData,
    profileData,
    setProfileData,
    getProfileData,
    getDoctorProfile: getProfileData,
    doctorLogout,
    loading
  };

  return <DoctorContext.Provider value={value}>{children}</DoctorContext.Provider>;
};

export default DoctorContextProvider;
