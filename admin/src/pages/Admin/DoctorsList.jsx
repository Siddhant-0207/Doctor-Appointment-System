import { useContext, useEffect } from 'react';
import { AdminContext } from '../../context/AdminContext';

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability, loading } = useContext(AdminContext);

  useEffect(() => {
    if (aToken) {
      getAllDoctors();
    }
  }, [aToken, getAllDoctors]);

  return (
    <div className='m-5 max-h-[90vh] overflow-y-scroll w-full'>
      <h1 className='text-lg font-medium text-gray-800 mb-4'>All Doctors</h1>

      {loading && doctors.length === 0 && (
        <p className='text-gray-400'>Loading doctors...</p>
      )}

      {!loading && doctors.length === 0 && (
        <p className='text-gray-400'>No doctors registered yet.</p>
      )}

      <div className='w-full flex flex-wrap gap-4 pt-2 gap-y-6'>
        {doctors.map((item) => (
          <div
            className='border border-indigo-200 rounded-xl max-w-56 overflow-hidden cursor-pointer group bg-white shadow-sm'
            key={item._id}
          >
            <div className='bg-indigo-50 group-hover:bg-primary transition-all duration-500 overflow-hidden flex items-center justify-center'>
              <img
                className='h-52 object-cover transition-transform duration-500 group-hover:scale-105'
                src={item.image || '/doctors/doc1.png'}
                alt=''
              />
            </div>
            <div className='p-4'>
              <p className='text-neutral-800 text-base font-medium'>{item.name}</p>
              <p className='text-zinc-600 text-xs mt-0.5'>{item.speciality}</p>
              <p className='text-zinc-400 text-xs mt-0.5'>{item.degree} • {item.experience}</p>
              <div className='mt-2.5 flex items-center gap-1.5 text-xs text-gray-700'>
                <input
                  onChange={() => changeAvailability(item._id)}
                  type='checkbox'
                  checked={item.available !== false}
                  className='cursor-pointer accent-primary'
                />
                <p>Available</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsList;
