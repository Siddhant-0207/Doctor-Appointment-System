import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';
import { Sparkles } from 'lucide-react';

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
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white sticky top-0 z-20'>
      <div className='flex items-center gap-3'>
        <div
          className='flex items-center gap-2.5 cursor-pointer select-none'
          onClick={() => navigate('/')}
        >
          <div className='w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm'>
            <Sparkles className='w-5 h-5' />
          </div>
          <div>
            <div className='flex items-center gap-2'>
              <span className='font-bold text-xl tracking-tight text-gray-900'>CarePoint</span>
              <p className='border border-gray-400 px-2.5 py-0.5 rounded-full text-[11px] text-gray-600 font-medium'>
                {aToken ? 'Admin' : 'Doctor'}
              </p>
            </div>
            <p className='text-[10px] text-gray-400 font-medium -mt-1 tracking-wider'>
              Dashboard Panel
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className='bg-primary text-white text-sm px-8 py-2 rounded-full hover:bg-[#4d5ee8] transition-all font-medium shadow-sm'
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
