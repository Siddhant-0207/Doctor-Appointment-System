import { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, User, Sparkles } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import AiDoctorRecommendationModal from './AiDoctorRecommendationModal';

const Navbar = () => {
  const navigate = useNavigate();
  const { token, userData, logout } = useContext(AppContext);
  const [showMenu, setShowMenu] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-200'>
        <div onClick={() => navigate('/')} className='cursor-pointer flex items-center gap-2'>
          <div className='w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl'>
            C
          </div>
          <span className='font-bold text-xl tracking-wide text-gray-900'>CarePoint</span>
        </div>

        <ul className='hidden md:flex items-center gap-6 font-medium text-gray-700 text-xs tracking-wider'>
          <NavLink
            to='/'
            className={({ isActive }) =>
              isActive ? 'py-1 border-b-2 border-primary text-primary' : 'py-1 hover:text-primary transition-colors'
            }
          >
            HOME
          </NavLink>
          <NavLink
            to='/doctors'
            className={({ isActive }) =>
              isActive ? 'py-1 border-b-2 border-primary text-primary' : 'py-1 hover:text-primary transition-colors'
            }
          >
            ALL DOCTORS
          </NavLink>
          <NavLink
            to='/about'
            className={({ isActive }) =>
              isActive ? 'py-1 border-b-2 border-primary text-primary' : 'py-1 hover:text-primary transition-colors'
            }
          >
            ABOUT
          </NavLink>
          <NavLink
            to='/contact'
            className={({ isActive }) =>
              isActive ? 'py-1 border-b-2 border-primary text-primary' : 'py-1 hover:text-primary transition-colors'
            }
          >
            CONTACT
          </NavLink>
        </ul>

        <div className='flex items-center gap-3'>
          <button
            onClick={() => setShowAiModal(true)}
            className='hidden sm:flex items-center gap-1.5 bg-indigo-50 text-primary border border-indigo-200 text-xs px-3 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all duration-300 font-medium'
          >
            <Sparkles className='w-3.5 h-3.5' /> AI Triage
          </button>

          {token ? (
            <div className='flex items-center gap-2 cursor-pointer relative group'>
              {userData?.image ? (
                <img src={userData.image} alt='' className='w-8 h-8 rounded-full object-cover' />
              ) : (
                <User className='w-8 h-8 rounded-full bg-gray-200 p-1 text-gray-600' />
              )}
              <div className='absolute top-0 right-0 pt-12 text-sm font-normal text-gray-600 z-20 hidden group-hover:block'>
                <div className='min-w-48 bg-white rounded-xl flex flex-col gap-3 p-4 shadow-xl border border-gray-100'>
                  <p className='text-xs text-gray-400 font-medium truncate border-b pb-2'>
                    {userData?.name || 'Patient'}
                  </p>
                  <p onClick={() => navigate('/my-profile')} className='hover:text-primary cursor-pointer transition-colors'>
                    My Profile
                  </p>
                  <p onClick={() => navigate('/my-appointments')} className='hover:text-primary cursor-pointer transition-colors'>
                    My Appointments
                  </p>
                  <p onClick={handleLogout} className='hover:text-red-500 cursor-pointer transition-colors'>
                    Logout
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className='bg-primary text-white px-7 py-2.5 rounded-full font-light text-xs hidden md:block hover:opacity-90 transition-all'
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
          <div className='md:hidden absolute top-16 left-0 w-full bg-white z-50 border-b shadow-lg p-6'>
            <ul className='flex flex-col items-center gap-4 font-medium text-base'>
              <NavLink onClick={() => setShowMenu(false)} to='/'>HOME</NavLink>
              <NavLink onClick={() => setShowMenu(false)} to='/doctors'>ALL DOCTORS</NavLink>
              <NavLink onClick={() => setShowMenu(false)} to='/about'>ABOUT</NavLink>
              <NavLink onClick={() => setShowMenu(false)} to='/contact'>CONTACT</NavLink>
              <button
                onClick={() => { setShowMenu(false); setShowAiModal(true); }}
                className='flex items-center gap-1.5 text-primary text-sm font-medium py-1'
              >
                <Sparkles className='w-4 h-4' /> AI Symptom Finder
              </button>
              {!token && (
                <button
                  onClick={() => { setShowMenu(false); navigate('/login'); }}
                  className='bg-primary text-white px-8 py-2 rounded-full font-light mt-2'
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

      <AiDoctorRecommendationModal isOpen={showAiModal} onClose={() => setShowAiModal(false)} />
    </>
  );
};

export default Navbar;
