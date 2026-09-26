import { useContext, useState } from 'react';
import axios from 'axios';
import { UploadCloud } from 'lucide-react';
import { AdminContext } from '../../context/AdminContext';

const AddDoctor = () => {
  const [docImg, setDocImg] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [experience, setExperience] = useState('1 Year');
  const [fees, setFees] = useState('');
  const [about, setAbout] = useState('');
  const [speciality, setSpeciality] = useState('General physician');
  const [degree, setDegree] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [location, setLocation] = useState('Central Clinic');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const { backendUrl, aToken } = useContext(AdminContext);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDocImg(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const doctorData = {
        name,
        email,
        password,
        speciality,
        degree,
        experience,
        about,
        fees: Number(fees),
        address: { line1: address1, line2: address2 },
        location,
        image: docImg || '/doctors/doc1.png'
      };

      const { data } = await axios.post(`${backendUrl}/api/admin/add-doctor`, doctorData, {
        headers: { token: aToken }
      });

      if (data.success) {
        setMessage('Doctor registered successfully!');
        setName('');
        setEmail('');
        setPassword('');
        setFees('');
        setDegree('');
        setAbout('');
        setAddress1('');
        setAddress2('');
        setDocImg('');
      } else {
        setError(data.message || 'Failed to add doctor');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error occurred while adding doctor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className='m-5 w-full'>
      <p className='mb-3 text-lg font-medium text-gray-800'>Add Doctor</p>

      <div className='bg-white px-8 py-8 border rounded-xl w-full max-w-4xl max-h-[85vh] overflow-y-scroll shadow-sm'>
        {message && (
          <div className='mb-4 p-3 bg-green-50 text-green-700 rounded text-sm border border-green-200'>
            {message}
          </div>
        )}
        {error && (
          <div className='mb-4 p-3 bg-red-50 text-red-600 rounded text-sm border border-red-200'>
            {error}
          </div>
        )}

        <div className='flex items-center gap-4 mb-8 text-gray-500'>
          <label htmlFor='doc-img' className='cursor-pointer'>
            {docImg ? (
              <img src={docImg} alt='' className='w-20 h-20 rounded-full object-cover border' />
            ) : (
              <div className='w-20 h-20 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:border-primary'>
                <UploadCloud className='w-6 h-6' />
                <span className='text-[10px] mt-1'>Upload</span>
              </div>
            )}
          </label>
          <input onChange={handleImageChange} type='file' id='doc-img' hidden accept='image/*' />
          <p className='text-sm'>
            Upload doctor <br /> picture
          </p>
        </div>

        <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600 text-sm'>
          <div className='w-full lg:flex-1 flex flex-col gap-4'>
            <div className='flex-1 flex flex-col gap-1'>
              <p>Doctor Name</p>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                className='border rounded px-3 py-2'
                type='text'
                placeholder='Dr. Name'
                required
              />
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Doctor Email</p>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className='border rounded px-3 py-2'
                type='email'
                placeholder='Email'
                required
              />
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Doctor Password</p>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className='border rounded px-3 py-2'
                type='password'
                placeholder='Password'
                required
              />
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Experience</p>
              <select
                onChange={(e) => setExperience(e.target.value)}
                value={experience}
                className='border rounded px-3 py-2'
              >
                <option value='1 Year'>1 Year</option>
                <option value='2 Years'>2 Years</option>
                <option value='3 Years'>3 Years</option>
                <option value='4 Years'>4 Years</option>
                <option value='5 Years'>5 Years</option>
                <option value='6 Years'>6 Years</option>
                <option value='8 Years'>8 Years</option>
                <option value='10+ Years'>10+ Years</option>
              </select>
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Fees</p>
              <input
                onChange={(e) => setFees(e.target.value)}
                value={fees}
                className='border rounded px-3 py-2'
                type='number'
                placeholder='50'
                required
              />
            </div>
          </div>

          <div className='w-full lg:flex-1 flex flex-col gap-4'>
            <div className='flex-1 flex flex-col gap-1'>
              <p>Speciality</p>
              <select
                onChange={(e) => setSpeciality(e.target.value)}
                value={speciality}
                className='border rounded px-3 py-2'
              >
                <option value='General physician'>General physician</option>
                <option value='Gynecologist'>Gynecologist</option>
                <option value='Dermatologist'>Dermatologist</option>
                <option value='Pediatricians'>Pediatricians</option>
                <option value='Neurologist'>Neurologist</option>
                <option value='Gastroenterologist'>Gastroenterologist</option>
              </select>
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Education</p>
              <input
                onChange={(e) => setDegree(e.target.value)}
                value={degree}
                className='border rounded px-3 py-2'
                type='text'
                placeholder='MBBS, MD'
                required
              />
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Clinic Area / Location</p>
              <input
                onChange={(e) => setLocation(e.target.value)}
                value={location}
                className='border rounded px-3 py-2'
                type='text'
                placeholder='City / Sector'
              />
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Address</p>
              <input
                onChange={(e) => setAddress1(e.target.value)}
                value={address1}
                className='border rounded px-3 py-2'
                type='text'
                placeholder='Address line 1'
                required
              />
              <input
                onChange={(e) => setAddress2(e.target.value)}
                value={address2}
                className='border rounded px-3 py-2'
                type='text'
                placeholder='Address line 2'
              />
            </div>
          </div>
        </div>

        <div className='mt-4'>
          <p className='text-sm text-gray-600 mb-1'>About Doctor</p>
          <textarea
            onChange={(e) => setAbout(e.target.value)}
            value={about}
            className='w-full px-4 pt-2 border rounded'
            placeholder='Write about doctor experience and clinical background...'
            rows={5}
            required
          />
        </div>

        <button
          type='submit'
          disabled={loading}
          className='bg-primary px-10 py-3 mt-5 text-white rounded-full hover:opacity-90 transition-all disabled:opacity-60 font-light text-sm'
        >
          {loading ? 'Adding Doctor...' : 'Add doctor'}
        </button>
      </div>
    </form>
  );
};

export default AddDoctor;
