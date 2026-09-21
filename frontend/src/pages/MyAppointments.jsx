import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppContext } from '../context/AppContext';

const MyAppointments = () => {
  const navigate = useNavigate();
  const { backendUrl, token, currencySymbol } = useContext(AppContext);

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionId, setActionId] = useState('');

  const loadAppointments = async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const { data } = await axios.get(`${backendUrl}/api/appointment/list`, {
        headers: { token }
      });
      if (data.success) {
        setAppointments(data.appointments || []);
      } else {
        setError(data.message || 'Failed to load appointments');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    loadAppointments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const cancelAppointment = async (appointmentId) => {
    setActionId(appointmentId);
    setError('');
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/appointment/cancel`,
        { appointmentId },
        { headers: { token } }
      );
      if (data.success) {
        await loadAppointments();
      } else {
        setError(data.message || 'Cancel failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Cancel failed');
    } finally {
      setActionId('');
    }
  };

  const formatSlotDate = (slotDate) => {
    if (!slotDate) return '';
    const [d, m, y] = slotDate.split('_');
    return `${d}/${m}/${y}`;
  };

  if (!token) return null;

  return (
    <div>
      <p className='pb-3 mt-12 font-medium text-zinc-700 border-b'>My appointments</p>

      {loading && <p className='text-gray-500 py-10'>Loading appointments...</p>}
      {error && <p className='text-red-500 py-4'>{error}</p>}

      {!loading && appointments.length === 0 && (
        <p className='text-gray-500 py-10'>
          No appointments yet.{' '}
          <span className='text-primary underline cursor-pointer' onClick={() => navigate('/doctors')}>
            Book on CarePoint
          </span>
        </p>
      )}

      <div>
        {appointments.map((item) => (
          <div
            key={item._id}
            className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-4 border-b'
          >
            <div>
              <img
                className='w-36 bg-indigo-50'
                src={item.doctorData?.image}
                alt={item.doctorData?.name}
              />
            </div>

            <div className='flex-1 text-sm text-zinc-600'>
              <p className='text-neutral-800 font-semibold'>{item.doctorData?.name}</p>
              <p>{item.doctorData?.speciality}</p>
              <p className='text-zinc-700 font-medium mt-1'>Address:</p>
              <p className='text-xs'>{item.doctorData?.address?.line1}</p>
              <p className='text-xs'>{item.doctorData?.address?.line2}</p>
              <p className='text-xs mt-1'>
                <span className='text-sm text-neutral-700 font-medium'>Date & Time:</span>{' '}
                {formatSlotDate(item.slotDate)} | {item.slotTime}
              </p>
              <p className='text-xs mt-1'>
                Fee: {currencySymbol}{item.amount}
                {item.payment ? ' · Paid' : ' · Payment pending'}
              </p>
              {item.cancelled && <p className='text-red-500 text-sm font-medium mt-1'>Cancelled</p>}
              {item.isCompleted && <p className='text-green-600 text-sm font-medium mt-1'>Completed</p>}
            </div>

            <div className='flex flex-col gap-2 justify-end'>
              {!item.cancelled && !item.isCompleted && !item.payment && (
                <button className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300'>
                  Pay Online
                </button>
              )}
              {!item.cancelled && !item.isCompleted && (
                <button
                  onClick={() => cancelAppointment(item._id)}
                  disabled={actionId === item._id}
                  className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300 disabled:opacity-60'
                >
                  {actionId === item._id ? 'Cancelling...' : 'Cancel appointment'}
                </button>
              )}
              {item.cancelled && (
                <button className='sm:min-w-48 py-2 border border-red-500 rounded text-red-500'>
                  Cancelled
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyAppointments;
