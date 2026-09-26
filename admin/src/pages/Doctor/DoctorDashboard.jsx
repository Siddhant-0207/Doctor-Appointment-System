import { useContext, useEffect } from 'react';
import { Calendar, DollarSign, Users, CheckCircle, XCircle } from 'lucide-react';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';

const DoctorDashboard = () => {
  const { dToken, dashData, getDashData, cancelAppointment, completeAppointment, loading } =
    useContext(DoctorContext);
  const { currencySymbol, slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getDashData();
    }
  }, [dToken, getDashData]);

  if (loading && !dashData) {
    return <div className='m-5 text-gray-500'>Loading dashboard statistics...</div>;
  }

  if (!dashData) {
    return null;
  }

  return (
    <div className='m-5 w-full pr-10'>
      <div className='flex flex-wrap gap-4'>
        <div className='flex items-center gap-4 bg-white p-5 min-w-56 rounded-xl border border-gray-100 shadow-sm hover:scale-105 transition-all'>
          <div className='w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center'>
            <DollarSign className='w-7 h-7' />
          </div>
          <div>
            <p className='text-2xl font-semibold text-gray-800'>
              {currencySymbol}{dashData.earnings}
            </p>
            <p className='text-gray-400 text-sm'>Earnings</p>
          </div>
        </div>

        <div className='flex items-center gap-4 bg-white p-5 min-w-56 rounded-xl border border-gray-100 shadow-sm hover:scale-105 transition-all'>
          <div className='w-14 h-14 bg-indigo-50 text-primary rounded-xl flex items-center justify-center'>
            <Calendar className='w-7 h-7' />
          </div>
          <div>
            <p className='text-2xl font-semibold text-gray-800'>{dashData.appointments}</p>
            <p className='text-gray-400 text-sm'>Appointments</p>
          </div>
        </div>

        <div className='flex items-center gap-4 bg-white p-5 min-w-56 rounded-xl border border-gray-100 shadow-sm hover:scale-105 transition-all'>
          <div className='w-14 h-14 bg-indigo-50 text-primary rounded-xl flex items-center justify-center'>
            <Users className='w-7 h-7' />
          </div>
          <div>
            <p className='text-2xl font-semibold text-gray-800'>{dashData.patients}</p>
            <p className='text-gray-400 text-sm'>Patients</p>
          </div>
        </div>
      </div>

      <div className='bg-white rounded-xl border border-gray-100 shadow-sm mt-10'>
        <div className='flex items-center gap-2.5 px-6 py-4 border-b'>
          <Calendar className='w-5 h-5 text-primary' />
          <p className='font-semibold text-gray-800'>Recent Appointments</p>
        </div>

        <div className='divide-y divide-gray-100'>
          {dashData.latestAppointments.length === 0 && (
            <p className='p-6 text-gray-400 text-sm'>No patient bookings yet.</p>
          )}

          {dashData.latestAppointments.map((item) => (
            <div key={item._id} className='flex items-center px-6 py-3.5 gap-4 hover:bg-gray-50'>
              <img
                className='w-10 h-10 rounded-full bg-gray-200 object-cover'
                src={item.userData?.image || '/doctors/doc1.png'}
                alt=''
              />
              <div className='flex-1 text-sm'>
                <p className='text-gray-800 font-medium'>{item.userData?.name}</p>
                <p className='text-gray-500 text-xs'>
                  {slotDateFormat(item.slotDate)} | {item.slotTime}
                </p>
              </div>

              {item.cancelled ? (
                <p className='text-red-500 text-xs font-medium'>Cancelled</p>
              ) : item.isCompleted ? (
                <p className='text-green-600 text-xs font-medium'>Completed</p>
              ) : (
                <div className='flex items-center gap-2'>
                  <button
                    onClick={() => completeAppointment(item._id)}
                    title='Mark Complete'
                    className='text-emerald-500 hover:text-emerald-700 p-1'
                  >
                    <CheckCircle className='w-5 h-5' />
                  </button>
                  <button
                    onClick={() => cancelAppointment(item._id)}
                    title='Cancel Booking'
                    className='text-red-400 hover:text-red-600 p-1'
                  >
                    <XCircle className='w-5 h-5' />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
