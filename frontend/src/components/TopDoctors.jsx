import React from 'react';
import { useNavigate } from 'react-router-dom';
import { doctors } from '../assets/assets';

const TopDoctors = () => {
  const navigate = useNavigate();

  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
      <h1 className='text-3xl font-medium'>Top Doctors to Book</h1>
      <p className='sm:w-1/3 text-center text-sm'>
        Simply browse through our extensive list of trusted doctors.
      </p>
      
      <div className='w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {doctors.slice(0, 8).map((item, index) => (
          <div 
            key={index} 
            onClick={() => navigate(`/appointment/${item._id}`)}
            className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 hover:shadow-xl'
          >
            <div className='bg-blue-50 flex items-center justify-center border-b border-blue-100 overflow-hidden'>
              <img className='h-56 object-cover bg-blue-50' src={item.image} alt={item.name} />
            </div>
            <div className='p-4'>
              <div className='flex items-center gap-2 text-sm text-green-500 mb-2'>
                <p className='w-2 h-2 bg-green-500 rounded-full'></p>
                <p className='font-medium'>Available</p>
              </div>
              <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
              <p className='text-gray-600 text-sm'>{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>
      
      <button 
        onClick={() => { navigate('/doctors'); window.scrollTo(0,0); }} 
        className='bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10 hover:bg-blue-100 transition-colors'
      >
        more
      </button>
    </div>
  );
};

export default TopDoctors;
