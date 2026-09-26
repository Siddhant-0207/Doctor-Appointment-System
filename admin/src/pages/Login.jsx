import { useContext, useState } from 'react';
import axios from 'axios';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';

const Login = () => {
  const [state, setState] = useState('Admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { setAToken, backendUrl } = useContext(AdminContext);
  const { setDToken } = useContext(DoctorContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (state === 'Admin') {
        const { data } = await axios.post(`${backendUrl}/api/user/admin-login`, {
          email,
          password
        });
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
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center justify-center px-4'>
      <div className='flex flex-col gap-3 items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg bg-white'>
        <p className='text-2xl font-semibold m-auto text-gray-800'>
          <span className='text-primary'>{state}</span> Login
        </p>

        {error && (
          <div className='w-full p-2.5 bg-red-50 text-red-600 rounded text-xs border border-red-200'>
            {error}
          </div>
        )}

        <div className='w-full'>
          <p className='font-medium text-gray-700'>Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className='border border-[#DADADA] rounded w-full p-2 mt-1 focus:outline-primary'
            type='email'
            placeholder='name@example.com'
            required
          />
        </div>

        <div className='w-full'>
          <p className='font-medium text-gray-700'>Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className='border border-[#DADADA] rounded w-full p-2 mt-1 focus:outline-primary'
            type='password'
            placeholder='••••••••'
            required
          />
        </div>

        <button
          type='submit'
          disabled={loading}
          className='bg-primary text-white w-full py-2.5 rounded-md text-base mt-2 hover:opacity-90 transition-all disabled:opacity-60 font-light'
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        {state === 'Admin' ? (
          <p className='text-xs mt-2'>
            Doctor Login?{' '}
            <span
              className='text-primary underline cursor-pointer font-medium'
              onClick={() => {
                setState('Doctor');
                setError('');
              }}
            >
              Click here
            </span>
          </p>
        ) : (
          <p className='text-xs mt-2'>
            Admin Login?{' '}
            <span
              className='text-primary underline cursor-pointer font-medium'
              onClick={() => {
                setState('Admin');
                setError('');
              }}
            >
              Click here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
