import { useState, useContext, useRef, useEffect } from 'react';
import { Bot, Send, X, Minimize2, Sparkles, User, RefreshCw } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const DEFAULT_QUESTIONS = [
  'Which doctors are available today?',
  'What is my appointment status?',
  'What is the cancellation policy?'
];

const SmartCareNavigator = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I am your CarePoint Care Navigator. You can ask me about available doctors, your appointment status, or booking policies.'
    }
  ]);

  const { chatCareNavigator, userData } = useContext(AppContext);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (messageText) => {
    const text = messageText || input;
    if (!text.trim() || loading) return;

    const userMsg = { role: 'user', content: text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    const historyForBackend = nextMessages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content
    }));

    const res = await chatCareNavigator(text, historyForBackend);
    setLoading(false);

    if (res && res.success) {
      setMessages((prev) => [...prev, { role: 'assistant', content: res.reply }]);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: res?.reply || 'I am currently unable to reach the care database. Please try again in a moment.'
        }
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className='fixed bottom-6 right-6 z-40'>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className='group flex items-center gap-2.5 bg-primary text-white py-3 px-5 rounded-full shadow-2xl hover:scale-105 transition-all duration-300'
        >
          <div className='relative'>
            <Bot className='w-5 h-5' />
            <span className='absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-primary'></span>
          </div>
          <span className='text-sm font-medium'>Care Navigator AI</span>
          <Sparkles className='w-3.5 h-3.5 opacity-80 group-hover:rotate-12 transition-transform' />
        </button>
      )}

      {isOpen && (
        <div className='bg-white border border-indigo-100 rounded-2xl w-[360px] sm:w-[400px] h-[520px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5'>
          <div className='bg-primary px-4 py-3 text-white flex items-center justify-between shadow-sm'>
            <div className='flex items-center gap-2.5'>
              <div className='p-1.5 bg-white/15 rounded-lg'>
                <Bot className='w-5 h-5' />
              </div>
              <div>
                <p className='text-sm font-bold leading-none'>Care Navigator</p>
                <p className='text-[10px] text-indigo-100 mt-0.5'>Grounded Clinical Assistant</p>
              </div>
            </div>
            <div className='flex items-center gap-1'>
              <button
                onClick={() =>
                  setMessages([
                    {
                      role: 'assistant',
                      content:
                        'Conversation cleared. How can I assist you with doctors, clinics, or appointments today?'
                    }
                  ])
                }
                title='Reset conversation'
                className='p-1 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors'
              >
                <RefreshCw className='w-4 h-4' />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className='p-1 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors'
              >
                <Minimize2 className='w-4 h-4' />
              </button>
            </div>
          </div>

          <div className='flex-1 p-4 overflow-y-auto flex flex-col gap-3 bg-slate-50/50 text-xs'>
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-2 ${
                  m.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {m.role === 'assistant' && (
                  <div className='w-6 h-6 rounded-full bg-indigo-100 text-primary flex items-center justify-center flex-shrink-0 mt-0.5'>
                    <Bot className='w-3.5 h-3.5' />
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl max-w-[82%] leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-primary text-white rounded-tr-xs'
                      : 'bg-white border border-gray-200/70 text-gray-800 rounded-tl-xs shadow-xs'
                  }`}
                >
                  <p className='whitespace-pre-line'>{m.content}</p>
                </div>
                {m.role === 'user' && (
                  <div className='w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px]'>
                    <User className='w-3.5 h-3.5' />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className='flex items-center gap-2 text-gray-400 text-xs'>
                <div className='w-6 h-6 rounded-full bg-indigo-100 text-primary flex items-center justify-center flex-shrink-0'>
                  <Bot className='w-3.5 h-3.5' />
                </div>
                <div className='bg-white border border-gray-200/70 p-3 rounded-2xl rounded-tl-xs flex items-center gap-1.5 shadow-xs'>
                  <span className='w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce'></span>
                  <span className='w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:0.2s]'></span>
                  <span className='w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:0.4s]'></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className='p-2 bg-white border-t border-gray-100 flex gap-1.5 overflow-x-auto'>
            {DEFAULT_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className='text-[10px] bg-indigo-50 hover:bg-indigo-100 text-primary px-2.5 py-1 rounded-full whitespace-nowrap transition-colors'
              >
                {q}
              </button>
            ))}
          </div>

          <div className='p-3 bg-white border-t flex items-center gap-2'>
            <input
              type='text'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={userData ? 'Ask about doctors, status, policies...' : 'Ask about doctors or policies...'}
              className='flex-1 border rounded-full px-4 py-2 text-xs focus:outline-primary'
            />
            <button
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className='p-2 bg-primary text-white rounded-full hover:opacity-90 transition-all disabled:opacity-40'
            >
              <Send className='w-3.5 h-3.5' />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartCareNavigator;
