import { useContext, useEffect } from 'react';
import { X } from 'lucide-react';
import { AdminContext } from '../../context/AdminContext';
import { AppContext } from '../../context/AppContext';

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments, cancelAppointment, loading } =
    useContext(AdminContext);
  const { slotDateFormat, calculateAge, currencySymbol } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken, getAllAppointments]);

  return (
    <div className='w-full max-w-6xl m-4 sm:m-6'>
      <p className='mb-4 text-lg font-semibold text-gray-800'>All Appointments</p>

      <div className='bg-white border border-gray-100 rounded-xl text-sm max-h-[80vh] overflow-y-auto shadow-sm'>
        {/* Table Header matching Photo 3 */}
        <div className='hidden sm:grid grid-cols-[0.5fr_2.5fr_1fr_3fr_3fr_1fr_1fr] items-center py-4 px-6 border-b border-gray-100 bg-white text-gray-700 font-medium text-xs'>
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {loading && appointments.length === 0 && (
          <p className='p-8 text-center text-gray-400 text-sm'>Loading appointments...</p>
        )}

        {!loading && appointments.length === 0 && (
          <p className='p-8 text-center text-gray-400 text-sm'>No appointments recorded on platform.</p>
        )}

        {appointments.map((item, index) => (
          <div
            key={item._id}
            className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_2.5fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-600 py-3.5 px-6 border-b border-gray-50 hover:bg-gray-50/70 transition-colors text-xs'
          >
            <p className='max-sm:hidden text-gray-400 font-medium'>{index + 1}</p>

            {/* Patient Name & Avatar */}
            <div className='flex items-center gap-2.5'>
              <img
                src={item.userData?.image || '/doctors/doc1.png'}
                className='w-8 h-8 rounded-full object-cover bg-gray-100 border border-gray-100'
                alt=''
              />
              <p className='font-medium text-gray-800'>{item.userData?.name || 'Patient'}</p>
            </div>

            {/* Age */}
            <p className='max-sm:hidden font-medium text-gray-600'>
              {calculateAge(item.userData?.dob)}
            </p>

            {/* Date & Time */}
            <p className='font-medium text-gray-700'>
              {slotDateFormat(item.slotDate)}, {item.slotTime}
            </p>

            {/* Doctor Name & Avatar */}
            <div className='flex items-center gap-2.5'>
              <img
                src={item.doctorData?.image || '/doctors/doc1.png'}
                className='w-8 h-8 rounded-full object-cover bg-gray-100 border border-gray-100'
                alt=''
              />
              <p className='font-medium text-gray-800'>{item.doctorData?.name}</p>
            </div>

            {/* Fees */}
            <p className='font-semibold text-gray-800'>
              {currencySymbol}{item.amount}
            </p>

            {/* Action */}
            <div>
              {item.cancelled ? (
                <span className='text-red-400 font-medium'>Cancelled</span>
              ) : item.isCompleted ? (
                <span className='text-emerald-500 font-medium'>Completed</span>
              ) : (
                <button
                  onClick={() => cancelAppointment(item._id)}
                  title='Cancel Appointment'
                  className='w-8 h-8 rounded-full bg-red-50/80 hover:bg-red-100 text-red-400 hover:text-red-600 flex items-center justify-center transition-all'
                >
                  <X className='w-4 h-4' />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllAppointments;
