import { createContext, useCallback, useEffect, useState } from 'react';
import axios from 'axios';

export const AppContext = createContext();

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

const AppContextProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('carepoint_token') || '');
  const [userData, setUserData] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [doctorsLoading, setDoctorsLoading] = useState(false);
  const [doctorsError, setDoctorsError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const currencySymbol = '$';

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
      // Invalid / expired token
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
      if (data.success) {
        setDoctors(data.doctors || []);
      } else {
        setDoctorsError(data.message || 'Failed to load doctors');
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
    logout
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
