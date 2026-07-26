import { createContext, useContext, useState, ReactNode } from 'react';

interface AdminContextType {
  isAdminLoggedIn: boolean;
  adminLogin: (email: string, password: string) => boolean;
  adminLogout: () => void;
  adminName: string;
}

const AdminContext = createContext<AdminContextType>({
  isAdminLoggedIn: false,
  adminLogin: () => false,
  adminLogout: () => {},
  adminName: '',
});

// Identifiants admin
const ADMIN_EMAIL = 'safae@rimas.com';
const ADMIN_PASSWORD = 'rimas';

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem('rimas_admin_logged') === 'true';
  });
  const adminName = 'Rimas Admin';

  const adminLogin = (email: string, password: string): boolean => {
    const emailClean = email.trim().toLowerCase();
    const passwordClean = password.trim();
    
    if (emailClean === ADMIN_EMAIL && passwordClean === ADMIN_PASSWORD) {
      setIsAdminLoggedIn(true);
      localStorage.setItem('rimas_admin_logged', 'true');
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('rimas_admin_logged');
  };

  return (
    <AdminContext.Provider value={{ isAdminLoggedIn, adminLogin, adminLogout, adminName }}>
      {children}
    </AdminContext.Provider>
  );
}

export const useAdmin = () => useContext(AdminContext);
