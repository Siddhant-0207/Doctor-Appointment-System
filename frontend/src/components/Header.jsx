import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const Header = () => {
  const navigate = useNavigate();

  return (
    <div className='flex flex-col md:flex-row bg-primary rounded-lg px-6 md:px-10 lg:px-20 overflow-hidden'>
      {/* Left Side */}
      <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'>
        <h1 className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>
          Book Appointment <br /> With Trusted Doctors
        </h1>
        <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light mt-4'>
          <div className='flex -space-x-3'>
            <img className='w-10 h-10 rounded-full border-2 border-white object-cover' src={assets.hero_doc} alt="" />
            <img className='w-10 h-10 rounded-full border-2 border-white object-cover' src={assets.appointment_img} alt="" />
            <img className='w-10 h-10 rounded-full border-2 border-white object-cover' src={assets.hero_doc} alt="" />
          </div>
          <p>
            Simply browse through our extensive list of trusted doctors, <br className='hidden sm:block' /> schedule your appointment hassle-free.
          </p>
        </div>
        <button 
          onClick={() => navigate('/doctors')} 
          className='flex items-center gap-2 bg-white text-gray-600 px-8 py-3 rounded-full text-sm hover:scale-105 transition-all duration-300 mt-6'
        >
          Book appointment <ArrowRight className='w-4 h-4' />
        </button>
      </div>

      {/* Right Side */}
      <div className='md:w-1/2 relative'>
        <img className='w-full md:absolute bottom-0 h-auto max-w-lg right-0' src={assets.group_doctors} alt="Group of Doctors" />
      </div>
    </div>
  );
};

export default Header;
