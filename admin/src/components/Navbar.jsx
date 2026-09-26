import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';

const Navbar = () => {
  const { aToken, adminLogout } = useContext(AdminContext);
  const { dToken, doctorLogout } = useContext(DoctorContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    if (aToken) {
      adminLogout();
    }
    if (dToken) {
      doctorLogout();
    }
    navigate('/');
  };

  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
      <div className='flex items-center gap-3 text-xs'>
        <div className='flex items-center gap-2 cursor-pointer' onClick={() => navigate('/')}>
          <div className='w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg'>
            C
          </div>
          <span className='font-bold text-xl tracking-wide text-gray-900'>CarePoint</span>
        </div>
        <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600 font-medium'>
          {aToken ? 'Admin' : 'Doctor'}
        </p>
      </div>
      <button
        onClick={handleLogout}
        className='bg-primary text-white text-sm px-8 py-2 rounded-full hover:opacity-90 transition-all font-light'
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
