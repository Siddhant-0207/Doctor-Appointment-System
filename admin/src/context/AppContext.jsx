import { createContext } from 'react';

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const currencySymbol = '$';

  const calculateAge = (dob) => {
    if (!dob || dob === 'Not Selected') return 'N/A';
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const slotDateFormat = (slotDate) => {
    if (!slotDate) return '';
    const dateArray = slotDate.split('_');
    return `${dateArray[0]}/${dateArray[1]}/${dateArray[2]}`;
  };

  const value = {
    currencySymbol,
    calculateAge,
    slotDateFormat
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
