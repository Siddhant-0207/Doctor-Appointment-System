import React from 'react';
import { ArrowRight, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const Header = () => {
  const navigate = useNavigate();

  return (
    <div className='flex flex-col md:flex-row flex-wrap bg-primary rounded-lg px-6 md:px-10 lg:px-20'>
      {/* Left Side */}
      <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'>
        <h1 className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>
          Book Appointment <br /> With Trusted Doctors
        </h1>
        <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light mt-4'>
          <div className='flex -space-x-4'>
             {/* Dummy user avatars */}
             <div className='w-12 h-12 rounded-full bg-blue-300 border-2 border-primary flex items-center justify-center'><Users className='text-white w-6 h-6'/></div>
             <div className='w-12 h-12 rounded-full bg-blue-400 border-2 border-primary flex items-center justify-center'><Users className='text-white w-6 h-6'/></div>
             <div className='w-12 h-12 rounded-full bg-blue-500 border-2 border-primary flex items-center justify-center'><Users className='text-white w-6 h-6'/></div>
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
      <div className='md:w-1/2 relative flex justify-center items-end pb-10 md:pb-0'>
        <img className='w-full md:absolute bottom-0 h-auto rounded-lg' src={assets.hero_doc} alt="Hero" />
      </div>
    </div>
  );
};

export default Header;
