import { createContext, useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { doctors as defaultDoctors } from '../assets/assets';

export const AppContext = createContext();

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

const AppContextProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('carepoint_token') || '');
  const [userData, setUserData] = useState(null);
  const [doctors, setDoctors] = useState(defaultDoctors);
  const [doctorsLoading, setDoctorsLoading] = useState(false);
  const [doctorsError, setDoctorsError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const currencySymbol = '₹';

  const addNotification = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 6000);
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const loadUserProfile = useCallback(async (activeToken = token) => {
    if (!activeToken) {
      setUserData(null);
      return;
    }
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/get-profile`, {
        headers: { token: activeToken }
      });
      if (data.success) {
        setUserData(data.user);
      } else {
        setUserData(null);
      }
    } catch (error) {
      console.error(error);
      localStorage.removeItem('carepoint_token');
      setToken('');
      setUserData(null);
    }
  }, [token]);

  const getDoctorsData = useCallback(async (params = {}) => {
    setDoctorsLoading(true);
    setDoctorsError('');
    try {
      const { data } = await axios.get(`${backendUrl}/api/doctor/list`, { params });
      if (data.success && Array.isArray(data.doctors) && data.doctors.length > 0) {
        setDoctors(data.doctors);
      } else {
        setDoctors((prev) => (prev && prev.length > 0 ? prev : defaultDoctors));
      }
    } catch (error) {
      console.error(error);
      setDoctorsError(error.response?.data?.message || 'Failed to load doctors');
    } finally {
      setDoctorsLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    setAuthLoading(true);
    try {
      const { data } = await axios.post(`${backendUrl}/api/user/login`, { email, password });
      if (data.success) {
        localStorage.setItem('carepoint_token', data.token);
        setToken(data.token);
        setUserData(data.user || null);
        return { success: true };
      }
      return { success: false, message: data.message || 'Login failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    } finally {
      setAuthLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setAuthLoading(true);
    try {
      const { data } = await axios.post(`${backendUrl}/api/user/register`, {
        name,
        email,
        password
      });
      if (data.success) {
        localStorage.setItem('carepoint_token', data.token);
        setToken(data.token);
        setUserData(data.user || null);
        return { success: true };
      }
      return { success: false, message: data.message || 'Registration failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed'
      };
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('carepoint_token');
    setToken('');
    setUserData(null);
  };

  const getAiRecommendation = async (symptoms) => {
    try {
      const { data } = await axios.post(`${backendUrl}/api/ai/recommend`, { symptoms });
      return data;
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'AI service temporarily unavailable'
      };
    }
  };

  const chatCareNavigator = async (message, history = []) => {
    try {
      const headers = token ? { token } : {};
      const { data } = await axios.post(
        `${backendUrl}/api/ai/chat`,
        { message, history },
        { headers }
      );
      return data;
    } catch (err) {
      return {
        success: false,
        reply: "Care Navigator is temporarily unavailable. Please try again shortly."
      };
    }
  };

  const slotDateFormat = (slotDate) => {
    if (!slotDate) return '';
    const [d, m, y] = slotDate.split('_');
    return `${d}/${m}/${y}`;
  };

  useEffect(() => {
    getDoctorsData();
  }, [getDoctorsData]);

  useEffect(() => {
    if (token) {
      loadUserProfile(token);
    } else {
      setUserData(null);
    }
  }, [token, loadUserProfile]);

  useEffect(() => {
    const socket = io(backendUrl);

    if (userData?._id) {
      socket.emit('join', userData._id);
    }

    socket.on('appointmentBooked', (data) => {
      addNotification(data.message || 'Appointment booked successfully!', 'success');
    });

    socket.on('appointmentCancelled', (data) => {
      addNotification(data.message || 'An appointment has been cancelled.', 'warning');
    });

    socket.on('appointmentCompleted', (data) => {
      addNotification(data.message || 'Your appointment has been marked completed.', 'success');
    });

    socket.on('prescriptionUploaded', (data) => {
      addNotification(data.message || 'New prescription uploaded by your doctor.', 'info');
    });

    socket.on('paymentConfirmed', (data) => {
      addNotification(data.message || 'Payment confirmed successfully.', 'success');
    });

    return () => {
      socket.disconnect();
    };
  }, [userData]);

  const value = {
    backendUrl,
    currencySymbol,
    token,
    setToken,
    userData,
    setUserData,
    doctors,
    doctorsLoading,
    doctorsError,
    authLoading,
    getDoctorsData,
    loadUserProfile,
    login,
    register,
    logout,
    notifications,
    removeNotification,
    getAiRecommendation,
    chatCareNavigator,
    slotDateFormat
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
