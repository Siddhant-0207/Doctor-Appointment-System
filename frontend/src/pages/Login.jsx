import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Login = () => {
  const navigate = useNavigate();
  const { login, register, authLoading, token } = useContext(AppContext);

  const [state, setState] = useState('Sign Up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) navigate('/');
  }, [token, navigate]);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setError('');

    const result =
      state === 'Sign Up'
        ? await register(name.trim(), email.trim(), password)
        : await login(email.trim(), password);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message || 'Something went wrong');
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
        <p className='text-2xl font-semibold'>{state === 'Sign Up' ? 'Create Account' : 'Login'}</p>
        <p>Please {state === 'Sign Up' ? 'sign up' : 'log in'} to book appointment on CarePoint</p>

        {error && (
          <p className='w-full text-red-600 bg-red-50 border border-red-100 rounded px-3 py-2'>
            {error}
          </p>
        )}

        {state === 'Sign Up' && (
          <div className='w-full'>
            <p>Full Name</p>
            <input
              className='border border-zinc-300 rounded w-full p-2 mt-1'
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </div>
        )}

        <div className='w-full'>
          <p>Email</p>
          <input
            className='border border-zinc-300 rounded w-full p-2 mt-1'
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        <div className='w-full'>
          <p>Password</p>
          <input
            className='border border-zinc-300 rounded w-full p-2 mt-1'
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            minLength={6}
            required
          />
        </div>

        <button
          type='submit'
          disabled={authLoading}
          className='bg-primary text-white w-full py-2 rounded-md text-base disabled:opacity-60'
        >
          {authLoading
            ? 'Please wait...'
            : state === 'Sign Up'
              ? 'Create Account'
              : 'Login'}
        </button>

        {state === 'Sign Up'
          ? (
            <p>
              Already have an account?{' '}
              <span onClick={() => { setState('Login'); setError(''); }} className='text-primary underline cursor-pointer'>
                Login here
              </span>
            </p>
          )
          : (
            <p>
              Create a new account?{' '}
              <span onClick={() => { setState('Sign Up'); setError(''); }} className='text-primary underline cursor-pointer'>
                Click here
              </span>
            </p>
          )}
      </div>
    </form>
  );
};

export default Login;
