import { useContext, useEffect } from 'react';
import { XCircle } from 'lucide-react';
import { AdminContext } from '../../context/AdminContext';
import { AppContext } from '../../context/AppContext';

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments, cancelAppointment, loading } =
    useContext(AdminContext);
  const { slotDateFormat, currencySymbol } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken, getAllAppointments]);

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium text-gray-800'>All Appointments</p>

      <div className='bg-white border rounded-xl text-sm max-h-[80vh] overflow-y-scroll shadow-sm'>
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3.5 px-6 border-b bg-gray-50 text-gray-600 font-medium text-xs'>
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {loading && appointments.length === 0 && (
          <p className='p-6 text-center text-gray-400'>Loading appointments...</p>
        )}

        {!loading && appointments.length === 0 && (
          <p className='p-6 text-center text-gray-400'>No appointments recorded on platform.</p>
        )}

        {appointments.map((item, index) => (
          <div
            key={item._id}
            className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-600 py-3.5 px-6 border-b hover:bg-gray-50 transition-colors text-xs'
          >
            <p className='max-sm:hidden'>{index + 1}</p>
            <div className='flex items-center gap-2'>
              <img
                src={item.userData?.image || '/doctors/doc1.png'}
                className='w-8 h-8 rounded-full object-cover bg-gray-200'
                alt=''
              />
              <p className='font-medium text-gray-800'>{item.userData?.name}</p>
            </div>
            <p className='max-sm:hidden'>{item.userData?.gender || 'N/A'}</p>
            <p>
              {slotDateFormat(item.slotDate)}, {item.slotTime}
            </p>
            <div className='flex items-center gap-2'>
              <img
                src={item.doctorData?.image || '/doctors/doc1.png'}
                className='w-8 h-8 rounded-full object-cover bg-gray-200'
                alt=''
              />
              <p className='font-medium text-gray-800'>{item.doctorData?.name}</p>
            </div>
            <p className='font-semibold text-gray-800'>
              {currencySymbol}{item.amount}
            </p>
            {item.cancelled ? (
              <p className='text-red-500 font-medium'>Cancelled</p>
            ) : item.isCompleted ? (
              <p className='text-green-600 font-medium'>Completed</p>
            ) : (
              <button
                onClick={() => cancelAppointment(item._id)}
                title='Cancel appointment'
                className='p-1 text-gray-400 hover:text-red-500 transition-colors'
              >
                <XCircle className='w-5 h-5' />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllAppointments;
