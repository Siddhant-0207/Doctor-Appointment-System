import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import AiDoctorRecommendationModal from './AiDoctorRecommendationModal';

const Header = () => {
  const navigate = useNavigate();
  const [aiModalOpen, setAiModalOpen] = useState(false);

  return (
    <>
      <div className='flex flex-col md:flex-row bg-primary rounded-2xl px-6 md:px-10 lg:px-20 overflow-hidden shadow-sm'>
        <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[8vw]'>
          <div className='inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-xs text-white rounded-full text-xs font-medium'>
            <Sparkles className='w-3.5 h-3.5' /> AI-Powered Clinical Care
          </div>

          <h1 className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>
            Book Appointment <br /> With Trusted Doctors
          </h1>

          <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light mt-2'>
            <div className='flex -space-x-3'>
              <img className='w-10 h-10 rounded-full border-2 border-white object-cover' src={assets.hero_doc} alt='' />
              <img className='w-10 h-10 rounded-full border-2 border-white object-cover' src={assets.appointment_img} alt='' />
              <img className='w-10 h-10 rounded-full border-2 border-white object-cover' src={assets.hero_doc} alt='' />
            </div>
            <p>
              Simply browse through our verified specialists or let our AI triage your symptoms to find the ideal match.
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-3 mt-4'>
            <button
              onClick={() => navigate('/doctors')}
              className='flex items-center gap-2 bg-white text-gray-700 px-7 py-3 rounded-full text-sm font-medium hover:scale-105 transition-all duration-300 shadow-md'
            >
              Book appointment <ArrowRight className='w-4 h-4' />
            </button>

            <button
              onClick={() => setAiModalOpen(true)}
              className='flex items-center gap-2 bg-indigo-800/60 hover:bg-indigo-900/80 text-white border border-white/30 px-6 py-3 rounded-full text-sm font-medium hover:scale-105 transition-all duration-300'
            >
              <Sparkles className='w-4 h-4 text-amber-300' /> AI Symptom Finder
            </button>
          </div>
        </div>

        <div className='md:w-1/2 relative flex items-end justify-center'>
          <img className='w-full h-auto max-w-lg object-contain' src={assets.group_doctors} alt='Group of Doctors' />
        </div>
      </div>

      <AiDoctorRecommendationModal isOpen={aiModalOpen} onClose={() => setAiModalOpen(false)} />
    </>
  );
};

export default Header;
