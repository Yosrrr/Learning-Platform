import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    console.log('Vérification de l\'authentification...');
    console.log('Token:', token ? 'Présent' : 'Absent');
    console.log('User data:', userData ? 'Présent' : 'Absent');

    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(parsedUser);
        setIsAuthenticated(true);
        console.log('Utilisateur connecté:', parsedUser.username);
      } catch (error) {
        console.error('Erreur lors du parsing des données utilisateur:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const register = async (username, email, password) => {
    try {
      console.log('Tentative d\'inscription...');
      const response = await api.post('/auth/register', {
        username,
        email,
        password
      });

      const { token, user } = response.data;
      
      console.log('Inscription réussie:', user.username);
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      setUser(user);
      setIsAuthenticated(true);

      return response.data;
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      console.log('Tentative de connexion...');
      const response = await api.post('/auth/login', {
        email,
        password
      });

      const { token, user } = response.data;
      
      console.log('Connexion réussie:', user.username);
      console.log('Token sauvegardé:', token.substring(0, 20) + '...');
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      setUser(user);
      setIsAuthenticated(true);

      return response.data;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      throw error;
    }
  };

  const logout = () => {
    console.log('Déconnexion...');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      loading,
      register,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider');
  }
  return context;
};