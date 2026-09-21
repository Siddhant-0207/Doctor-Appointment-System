import React, { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { token, userData, logout } = useContext(AppContext);
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
      <div onClick={() => navigate('/')} className='cursor-pointer flex items-center gap-2'>
        <div className='w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl'>C</div>
        <span className='font-bold text-xl tracking-wide text-gray-900'>CarePoint</span>
      </div>

      <ul className='hidden md:flex items-start gap-5 font-medium'>
        <NavLink to='/' className={({ isActive }) => isActive ? 'py-1 border-b-2 border-primary text-primary' : 'py-1'}>
          HOME
        </NavLink>
        <NavLink to='/doctors' className={({ isActive }) => isActive ? 'py-1 border-b-2 border-primary text-primary' : 'py-1'}>
          ALL DOCTORS
        </NavLink>
        <NavLink to='/about' className={({ isActive }) => isActive ? 'py-1 border-b-2 border-primary text-primary' : 'py-1'}>
          ABOUT
        </NavLink>
        <NavLink to='/contact' className={({ isActive }) => isActive ? 'py-1 border-b-2 border-primary text-primary' : 'py-1'}>
          CONTACT
        </NavLink>
      </ul>

      <div className='flex items-center gap-4'>
        {token ? (
          <div className='flex items-center gap-2 cursor-pointer relative group'>
            {userData?.image ? (
              <img src={userData.image} alt='' className='w-8 h-8 rounded-full object-cover' />
            ) : (
              <User className='w-8 h-8 rounded-full bg-gray-200 p-1' />
            )}
            <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
              <div className='min-w-48 bg-white rounded flex flex-col gap-4 p-4 shadow-lg border border-gray-100'>
                <p className='text-xs text-gray-400 truncate'>{userData?.name || 'Patient'}</p>
                <p onClick={() => navigate('/my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                <p onClick={() => navigate('/my-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
                <p onClick={handleLogout} className='hover:text-black cursor-pointer'>Logout</p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className='bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block hover:opacity-90 transition-all'
          >
            Create account
          </button>
        )}

        <div className='md:hidden flex items-center'>
          <button onClick={() => setShowMenu(!showMenu)} aria-label='Toggle menu'>
            {showMenu ? <X className='w-6 h-6 text-gray-600' /> : <Menu className='w-6 h-6 text-gray-600' />}
          </button>
        </div>
      </div>

      {showMenu && (
        <div className='md:hidden absolute top-16 left-0 w-full bg-white z-50 border-b shadow-sm'>
          <ul className='flex flex-col items-center gap-4 py-6 font-medium text-lg'>
            <NavLink onClick={() => setShowMenu(false)} to='/'>HOME</NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/doctors'>ALL DOCTORS</NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/about'>ABOUT</NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/contact'>CONTACT</NavLink>
            {!token && (
              <button
                onClick={() => { setShowMenu(false); navigate('/login'); }}
                className='bg-primary text-white px-8 py-2 rounded-full font-light mt-4'
              >
                Create account
              </button>
            )}
            {token && (
              <>
                <NavLink onClick={() => setShowMenu(false)} to='/my-profile'>My Profile</NavLink>
                <NavLink onClick={() => setShowMenu(false)} to='/my-appointments'>My Appointments</NavLink>
                <button onClick={() => { setShowMenu(false); handleLogout(); }} className='text-red-500 mt-2'>
                  Logout
                </button>
              </>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
