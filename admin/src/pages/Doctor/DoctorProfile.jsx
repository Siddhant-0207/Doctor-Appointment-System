import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';

const DoctorProfile = () => {
  const { dToken, profileData, setProfileData, getDoctorProfile, backendUrl } =
    useContext(DoctorContext);
  const { currencySymbol } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (dToken) {
      getDoctorProfile();
    }
  }, [dToken, getDoctorProfile]);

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
        getDoctorProfile();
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
    return <div className='m-5 text-gray-500'>Loading doctor profile...</div>;
  }

  return (
    <div className='m-5'>
      <div className='flex flex-col gap-4 m-5 max-w-2xl'>
        {message && (
          <div className='p-3 bg-green-50 text-green-700 rounded text-sm border border-green-200'>
            {message}
          </div>
        )}
        {error && (
          <div className='p-3 bg-red-50 text-red-600 rounded text-sm border border-red-200'>
            {error}
          </div>
        )}

        <div>
          <img
            className='bg-primary/80 w-full sm:max-w-64 rounded-xl object-cover'
            src={profileData.image || '/doctors/doc1.png'}
            alt=''
          />
        </div>

        <div className='flex-1 border border-stone-200 rounded-xl p-8 py-7 bg-white shadow-sm'>
          <p className='flex items-center gap-2 text-3xl font-medium text-gray-700'>
            {profileData.name}
          </p>
          <div className='flex items-center gap-2 mt-1 text-gray-600 text-sm'>
            <p>
              {profileData.degree} - {profileData.speciality}
            </p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>
              {profileData.experience}
            </button>
          </div>

          <div>
            <p className='flex items-center gap-1 text-sm font-medium text-neutral-800 mt-3'>
              About:
            </p>
            {isEdit ? (
              <textarea
                onChange={(e) =>
                  setProfileData((prev) => ({ ...prev, about: e.target.value }))
                }
                value={profileData.about}
                rows={4}
                className='w-full border rounded p-2 text-sm mt-1'
              />
            ) : (
              <p className='text-sm text-gray-600 max-w-[700px] mt-1'>{profileData.about}</p>
            )}
          </div>

          <p className='text-gray-600 font-medium mt-4 text-sm'>
            Appointment fee:{' '}
            <span className='text-gray-800 font-semibold'>
              {currencySymbol}{' '}
              {isEdit ? (
                <input
                  type='number'
                  onChange={(e) =>
                    setProfileData((prev) => ({ ...prev, fees: e.target.value }))
                  }
                  value={profileData.fees}
                  className='border rounded px-2 py-0.5 w-24 ml-1'
                />
              ) : (
                profileData.fees
              )}
            </span>
          </p>

          <div className='flex gap-2 py-2 text-sm'>
            <p className='font-medium text-gray-700'>Address:</p>
            <div className='text-xs text-gray-600'>
              {isEdit ? (
                <div className='flex flex-col gap-1'>
                  <input
                    type='text'
                    onChange={(e) =>
                      setProfileData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value }
                      }))
                    }
                    value={profileData.address?.line1 || ''}
                    className='border rounded px-2 py-0.5'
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
                    className='border rounded px-2 py-0.5'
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

          <div className='flex gap-1.5 pt-2 items-center text-sm'>
            <input
              onChange={() =>
                isEdit &&
                setProfileData((prev) => ({ ...prev, available: !prev.available }))
              }
              checked={profileData.available}
              type='checkbox'
              id='available-check'
              disabled={!isEdit}
              className='cursor-pointer accent-primary'
            />
            <label htmlFor='available-check' className='cursor-pointer text-gray-700'>
              Available for consultations
            </label>
          </div>

          <div className='mt-6'>
            {isEdit ? (
              <button
                onClick={updateProfile}
                disabled={saving}
                className='px-6 py-2 border border-primary text-sm rounded-full hover:bg-primary hover:text-white transition-all disabled:opacity-60'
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
                className='px-6 py-2 border border-primary text-sm rounded-full hover:bg-primary hover:text-white transition-all'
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
