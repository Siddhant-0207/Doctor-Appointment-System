import { useContext, useEffect } from 'react';
import { Users, Calendar, Stethoscope, DollarSign, X } from 'lucide-react';
import { AdminContext } from '../../context/AdminContext';
import { AppContext } from '../../context/AppContext';

const Dashboard = () => {
  const { aToken, getDashData, cancelAppointment, dashData, loading } = useContext(AdminContext);
  const { slotDateFormat, currencySymbol } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getDashData();
    }
  }, [aToken, getDashData]);

  if (loading && !dashData) {
    return <div className='m-6 text-gray-500 text-sm'>Loading dashboard statistics...</div>;
  }

  if (!dashData) {
    return null;
  }

  return (
    <div className='m-4 sm:m-6 w-full pr-4 sm:pr-8'>
      {/* 3 Metric Cards matching Photo 2 */}
      <div className='flex flex-wrap gap-4'>
        {/* Doctors Card */}
        <div className='flex items-center gap-4 bg-white p-5 min-w-56 flex-1 rounded-xl border border-gray-100 shadow-sm hover:scale-[1.02] transition-all'>
          <div className='w-14 h-14 bg-blue-50 text-primary rounded-xl flex items-center justify-center'>
            <Stethoscope className='w-7 h-7' />
          </div>
          <div>
            <p className='text-2xl font-bold text-gray-800'>{dashData.doctors}</p>
            <p className='text-gray-400 text-sm font-medium'>Doctors</p>
          </div>
        </div>

        {/* Appointments Card */}
        <div className='flex items-center gap-4 bg-white p-5 min-w-56 flex-1 rounded-xl border border-gray-100 shadow-sm hover:scale-[1.02] transition-all'>
          <div className='w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center'>
            <Calendar className='w-7 h-7' />
          </div>
          <div>
            <p className='text-2xl font-bold text-gray-800'>{dashData.appointments}</p>
            <p className='text-gray-400 text-sm font-medium'>Appointments</p>
          </div>
        </div>

        {/* Patients Card */}
        <div className='flex items-center gap-4 bg-white p-5 min-w-56 flex-1 rounded-xl border border-gray-100 shadow-sm hover:scale-[1.02] transition-all'>
          <div className='w-14 h-14 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center'>
            <Users className='w-7 h-7' />
          </div>
          <div>
            <p className='text-2xl font-bold text-gray-800'>{dashData.patients}</p>
            <p className='text-gray-400 text-sm font-medium'>Patients</p>
          </div>
        </div>

        {/* Revenue Card (Bonus) */}
        <div className='flex items-center gap-4 bg-white p-5 min-w-56 flex-1 rounded-xl border border-gray-100 shadow-sm hover:scale-[1.02] transition-all'>
          <div className='w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center'>
            <DollarSign className='w-7 h-7' />
          </div>
          <div>
            <p className='text-2xl font-bold text-gray-800'>
              {currencySymbol}{dashData.earnings}
            </p>
            <p className='text-gray-400 text-sm font-medium'>Revenue</p>
          </div>
        </div>
      </div>

      {/* Latest Bookings Card matching Photo 2 */}
      <div className='bg-white rounded-xl border border-gray-100 shadow-sm mt-8 overflow-hidden'>
        <div className='flex items-center gap-2.5 px-6 py-4 border-b border-gray-100'>
          <div className='p-1 bg-indigo-50 text-primary rounded'>
            <Calendar className='w-4 h-4' />
          </div>
          <p className='font-semibold text-gray-800 text-sm sm:text-base'>Latest Bookings</p>
        </div>

        <div className='divide-y divide-gray-100'>
          {dashData.latestAppointments.length === 0 && (
            <p className='p-8 text-center text-gray-400 text-sm'>No bookings recorded yet.</p>
          )}

          {dashData.latestAppointments.map((item) => (
            <div
              key={item._id}
              className='flex items-center px-6 py-3.5 gap-4 hover:bg-gray-50/80 transition-colors'
            >
              <img
                className='w-11 h-11 rounded-full bg-gray-100 object-cover border border-gray-100'
                src={item.doctorData?.image || '/doctors/doc1.png'}
                alt=''
              />

              <div className='flex-1 text-sm'>
                <p className='text-gray-800 font-medium hover:text-primary transition-colors cursor-pointer'>
                  {item.doctorData?.name}
                </p>
                <p className='text-gray-500 text-xs mt-0.5'>
                  Booking on {slotDateFormat(item.slotDate)}
                </p>
              </div>

              {item.cancelled ? (
                <p className='text-red-400 text-xs font-medium'>Cancelled</p>
              ) : item.isCompleted ? (
                <p className='text-emerald-500 text-xs font-medium'>Completed</p>
              ) : (
                <button
                  onClick={() => cancelAppointment(item._id)}
                  title='Cancel Booking'
                  className='w-8 h-8 rounded-full bg-red-50/80 hover:bg-red-100 text-red-400 hover:text-red-600 flex items-center justify-center transition-all'
                >
                  <X className='w-4 h-4' />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
