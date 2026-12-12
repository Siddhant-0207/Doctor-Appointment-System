import { createContext } from 'react';

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const currencySymbol = '₹';

  const months = [
    '',
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec'
  ];

  const calculateAge = (dob) => {
    if (!dob || dob === 'Not Selected') return 28;
    const today = new Date();
    const birthDate = new Date(dob);
    if (isNaN(birthDate.getTime())) return 28;
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age > 0 ? age : 28;
  };

  const slotDateFormat = (slotDate) => {
    if (!slotDate) return '';
    const dateArray = slotDate.split('_');
    if (dateArray.length === 3) {
      const day = dateArray[0];
      const monthRaw = dateArray[1];
      const year = dateArray[2];
      const monthName = isNaN(monthRaw)
        ? monthRaw
        : months[Number(monthRaw)] || monthRaw;
      return `${day} ${monthName} ${year}`;
    }
    return slotDate;
  };

  const value = {
    currencySymbol,
    calculateAge,
    slotDateFormat
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
