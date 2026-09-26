import { useContext } from 'react';
import { Bell, X } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const NotificationToasts = () => {
  const { notifications, removeNotification } = useContext(AppContext);

  if (!notifications || notifications.length === 0) return null;

  return (
    <div className='fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none'>
      {notifications.map((n) => (
        <div
          key={n.id}
          className='pointer-events-auto bg-white border border-indigo-100 shadow-xl rounded-xl p-3.5 flex items-start gap-3 transition-all animate-in fade-in slide-in-from-top-3'
        >
          <div className='p-2 bg-indigo-50 text-primary rounded-lg flex-shrink-0'>
            <Bell className='w-4 h-4' />
          </div>
          <div className='flex-1 text-xs text-gray-700'>
            <p className='font-semibold text-gray-900 mb-0.5'>Notification</p>
            <p>{n.message}</p>
          </div>
          <button
            onClick={() => removeNotification(n.id)}
            className='text-gray-400 hover:text-gray-600 p-0.5'
          >
            <X className='w-4 h-4' />
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotificationToasts;
