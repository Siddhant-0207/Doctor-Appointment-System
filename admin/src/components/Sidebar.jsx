import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Calendar, UserPlus, Users, User } from 'lucide-react';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  return (
    <div className='min-h-screen bg-white border-r w-64 flex-shrink-0'>
      {aToken && (
        <ul className='text-[#515151] mt-5'>
          <NavLink
            to='/admin-dashboard'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-6 md:px-9 md:min-w-64 cursor-pointer transition-colors ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary text-primary font-medium' : 'hover:bg-gray-50'
              }`
            }
          >
            <LayoutDashboard className='w-5 h-5' />
            <p className='hidden md:block'>Dashboard</p>
          </NavLink>

          <NavLink
            to='/all-appointments'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-6 md:px-9 md:min-w-64 cursor-pointer transition-colors ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary text-primary font-medium' : 'hover:bg-gray-50'
              }`
            }
          >
            <Calendar className='w-5 h-5' />
            <p className='hidden md:block'>Appointments</p>
          </NavLink>

          <NavLink
            to='/add-doctor'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-6 md:px-9 md:min-w-64 cursor-pointer transition-colors ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary text-primary font-medium' : 'hover:bg-gray-50'
              }`
            }
          >
            <UserPlus className='w-5 h-5' />
            <p className='hidden md:block'>Add Doctor</p>
          </NavLink>

          <NavLink
            to='/doctor-list'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-6 md:px-9 md:min-w-64 cursor-pointer transition-colors ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary text-primary font-medium' : 'hover:bg-gray-50'
              }`
            }
          >
            <Users className='w-5 h-5' />
            <p className='hidden md:block'>Doctors List</p>
          </NavLink>
        </ul>
      )}

      {dToken && (
        <ul className='text-[#515151] mt-5'>
          <NavLink
            to='/doctor-dashboard'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-6 md:px-9 md:min-w-64 cursor-pointer transition-colors ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary text-primary font-medium' : 'hover:bg-gray-50'
              }`
            }
          >
            <LayoutDashboard className='w-5 h-5' />
            <p className='hidden md:block'>Dashboard</p>
          </NavLink>

          <NavLink
            to='/doctor-appointments'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-6 md:px-9 md:min-w-64 cursor-pointer transition-colors ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary text-primary font-medium' : 'hover:bg-gray-50'
              }`
            }
          >
            <Calendar className='w-5 h-5' />
            <p className='hidden md:block'>Appointments</p>
          </NavLink>

          <NavLink
            to='/doctor-profile'
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-6 md:px-9 md:min-w-64 cursor-pointer transition-colors ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary text-primary font-medium' : 'hover:bg-gray-50'
              }`
            }
          >
            <User className='w-5 h-5' />
            <p className='hidden md:block'>Profile</p>
          </NavLink>
        </ul>
      )}
    </div>
  );
};

export default Sidebar;
