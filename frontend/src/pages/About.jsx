import { assets } from '../assets/assets';

const About = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>
          ABOUT <span className='text-gray-700 font-semibold'>US</span>
        </p>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img
          className='w-full md:max-w-[360px] rounded-2xl object-cover shadow-sm'
          src={assets.group_doctors}
          alt=''
        />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600 leading-relaxed'>
          <p>
            Welcome to CarePoint, your trusted partner in managing your healthcare needs conveniently and efficiently. At CarePoint, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing health records.
          </p>
          <p>
            CarePoint is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating cutting-edge features such as AI Symptom Triage, Smart Care Navigation, and digital prescriptions to deliver a superior patient experience.
          </p>
          <b className='text-gray-800 font-semibold'>Our Vision</b>
          <p>
            Our vision at CarePoint is to create a seamless healthcare experience for every patient. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when you need it.
          </p>
        </div>
      </div>

      <div className='text-xl my-4 text-gray-700 font-semibold'>
        <p>
          WHY <span className='text-primary'>CHOOSE US</span>
        </p>
      </div>

      <div className='flex flex-col md:flex-row mb-20 gap-4'>
        <div className='border px-10 md:px-14 py-8 sm:py-14 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer rounded-2xl'>
          <b>EFFICIENCY:</b>
          <p>Streamlined appointment scheduling with conflict-free slot detection that fits into your busy lifestyle.</p>
        </div>
        <div className='border px-10 md:px-14 py-8 sm:py-14 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer rounded-2xl'>
          <b>AI CLINICAL TRIAGE:</b>
          <p>Gemini-powered symptom recommendation to connect you with the right medical specialist immediately.</p>
        </div>
        <div className='border px-10 md:px-14 py-8 sm:py-14 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer rounded-2xl'>
          <b>PERSONALIZATION:</b>
          <p>Tailored recommendations and reminders to help you stay on top of your health and consultations.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
