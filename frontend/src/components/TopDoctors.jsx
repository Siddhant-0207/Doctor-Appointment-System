import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors, doctorsLoading, doctorsError } = useContext(AppContext);

  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
      <h1 className='text-3xl font-medium'>Top Doctors to Book</h1>
      <p className='sm:w-1/3 text-center text-sm'>
        Simply browse through our extensive list of trusted CarePoint doctors.
      </p>

      {doctorsLoading && <p className='text-gray-500 mt-6'>Loading doctors...</p>}
      {doctorsError && <p className='text-red-500 mt-6'>{doctorsError}</p>}

      <div className='w-full grid gap-4 pt-5 gap-y-6 px-3 sm:px-0 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {doctors.slice(0, 8).map((item) => (
          <div
            key={item._id}
            onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0); }}
            className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 hover:shadow-xl'
          >
            <div className='bg-blue-50 flex items-center justify-center border-b border-blue-100 overflow-hidden'>
              <img className='h-56 object-cover bg-blue-50' src={item.image} alt={item.name} />
            </div>
            <div className='p-4'>
              <div className={`flex items-center gap-2 text-sm mb-2 ${item.available !== false ? 'text-green-500' : 'text-gray-400'}`}>
                <p className={`w-2 h-2 rounded-full ${item.available !== false ? 'bg-green-500' : 'bg-gray-400'}`}></p>
                <p className='font-medium'>{item.available !== false ? 'Available' : 'Not Available'}</p>
              </div>
              <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
              <p className='text-gray-600 text-sm'>{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => { navigate('/doctors'); window.scrollTo(0, 0); }}
        className='bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10 hover:bg-blue-100 transition-colors'
      >
        more
      </button>
    </div>
  );
};

export default TopDoctors;
