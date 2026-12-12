import { assets } from '../assets/assets';

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>
          CONTACT <span className='text-gray-700 font-semibold'>US</span>
        </p>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
        <img
          className='w-full md:max-w-[360px] rounded-2xl object-cover shadow-sm'
          src={assets.appointment_img}
          alt=''
        />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-lg text-gray-700'>OUR CLINIC HEADQUARTERS</p>
          <p className='text-gray-500 leading-relaxed'>
            Plot No. 42, CarePoint Health Tower <br /> Sector 18, Cyber City, Gurugram, NCR
          </p>
          <p className='text-gray-500 leading-relaxed'>
            Tel: +91 (080) 4567-8900 <br /> Email: support@carepoint.in
          </p>
          <p className='font-semibold text-lg text-gray-700'>CAREERS AT CAREPOINT</p>
          <p className='text-gray-500'>Learn more about our clinical teams and engineering job openings.</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500 rounded-full'>
            Explore Jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
