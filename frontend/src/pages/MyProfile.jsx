import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppContext } from '../context/AppContext';

const MyProfile = () => {
  const navigate = useNavigate();
  const { backendUrl, token, userData, setUserData, loadUserProfile } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    gender: 'Not Selected',
    dob: 'Not Selected',
    address: { line1: '', line2: '' }
  });

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    loadUserProfile();
  }, [token, navigate, loadUserProfile]);

  useEffect(() => {
    if (userData) {
      setForm({
        name: userData.name || '',
        phone: userData.phone || '',
        gender: userData.gender || 'Not Selected',
        dob: userData.dob || 'Not Selected',
        address: {
          line1: userData.address?.line1 || '',
          line2: userData.address?.line2 || ''
        }
      });
    }
  }, [userData]);

  const saveProfile = async () => {
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/update-profile`,
        form,
        { headers: { token } }
      );
      if (data.success) {
        setUserData(data.user);
        setSuccess('Profile updated');
        setIsEdit(false);
      } else {
        setError(data.message || 'Update failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (!token) return null;
  if (!userData) {
    return <p className='text-gray-500 py-20 text-center'>Loading profile...</p>;
  }

  return (
    <div className='max-w-lg flex flex-col gap-2 text-sm'>
      <p className='font-medium text-3xl text-neutral-800 mt-4'>
        {isEdit ? (
          <input
            className='bg-gray-50 text-3xl font-medium max-w-60'
            type='text'
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        ) : (
          userData.name
        )}
      </p>

      <hr className='bg-zinc-400 h-[1px] border-none' />

      <div>
        <p className='text-neutral-500 underline mt-3'>CONTACT INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p className='font-medium'>Email id:</p>
          <p className='text-blue-500'>{userData.email}</p>

          <p className='font-medium'>Phone:</p>
          {isEdit ? (
            <input
              className='bg-gray-100 max-w-52'
              type='text'
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          ) : (
            <p className='text-blue-400'>{userData.phone}</p>
          )}

          <p className='font-medium'>Address:</p>
          {isEdit ? (
            <p>
              <input
                className='bg-gray-50'
                type='text'
                value={form.address.line1}
                onChange={(e) =>
                  setForm({ ...form, address: { ...form.address, line1: e.target.value } })
                }
              />
              <br />
              <input
                className='bg-gray-50'
                type='text'
                value={form.address.line2}
                onChange={(e) =>
                  setForm({ ...form, address: { ...form.address, line2: e.target.value } })
                }
              />
            </p>
          ) : (
            <p className='text-gray-500'>
              {userData.address?.line1}
              <br />
              {userData.address?.line2}
            </p>
          )}
        </div>
      </div>

      <div>
        <p className='text-neutral-500 underline mt-3'>BASIC INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p className='font-medium'>Gender:</p>
          {isEdit ? (
            <select
              className='max-w-20 bg-gray-100'
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
            >
              <option value='Not Selected'>Not Selected</option>
              <option value='Male'>Male</option>
              <option value='Female'>Female</option>
            </select>
          ) : (
            <p className='text-gray-400'>{userData.gender}</p>
          )}

          <p className='font-medium'>Birthday:</p>
          {isEdit ? (
            <input
              className='max-w-28 bg-gray-100'
              type='date'
              value={form.dob === 'Not Selected' ? '' : form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value || 'Not Selected' })}
            />
          ) : (
            <p className='text-gray-400'>{userData.dob}</p>
          )}
        </div>
      </div>

      {error && <p className='text-red-500 mt-4'>{error}</p>}
      {success && <p className='text-green-600 mt-4'>{success}</p>}

      <div className='mt-10'>
        {isEdit ? (
          <button
            onClick={saveProfile}
            disabled={saving}
            className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all disabled:opacity-60'
          >
            {saving ? 'Saving...' : 'Save information'}
          </button>
        ) : (
          <button
            onClick={() => { setIsEdit(true); setSuccess(''); setError(''); }}
            className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all'
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
