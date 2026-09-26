import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { CheckCircle, XCircle, FileText, Plus, Trash2 } from 'lucide-react';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';

const DoctorAppointments = () => {
  const {
    dToken,
    appointments,
    getAppointments,
    completeAppointment,
    cancelAppointment,
    backendUrl,
    loading
  } = useContext(DoctorContext);

  const { currencySymbol, slotDateFormat } = useContext(AppContext);

  const [activePrescriptionAppt, setActivePrescriptionAppt] = useState(null);
  const [diagnosis, setDiagnosis] = useState('');
  const [advice, setAdvice] = useState('');
  const [medicines, setMedicines] = useState([
    { name: '', dosage: '', frequency: '1-0-1', duration: '5 days', instructions: 'After meals' }
  ]);
  const [savingPrescription, setSavingPrescription] = useState(false);
  const [prescriptionMessage, setPrescriptionMessage] = useState('');

  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken, getAppointments]);

  const handleAddMedicine = () => {
    setMedicines([
      ...medicines,
      { name: '', dosage: '', frequency: '1-0-1', duration: '5 days', instructions: 'After meals' }
    ]);
  };

  const handleRemoveMedicine = (index) => {
    if (medicines.length === 1) return;
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const handleMedicineChange = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  const handleSavePrescription = async (e) => {
    e.preventDefault();
    if (!activePrescriptionAppt) return;
    setSavingPrescription(true);
    setPrescriptionMessage('');

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/prescription/create`,
        {
          appointmentId: activePrescriptionAppt._id,
          diagnosis,
          medicines,
          advice
        },
        { headers: { token: dToken } }
      );

      if (data.success) {
        setPrescriptionMessage('Prescription uploaded successfully!');
        getAppointments();
        setTimeout(() => {
          setActivePrescriptionAppt(null);
          setPrescriptionMessage('');
        }, 1200);
      }
    } catch (err) {
      console.error(err);
      setPrescriptionMessage(err.response?.data?.message || 'Failed to save prescription');
    } finally {
      setSavingPrescription(false);
    }
  };

  const openPrescriptionModal = (appointment) => {
    setActivePrescriptionAppt(appointment);
    setDiagnosis('');
    setAdvice('');
    setMedicines([
      { name: '', dosage: '', frequency: '1-0-1', duration: '5 days', instructions: 'After meals' }
    ]);
  };

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium text-gray-800'>Doctor Appointments</p>

      <div className='bg-white border rounded-xl text-sm max-h-[80vh] overflow-y-scroll shadow-sm'>
        <div className='max-sm:hidden grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_2fr] gap-1 py-3.5 px-6 border-b bg-gray-50 text-gray-600 font-medium text-xs'>
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fee</p>
          <p>Action</p>
        </div>

        {loading && appointments.length === 0 && (
          <p className='p-6 text-center text-gray-400'>Loading appointments...</p>
        )}

        {!loading && appointments.length === 0 && (
          <p className='p-6 text-center text-gray-400'>No appointments scheduled yet.</p>
        )}

        {appointments.map((item, index) => (
          <div
            key={item._id}
            className='flex flex-wrap justify-between max-sm:gap-5 max-sm:text-base sm:grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_2fr] gap-1 items-center text-gray-600 py-3.5 px-6 border-b hover:bg-gray-50 transition-colors text-xs'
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
            <div>
              <p
                className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                  item.payment ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                }`}
              >
                {item.payment ? 'Online Paid' : 'Cash on Visit'}
              </p>
            </div>
            <p className='max-sm:hidden'>{item.userData?.gender || 'N/A'}</p>
            <p>
              {slotDateFormat(item.slotDate)}, {item.slotTime}
            </p>
            <p className='font-semibold text-gray-800'>
              {currencySymbol}{item.amount}
            </p>

            <div className='flex items-center gap-2'>
              {item.cancelled ? (
                <p className='text-red-500 font-medium'>Cancelled</p>
              ) : item.isCompleted ? (
                <div className='flex items-center gap-2'>
                  <span className='text-green-600 font-medium'>Completed</span>
                  <button
                    onClick={() => openPrescriptionModal(item)}
                    className='text-primary border border-primary px-2.5 py-1 rounded hover:bg-primary hover:text-white transition-colors flex items-center gap-1 text-[11px]'
                  >
                    <FileText className='w-3 h-3' />
                    {item.hasPrescription ? 'Update Rx' : 'Write Rx'}
                  </button>
                </div>
              ) : (
                <div className='flex items-center gap-2'>
                  <button
                    onClick={() => completeAppointment(item._id)}
                    title='Mark Complete'
                    className='p-1 text-emerald-500 hover:text-emerald-700 transition-colors'
                  >
                    <CheckCircle className='w-5 h-5' />
                  </button>
                  <button
                    onClick={() => cancelAppointment(item._id)}
                    title='Cancel Booking'
                    className='p-1 text-red-400 hover:text-red-600 transition-colors'
                  >
                    <XCircle className='w-5 h-5' />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {activePrescriptionAppt && (
        <div className='fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50'>
          <div className='bg-white rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-scroll shadow-2xl'>
            <div className='flex justify-between items-center border-b pb-3 mb-4'>
              <div>
                <h3 className='text-lg font-bold text-gray-900'>Issue Digital Prescription</h3>
                <p className='text-xs text-gray-500'>
                  Patient: {activePrescriptionAppt.userData?.name} • {slotDateFormat(activePrescriptionAppt.slotDate)}
                </p>
              </div>
              <button
                onClick={() => setActivePrescriptionAppt(null)}
                className='text-gray-400 hover:text-gray-600 text-lg'
              >
                ✕
              </button>
            </div>

            {prescriptionMessage && (
              <div className='mb-4 p-3 bg-indigo-50 text-primary rounded text-sm'>
                {prescriptionMessage}
              </div>
            )}

            <form onSubmit={handleSavePrescription} className='flex flex-col gap-4 text-sm text-gray-700'>
              <div>
                <label className='block font-medium mb-1'>Diagnosis / Findings</label>
                <input
                  type='text'
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder='e.g. Acute Viral Bronchitis / Skin Rash'
                  required
                  className='w-full border rounded-lg p-2.5'
                />
              </div>

              <div>
                <div className='flex justify-between items-center mb-2'>
                  <label className='font-medium'>Prescribed Medicines (Rx)</label>
                  <button
                    type='button'
                    onClick={handleAddMedicine}
                    className='text-primary text-xs flex items-center gap-1 hover:underline'
                  >
                    <Plus className='w-3.5 h-3.5' /> Add Medicine
                  </button>
                </div>

                <div className='flex flex-col gap-2'>
                  {medicines.map((med, idx) => (
                    <div key={idx} className='p-3 bg-gray-50 rounded-lg border flex flex-col gap-2'>
                      <div className='flex items-center gap-2'>
                        <input
                          type='text'
                          placeholder='Medicine name'
                          value={med.name}
                          onChange={(e) => handleMedicineChange(idx, 'name', e.target.value)}
                          required
                          className='flex-1 border bg-white rounded p-1.5 text-xs'
                        />
                        <input
                          type='text'
                          placeholder='Dosage (e.g. 500mg)'
                          value={med.dosage}
                          onChange={(e) => handleMedicineChange(idx, 'dosage', e.target.value)}
                          required
                          className='w-28 border bg-white rounded p-1.5 text-xs'
                        />
                        {medicines.length > 1 && (
                          <button
                            type='button'
                            onClick={() => handleRemoveMedicine(idx)}
                            className='text-red-400 hover:text-red-600 p-1'
                          >
                            <Trash2 className='w-4 h-4' />
                          </button>
                        )}
                      </div>
                      <div className='flex items-center gap-2'>
                        <input
                          type='text'
                          placeholder='Frequency (e.g. 1-0-1)'
                          value={med.frequency}
                          onChange={(e) => handleMedicineChange(idx, 'frequency', e.target.value)}
                          className='w-28 border bg-white rounded p-1.5 text-xs'
                        />
                        <input
                          type='text'
                          placeholder='Duration (e.g. 5 days)'
                          value={med.duration}
                          onChange={(e) => handleMedicineChange(idx, 'duration', e.target.value)}
                          className='w-28 border bg-white rounded p-1.5 text-xs'
                        />
                        <input
                          type='text'
                          placeholder='Instructions (e.g. After meals)'
                          value={med.instructions}
                          onChange={(e) => handleMedicineChange(idx, 'instructions', e.target.value)}
                          className='flex-1 border bg-white rounded p-1.5 text-xs'
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className='block font-medium mb-1'>Clinical Advice / Dietary Notes</label>
                <textarea
                  rows={3}
                  value={advice}
                  onChange={(e) => setAdvice(e.target.value)}
                  placeholder='e.g. Drink plenty of warm fluids, rest for 3 days, follow-up if fever persists.'
                  className='w-full border rounded-lg p-2.5'
                />
              </div>

              <div className='flex justify-end gap-3 mt-2'>
                <button
                  type='button'
                  onClick={() => setActivePrescriptionAppt(null)}
                  className='px-5 py-2 border rounded-full hover:bg-gray-100 transition-colors'
                >
                  Cancel
                </button>
                <button
                  type='submit'
                  disabled={savingPrescription}
                  className='px-6 py-2 bg-primary text-white rounded-full hover:opacity-90 transition-all disabled:opacity-60'
                >
                  {savingPrescription ? 'Saving...' : 'Issue Prescription'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorAppointments;
