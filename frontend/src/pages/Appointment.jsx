import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { Info } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const Appointment = () => {
  const { docId } = useParams();
  const navigate = useNavigate();
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } = useContext(AppContext);

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState('');
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const fetchDocInfo = async () => {
    setLoading(true);
    setError('');

    try {
      const { data } = await axios.get(`${backendUrl}/api/doctor/${docId}`);
      if (data.success) {
        setDocInfo(data.doctor);
      } else {
        const fromContext = doctors.find((doc) => doc._id === docId);
        if (fromContext) setDocInfo(fromContext);
        else setError(data.message || 'Doctor not found');
      }
    } catch (err) {
      const fromContext = doctors.find((doc) => doc._id === docId);
      if (fromContext) setDocInfo(fromContext);
      else setError(err.response?.data?.message || 'Doctor not found');
    } finally {
      setLoading(false);
    }
  };

  const formatSlotTime = (date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const period = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    if (hours === 0) hours = 12;
    const mm = minutes < 10 ? `0${minutes}` : String(minutes);
    return `${hours}:${mm} ${period}`;
  };

  const getAvailableSlots = () => {
    if (!docInfo) return;

    const slotsBooked = docInfo.slots_booked || {};
    const allSlots = [];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      const endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10);
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      const day = currentDate.getDate();
      const month = currentDate.getMonth() + 1;
      const year = currentDate.getFullYear();
      const slotDateKey = `${day}_${month}_${year}`;
      const bookedTimes = slotsBooked[slotDateKey] || [];

      const timeSlots = [];
      const cursor = new Date(currentDate);

      while (cursor < endTime) {
        const formattedTime = formatSlotTime(cursor);

        if (!bookedTimes.includes(formattedTime)) {
          timeSlots.push({
            datetime: new Date(cursor),
            time: formattedTime,
            slotDate: slotDateKey
          });
        }

        cursor.setMinutes(cursor.getMinutes() + 30);
      }

      allSlots.push(timeSlots);
    }

    setDocSlots(allSlots);
  };

  useEffect(() => {
    fetchDocInfo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docId, doctors]);

  useEffect(() => {
    if (docInfo) {
      setSlotTime('');
      setSlotIndex(0);
      getAvailableSlots();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docInfo]);

  const bookAppointment = async () => {
    setError('');
    setSuccess('');

    if (!token) {
      navigate('/login');
      return;
    }

    const selected = docSlots[slotIndex]?.find((s) => s.time === slotTime);
    if (!selected) {
      setError('Please select a time slot');
      return;
    }

    setBooking(true);
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/appointment/book`,
        {
          docId,
          slotDate: selected.slotDate,
          slotTime: selected.time
        },
        { headers: { token } }
      );

      if (data.success) {
        setSuccess('Appointment booked on CarePoint!');
        await getDoctorsData();
        setTimeout(() => navigate('/my-appointments'), 800);
      } else {
        setError(data.message || 'Booking failed');
        fetchDocInfo();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
      fetchDocInfo();
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return <p className='text-center text-gray-500 py-20'>Loading doctor...</p>;
  }

  if (!docInfo) {
    return <p className='text-center text-red-500 py-20'>{error || 'Doctor not found'}</p>;
  }

  return (
    <div>
      <div className='flex flex-col sm:flex-row gap-4'>
        <div>
          <img className='bg-primary w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt={docInfo.name} />
        </div>

        <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0 relative'>
          <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
            {docInfo.name}
          </p>
          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
            <p>{docInfo.degree} - {docInfo.speciality}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
          </div>

          <div className='mt-3'>
            <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>
              About <Info className='w-4 h-4' />
            </p>
            <p className='text-sm text-gray-500 max-w-[700px] mt-1'>
              {docInfo.about}
            </p>
          </div>

          <p className='text-gray-500 font-medium mt-4'>
            Appointment fee:{' '}
            <span className='text-gray-900'>{currencySymbol}{docInfo.fees}</span>
          </p>
        </div>
      </div>

      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking slots</p>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
          {docSlots.length > 0 && docSlots.map((item, index) => (
            item.length > 0 && (
              <div
                key={index}
                onClick={() => { setSlotIndex(index); setSlotTime(''); }}
                className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-primary text-white' : 'border border-gray-200'}`}
              >
                <p>{daysOfWeek[item[0].datetime.getDay()]}</p>
                <p>{item[0].datetime.getDate()}</p>
              </div>
            )
          ))}
        </div>

        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
          {docSlots.length > 0 && docSlots[slotIndex]?.map((item, index) => (
            <p
              key={index}
              onClick={() => setSlotTime(item.time)}
              className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-primary text-white' : 'text-gray-400 border border-gray-300'}`}
            >
              {item.time}
            </p>
          ))}
        </div>

        {error && <p className='text-red-500 text-sm mt-3'>{error}</p>}
        {success && <p className='text-green-600 text-sm mt-3'>{success}</p>}

        <button
          onClick={bookAppointment}
          disabled={booking}
          className='bg-primary text-white text-sm font-light px-14 py-3 rounded-full mt-6 hover:scale-105 transition-all disabled:opacity-60'
        >
          {booking ? 'Booking...' : 'Book an appointment'}
        </button>
      </div>
    </div>
  );
};

export default Appointment;
