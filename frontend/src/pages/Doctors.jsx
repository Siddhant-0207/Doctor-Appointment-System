import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Doctors = () => {
  const { speciality } = useParams();
  const navigate = useNavigate();
  const { doctors, doctorsLoading, doctorsError, getDoctorsData } = useContext(AppContext);

  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    getDoctorsData();
  }, [getDoctorsData]);

  useEffect(() => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  }, [doctors, speciality]);

  return (
    <div>
      <p className='text-gray-600'>Browse through the doctors specialist on CarePoint.</p>
      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>

        <button
          className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-primary text-white' : ''}`}
          onClick={() => setShowFilter(!showFilter)}
        >
          Filters
        </button>

        <div className={`flex flex-col gap-4 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          {['General physician', 'Gynecologist', 'Dermatologist', 'Pediatricians', 'Neurologist', 'Gastroenterologist'].map((spec, index) => (
            <p
              key={index}
              onClick={() => (speciality === spec ? navigate('/doctors') : navigate(`/doctors/${spec}`))}
              className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === spec ? 'bg-indigo-50 text-black' : ''}`}
            >
              {spec}
            </p>
          ))}
        </div>

        <div className='w-full'>
          {doctorsLoading && (
            <p className='text-gray-500 py-10 text-center'>Loading doctors...</p>
          )}
          {doctorsError && !doctorsLoading && (
            <p className='text-red-500 py-10 text-center'>{doctorsError}</p>
          )}
          {!doctorsLoading && !doctorsError && filterDoc.length === 0 && (
            <p className='text-gray-500 py-10 text-center'>No doctors found for this specialty.</p>
          )}

          <div className='w-full grid gap-4 gap-y-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
            {filterDoc.map((item) => (
              <div
                key={item._id}
                onClick={() => navigate(`/appointment/${item._id}`)}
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
        </div>
      </div>
    </div>
  );
};

export default Doctors;
