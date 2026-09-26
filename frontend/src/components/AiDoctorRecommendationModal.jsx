import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, X, AlertCircle } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const SAMPLE_PROMPTS = [
  'Severe skin rash with intense itching on my arm for 3 days',
  'Throbbing headache, light sensitivity, and nausea since yesterday',
  'Chronic acid reflux, stomach burning sensation after meals',
  'My 4-year-old child has fever, cough, and loss of appetite'
];

const AiDoctorRecommendationModal = ({ isOpen, onClose }) => {
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const { getAiRecommendation } = useContext(AppContext);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    const data = await getAiRecommendation(symptoms);
    setLoading(false);

    if (data && data.success) {
      setResult(data);
    } else {
      setError(data?.message || 'Unable to generate recommendation at this moment.');
    }
  };

  const handleSelectSpeciality = (link) => {
    onClose();
    navigate(link || '/doctors');
  };

  return (
    <div className='fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in'>
      <div className='bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-indigo-100 max-h-[90vh] overflow-y-scroll'>
        <button
          onClick={onClose}
          className='absolute top-5 right-5 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors'
        >
          <X className='w-5 h-5' />
        </button>

        <div className='flex items-center gap-2.5 mb-2'>
          <div className='p-2 bg-indigo-50 text-primary rounded-xl'>
            <Sparkles className='w-5 h-5' />
          </div>
          <h2 className='text-xl sm:text-2xl font-bold text-gray-900'>
            AI Doctor Recommendation
          </h2>
        </div>
        <p className='text-xs sm:text-sm text-gray-500 mb-5'>
          Describe what you are experiencing in plain text. Our AI will analyze your symptoms and suggest the most appropriate clinical specialty.
        </p>

        <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
          <div>
            <textarea
              rows={4}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder='e.g., I have been feeling dizziness, mild chest discomfort when climbing stairs, and fatigue...'
              className='w-full border border-gray-300 rounded-2xl p-4 text-sm focus:outline-primary focus:border-primary transition-all resize-none'
              required
            />
          </div>

          <div>
            <p className='text-xs text-gray-400 mb-2 font-medium'>Try sample symptoms:</p>
            <div className='flex flex-wrap gap-2'>
              {SAMPLE_PROMPTS.map((prompt, idx) => (
                <button
                  type='button'
                  key={idx}
                  onClick={() => setSymptoms(prompt)}
                  className='text-[11px] bg-gray-50 hover:bg-indigo-50 hover:text-primary border border-gray-200 rounded-full px-3 py-1 text-gray-600 transition-colors text-left'
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <button
            type='submit'
            disabled={loading || !symptoms.trim()}
            className='bg-primary text-white py-3 rounded-full font-light text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-1 shadow-md shadow-indigo-100'
          >
            {loading ? (
              <span className='animate-pulse'>Analyzing symptoms with AI...</span>
            ) : (
              <>
                Analyze & Recommend Doctor <ArrowRight className='w-4 h-4' />
              </>
            )}
          </button>
        </form>

        {error && (
          <div className='mt-4 p-3 bg-red-50 text-red-600 rounded-xl text-xs flex items-center gap-2'>
            <AlertCircle className='w-4 h-4 flex-shrink-0' />
            <p>{error}</p>
          </div>
        )}

        {result && (
          <div className='mt-6 p-5 bg-[#F2F3FF] border border-indigo-100 rounded-2xl animate-in fade-in slide-in-from-bottom-2'>
            <div className='flex items-center justify-between gap-2 mb-2'>
              <span className='text-xs font-semibold text-primary uppercase tracking-wider'>
                Recommended Specialty
              </span>
              <span className='px-3 py-1 bg-white text-primary text-xs font-bold rounded-full shadow-xs border border-indigo-100'>
                {result.speciality}
              </span>
            </div>

            <p className='text-sm text-gray-700 leading-relaxed mb-4'>
              {result.reasoning}
            </p>

            <div className='bg-amber-50/80 border border-amber-200/60 rounded-xl p-2.5 text-[11px] text-amber-800 flex items-start gap-1.5 mb-4'>
              <AlertCircle className='w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-amber-600' />
              <p>{result.disclaimer}</p>
            </div>

            <button
              onClick={() => handleSelectSpeciality(result.cta?.link)}
              className='w-full bg-primary text-white py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-all shadow-sm flex items-center justify-center gap-2'
            >
              {result.cta?.text || `View ${result.speciality} Doctors`}
              <ArrowRight className='w-4 h-4' />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiDoctorRecommendationModal;
