import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  newsletter: boolean;
  createdAt: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => { success: boolean; error?: string };
  register: (data: { firstName: string; lastName: string; email: string; password: string; newsletter: boolean }) => { success: boolean; error?: string };
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoggedIn: false,
  login: () => ({ success: false }),
  register: () => ({ success: false }),
  logout: () => {},
  updateProfile: () => {},
});

interface StoredUser extends UserProfile {
  password: string;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('rimas_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const isLoggedIn = !!user;

  useEffect(() => {
    if (user) {
      localStorage.setItem('rimas_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('rimas_current_user');
    }
  }, [user]);

  const getUsers = (): StoredUser[] => {
    const data = localStorage.getItem('rimas_users');
    return data ? JSON.parse(data) : [];
  };

  const saveUsers = (users: StoredUser[]) => {
    localStorage.setItem('rimas_users', JSON.stringify(users));
  };

  const register = (data: { firstName: string; lastName: string; email: string; password: string; newsletter: boolean }) => {
    const users = getUsers();
    const exists = users.find(u => u.email.toLowerCase() === data.email.toLowerCase());
    if (exists) {
      return { success: false, error: 'Un compte avec cet e-mail existe déjà.' };
    }
    if (data.password.length < 6) {
      return { success: false, error: 'Le mot de passe doit contenir au moins 6 caractères.' };
    }

    const newUser: StoredUser = {
      id: 'USR-' + Date.now().toString(36).toUpperCase(),
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
      newsletter: data.newsletter,
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);

    const { password: _, ...profile } = newUser;
    setUser(profile);
    return { success: true };
  };

  const login = (email: string, password: string) => {
    const users = getUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) {
      return { success: false, error: 'E-mail ou mot de passe incorrect.' };
    }
    const { password: _, ...profile } = found;
    setUser(profile);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    
    // Also update in stored users
    const users = getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...data };
      saveUsers(users);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
