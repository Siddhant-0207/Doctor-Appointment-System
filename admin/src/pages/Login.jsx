import { useContext, useState } from 'react';
import axios from 'axios';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';
import { ShieldCheck, Stethoscope } from 'lucide-react';

const Login = () => {
  const [state, setState] = useState('Admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { setAToken, backendUrl } = useContext(AdminContext);
  const { setDToken } = useContext(DoctorContext);

  const handleToggle = (role) => {
    setState(role);
    setError('');
    setEmail('');
    setPassword('');
  };

  const handleQuickFill = () => {
    if (state === 'Admin') {
      setEmail('admin@carepoint.com');
      setPassword('Admin@123');
    } else {
      setEmail('rajesh.sharma@carepoint.in');
      setPassword('Doctor@123');
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (state === 'Admin') {
        let res;
        try {
          res = await axios.post(`${backendUrl}/api/admin/login`, { email, password });
        } catch (apiErr) {
          if (apiErr.response?.status === 404) {
            res = await axios.post(`${backendUrl}/api/user/admin-login`, { email, password });
          } else {
            throw apiErr;
          }
        }
        const data = res.data;
        if (data.success) {
          localStorage.setItem('aToken', data.token);
          setAToken(data.token);
        } else {
          setError(data.message || 'Login failed');
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/doctor/login`, {
          email,
          password
        });
        if (data.success) {
          localStorage.setItem('dToken', data.token);
          setDToken(data.token);
        } else {
          setError(data.message || 'Login failed');
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[85vh] flex items-center justify-center px-4'>
      <div className='flex flex-col gap-4 items-start p-8 min-w-[340px] sm:min-w-96 border border-gray-100 rounded-2xl text-[#5E5E5E] text-sm shadow-xl bg-white'>
        
        {/* Toggle Switch */}
        <div className='w-full flex items-center justify-center mb-1'>
          <div className='inline-flex bg-gray-100 p-1 rounded-full border border-gray-200 shadow-inner'>
            <button
              type='button'
              onClick={() => handleToggle('Admin')}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                state === 'Admin'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <ShieldCheck className='w-3.5 h-3.5' />
              Admin
            </button>
            <button
              type='button'
              onClick={() => handleToggle('Doctor')}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                state === 'Doctor'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Stethoscope className='w-3.5 h-3.5' />
              Doctor
            </button>
          </div>
        </div>

        <p className='text-2xl font-semibold m-auto text-gray-800 tracking-tight'>
          <span className='text-primary'>{state}</span> Login
        </p>

        {error && (
          <div className='w-full p-2.5 bg-red-50 text-red-600 rounded-lg text-xs border border-red-200'>
            {error}
          </div>
        )}

        <div className='w-full'>
          <p className='font-medium text-gray-700 text-xs mb-1'>Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className='border border-gray-300 rounded-lg w-full p-2.5 text-sm text-gray-800 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors'
            type='email'
            placeholder={state === 'Admin' ? 'admin@carepoint.com' : 'rajesh.sharma@carepoint.in'}
            required
          />
        </div>

        <div className='w-full'>
          <p className='font-medium text-gray-700 text-xs mb-1'>Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className='border border-gray-300 rounded-lg w-full p-2.5 text-sm text-gray-800 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors'
            type='password'
            placeholder='••••••••'
            required
          />
        </div>

        <div className='w-full flex justify-between items-center text-[11px] text-gray-500'>
          <span>Testing panel?</span>
          <button
            type='button'
            onClick={handleQuickFill}
            className='text-primary hover:underline font-medium'
          >
            Auto-fill {state} Credentials
          </button>
        </div>

        <button
          type='submit'
          disabled={loading}
          className='bg-primary hover:bg-[#4d5ee8] text-white w-full py-2.5 rounded-lg text-base mt-2 transition-all disabled:opacity-60 font-medium shadow-sm'
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <div className='w-full text-center mt-1'>
          {state === 'Admin' ? (
            <p className='text-xs text-gray-600'>
              Doctor Login?{' '}
              <span
                className='text-primary underline cursor-pointer font-medium hover:text-[#4d5ee8]'
                onClick={() => handleToggle('Doctor')}
              >
                Click here
              </span>
            </p>
          ) : (
            <p className='text-xs text-gray-600'>
              Admin Login?{' '}
              <span
                className='text-primary underline cursor-pointer font-medium hover:text-[#4d5ee8]'
                onClick={() => handleToggle('Admin')}
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
};

export default Login;
