import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';

const DoctorProfile = () => {
  const { dToken, profileData, setProfileData, getProfileData, backendUrl } =
    useContext(DoctorContext);
  const { currencySymbol } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken, getProfileData]);

  const updateProfile = async () => {
    try {
      setSaving(true);
      setMessage('');
      setError('');

      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available: profileData.available,
        about: profileData.about
      };

      const { data } = await axios.post(`${backendUrl}/api/doctor/update-profile`, updateData, {
        headers: { token: dToken }
      });

      if (data.success) {
        setMessage('Profile updated successfully');
        setIsEdit(false);
        getProfileData();
      } else {
        setError(data.message || 'Update failed');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (!profileData) {
    return <div className='m-6 text-gray-500 text-sm'>Loading doctor profile...</div>;
  }

  return (
    <div className='m-4 sm:m-6 max-w-4xl'>
      {message && (
        <div className='mb-4 p-3 bg-green-50 text-green-700 rounded-lg text-sm border border-green-200'>
          {message}
        </div>
      )}
      {error && (
        <div className='mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm border border-red-200'>
          {error}
        </div>
      )}

      <div className='flex flex-col gap-6'>
        {/* Doctor Image Container matching Photo 4 */}
        <div className='w-64 h-64 sm:w-72 sm:h-72 bg-primary rounded-2xl overflow-hidden flex items-end justify-center shadow-md'>
          <img
            className='w-full h-full object-cover object-top'
            src={profileData.image || '/doctors/doc1.png'}
            alt=''
          />
        </div>

        {/* Doctor Information Card matching Photo 4 */}
        <div className='border border-gray-100 rounded-2xl p-6 sm:p-8 bg-white shadow-sm'>
          {/* Doctor Name */}
          <p className='text-2xl sm:text-3xl font-semibold text-gray-800 tracking-tight'>
            {profileData.name}
          </p>

          {/* Speciality & Experience */}
          <div className='flex items-center gap-2 mt-1 text-gray-600 text-sm'>
            <p>
              {profileData.degree} - {profileData.speciality}
            </p>
            <span className='py-0.5 px-2.5 border text-xs rounded-full border-gray-300 text-gray-600 font-medium'>
              {profileData.experience}
            </span>
          </div>

          {/* About Section */}
          <div className='mt-4'>
            <p className='text-sm font-semibold text-gray-800'>About :</p>
            {isEdit ? (
              <textarea
                onChange={(e) =>
                  setProfileData((prev) => ({ ...prev, about: e.target.value }))
                }
                value={profileData.about}
                rows={4}
                className='w-full border rounded-lg p-2.5 text-sm mt-1.5 focus:outline-none focus:border-primary'
              />
            ) : (
              <p className='text-sm text-gray-600 max-w-2xl mt-1.5 leading-relaxed'>
                {profileData.about}
              </p>
            )}
          </div>

          {/* Appointment Fee */}
          <p className='text-gray-600 font-medium mt-4 text-sm'>
            Appointment fee:{' '}
            <span className='text-gray-900 font-semibold'>
              {currencySymbol}{' '}
              {isEdit ? (
                <input
                  type='number'
                  onChange={(e) =>
                    setProfileData((prev) => ({ ...prev, fees: e.target.value }))
                  }
                  value={profileData.fees}
                  className='border rounded px-2 py-0.5 w-24 ml-1 text-sm'
                />
              ) : (
                profileData.fees
              )}
            </span>
          </p>

          {/* Address */}
          <div className='flex gap-2 py-2 text-sm mt-1'>
            <p className='font-semibold text-gray-700'>Address:</p>
            <div className='text-xs text-gray-600 leading-relaxed'>
              {isEdit ? (
                <div className='flex flex-col gap-1.5'>
                  <input
                    type='text'
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value }
                      }))
                    }
                    value={profileData.address?.line1 || ''}
                    className='border rounded px-2.5 py-1 text-xs'
                    placeholder='Address line 1'
                  />
                  <input
                    type='text'
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line2: e.target.value }
                      }))
                    }
                    value={profileData.address?.line2 || ''}
                    className='border rounded px-2.5 py-1 text-xs'
                    placeholder='Address line 2'
                  />
                </div>
              ) : (
                <p>
                  {profileData.address?.line1}
                  <br />
                  {profileData.address?.line2}
                </p>
              )}
            </div>
          </div>

          {/* Availability Checkbox */}
          <div className='flex gap-2 pt-3 items-center text-sm'>
            <input
              onChange={() =>
                isEdit &&
                setProfileData((prev) => ({ ...prev, available: !prev.available }))
              }
              checked={profileData.available !== false}
              type='checkbox'
              id='available-check'
              disabled={!isEdit}
              className='cursor-pointer accent-primary w-4 h-4'
            />
            <label htmlFor='available-check' className='cursor-pointer text-gray-700 text-xs font-medium'>
              Available for consultations
            </label>
          </div>

          {/* Action Button */}
          <div className='mt-6'>
            {isEdit ? (
              <button
                onClick={updateProfile}
                disabled={saving}
                className='px-8 py-2 bg-primary text-white text-sm rounded-full hover:bg-[#4d5ee8] transition-all disabled:opacity-60 font-medium'
              >
                {saving ? 'Saving...' : 'Save Profile'}
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsEdit(true);
                  setMessage('');
                  setError('');
                }}
                className='px-8 py-2 border border-primary text-sm rounded-full text-primary hover:bg-primary hover:text-white transition-all font-medium'
              >
                Edit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
