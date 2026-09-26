import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Download, Star, CheckCircle } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const MyAppointments = () => {
  const navigate = useNavigate();
  const { backendUrl, token, currencySymbol, slotDateFormat } = useContext(AppContext);

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionId, setActionId] = useState('');

  const [reviewModalAppt, setReviewModalAppt] = useState(null);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState('');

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

  const handlePayOnline = async (appointmentId) => {
    setActionId(appointmentId);
    setError('');

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/payment/razorpay`,
        { appointmentId },
        { headers: { token } }
      );

      if (data.isSimulated) {
        await loadAppointments();
        setActionId('');
        return;
      }

      if (data.success && data.order) {
        const loadScript = () => {
          return new Promise((resolve) => {
            if (window.Razorpay) {
              resolve(true);
              return;
            }
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
          });
        };

        const res = await loadScript();
        if (!res) {
          setError('Razorpay SDK failed to load. Are you online?');
          setActionId('');
          return;
        }

        const options = {
          key: data.keyId,
          amount: data.order.amount,
          currency: data.order.currency,
          name: 'CarePoint Clinic',
          description: 'Appointment Consultation Fee',
          order_id: data.order.id,
          handler: async (response) => {
            try {
              const verifyRes = await axios.post(
                `${backendUrl}/api/payment/verify-razorpay`,
                {
                  appointmentId,
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature
                },
                { headers: { token } }
              );
              if (verifyRes.data.success) {
                loadAppointments();
              }
            } catch (vErr) {
              console.error(vErr);
              setError('Payment verification failed');
            }
          }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Payment initiation failed');
    } finally {
      setActionId('');
    }
  };

  const handleDownloadPrescription = (appointmentId) => {
    window.open(`${backendUrl}/api/prescription/${appointmentId}/download`, '_blank');
  };

  const handleOpenReview = (appt) => {
    setReviewModalAppt(appt);
    setRating(5);
    setReviewText('');
    setReviewSuccess('');
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!reviewModalAppt) return;
    setReviewSubmitting(true);

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/review/add`,
        {
          appointmentId: reviewModalAppt._id,
          rating,
          review: reviewText
        },
        { headers: { token } }
      );

      if (data.success) {
        setReviewSuccess('Thank you for rating your consultation!');
        loadAppointments();
        setTimeout(() => {
          setReviewModalAppt(null);
          setReviewSuccess('');
        }, 1200);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (!token) return null;

  return (
    <div className='pb-16'>
      <p className='pb-3 mt-10 font-semibold text-xl text-neutral-800 border-b'>
        My Appointments
      </p>

      {loading && <p className='text-gray-500 py-10'>Loading your consultations...</p>}
      {error && <p className='text-red-500 py-4 text-sm'>{error}</p>}

      {!loading && appointments.length === 0 && (
        <div className='text-center py-16'>
          <p className='text-gray-500 text-base'>You have no scheduled appointments yet.</p>
          <button
            onClick={() => navigate('/doctors')}
            className='mt-4 bg-primary text-white text-sm px-8 py-2.5 rounded-full hover:opacity-90 transition-all font-light'
          >
            Find a Doctor
          </button>
        </div>
      )}

      <div className='divide-y divide-gray-200'>
        {appointments.map((item) => (
          <div
            key={item._id}
            className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-6 border-b'
          >
            <div>
              <img
                className='w-36 h-36 object-cover bg-indigo-50 rounded-xl border border-indigo-100'
                src={item.doctorData?.image || '/doctors/doc1.png'}
                alt={item.doctorData?.name}
              />
            </div>

            <div className='flex-1 text-sm text-zinc-600'>
              <p className='text-neutral-800 font-semibold text-lg'>{item.doctorData?.name}</p>
              <p className='text-primary text-xs font-medium'>{item.doctorData?.speciality}</p>

              <div className='mt-2 text-xs text-neutral-600 flex flex-col gap-0.5'>
                <p className='font-medium text-neutral-800'>Clinic Location:</p>
                <p>{item.doctorData?.address?.line1}</p>
                {item.doctorData?.address?.line2 && <p>{item.doctorData?.address?.line2}</p>}
              </div>

              <p className='text-xs mt-2'>
                <span className='font-medium text-neutral-800'>Date & Time: </span>
                {slotDateFormat(item.slotDate)} | {item.slotTime}
              </p>

              <div className='flex items-center gap-2 mt-2'>
                <span className='text-xs font-medium text-neutral-800'>
                  Fee: {currencySymbol}{item.amount}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                    item.payment ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {item.payment ? 'Paid' : 'Payment Pending'}
                </span>
              </div>

              {item.cancelled && (
                <p className='text-red-500 text-xs font-semibold mt-2'>Status: Cancelled</p>
              )}
              {item.isCompleted && (
                <p className='text-emerald-600 text-xs font-semibold mt-2 flex items-center gap-1'>
                  <CheckCircle className='w-3.5 h-3.5' /> Consultation Completed
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2 justify-end min-w-44'>
              {!item.cancelled && !item.isCompleted && !item.payment && (
                <button
                  onClick={() => handlePayOnline(item._id)}
                  disabled={actionId === item._id}
                  className='text-xs font-medium text-white bg-primary text-center py-2.5 px-4 rounded-lg hover:opacity-90 transition-all shadow-xs disabled:opacity-50'
                >
                  {actionId === item._id ? 'Processing...' : 'Pay Online (Razorpay)'}
                </button>
              )}

              {item.hasPrescription && (
                <button
                  onClick={() => handleDownloadPrescription(item._id)}
                  className='text-xs text-primary border border-primary text-center py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-1.5'
                >
                  <Download className='w-3.5 h-3.5' /> Download Rx (PDF)
                </button>
              )}

              {item.isCompleted && !item.isReviewed && (
                <button
                  onClick={() => handleOpenReview(item)}
                  className='text-xs text-amber-600 border border-amber-400 text-center py-2 px-4 rounded-lg hover:bg-amber-500 hover:text-white transition-all flex items-center justify-center gap-1.5'
                >
                  <Star className='w-3.5 h-3.5' /> Rate Doctor
                </button>
              )}

              {!item.cancelled && !item.isCompleted && (
                <button
                  onClick={() => cancelAppointment(item._id)}
                  disabled={actionId === item._id}
                  className='text-xs text-stone-500 text-center py-2 px-4 border rounded-lg hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-200 disabled:opacity-60'
                >
                  {actionId === item._id ? 'Cancelling...' : 'Cancel appointment'}
                </button>
              )}

              {item.cancelled && (
                <button className='py-2 px-4 border border-red-300 rounded-lg text-red-500 text-xs text-center cursor-default bg-red-50/40'>
                  Cancelled
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {reviewModalAppt && (
        <div className='fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50'>
          <div className='bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative'>
            <div className='flex justify-between items-center border-b pb-3 mb-4'>
              <h3 className='font-bold text-gray-800 text-base'>Rate Your Experience</h3>
              <button
                onClick={() => setReviewModalAppt(null)}
                className='text-gray-400 hover:text-gray-600'
              >
                ✕
              </button>
            </div>

            {reviewSuccess ? (
              <div className='p-4 text-center text-emerald-700 bg-emerald-50 rounded-xl text-sm font-medium'>
                {reviewSuccess}
              </div>
            ) : (
              <form onSubmit={submitReview} className='flex flex-col gap-4 text-sm'>
                <p className='text-xs text-gray-500'>
                  Consultation with <span className='font-semibold text-gray-700'>{reviewModalAppt.doctorData?.name}</span>
                </p>

                <div>
                  <label className='block font-medium text-gray-700 mb-1 text-xs'>Rating</label>
                  <div className='flex items-center gap-2'>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type='button'
                        key={star}
                        onClick={() => setRating(star)}
                        className='p-1 text-amber-400 hover:scale-110 transition-transform'
                      >
                        <Star
                          className='w-7 h-7'
                          fill={star <= rating ? '#f59e0b' : 'none'}
                          stroke='#f59e0b'
                        />
                      </button>
                    ))}
                    <span className='text-xs font-semibold text-gray-600 ml-2'>{rating} / 5</span>
                  </div>
                </div>

                <div>
                  <label className='block font-medium text-gray-700 mb-1 text-xs'>
                    Review & Clinical Feedback
                  </label>
                  <textarea
                    rows={4}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder='Describe the doctor care, bedside manner, and diagnosis clarity...'
                    required
                    className='w-full border rounded-xl p-3 text-xs focus:outline-primary resize-none'
                  />
                </div>

                <div className='flex justify-end gap-2 mt-2'>
                  <button
                    type='button'
                    onClick={() => setReviewModalAppt(null)}
                    className='px-4 py-2 border rounded-full text-xs hover:bg-gray-50'
                  >
                    Cancel
                  </button>
                  <button
                    type='submit'
                    disabled={reviewSubmitting}
                    className='px-6 py-2 bg-primary text-white rounded-full text-xs font-medium hover:opacity-90 disabled:opacity-50'
                  >
                    {reviewSubmitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
