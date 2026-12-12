
import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
    try {
            const storedToken = sessionStorage.getItem('token');
            const storedUser = sessionStorage.getItem('user');

            if (storedToken && storedUser) {
                setToken(storedToken);
                setUser(JSON.parse(storedUser));
            }
        } catch (error) {
            console.error('Erreur lors de la récupération de la session:', error);

            sessionStorage.removeItem('token');
            sessionStorage.removeItem('user');
        } finally {
            setIsLoading(false);
        }
    }, []);

  
    const login = async (email, password) => {
        const response = await api.post('/auth/login', {email,password});

        const { token, user } = response.data.data;

        sessionStorage.setItem('token', token);
        sessionStorage.setItem('user', JSON.stringify(user));

        setToken(token);
        setUser(user);

        return user;
    };

   
    const logout = () => {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');

        setToken(null);
        setUser(null);
    };

    const isAuthenticated = Boolean(token);

    return (
        <AuthContext.Provider value={{user,token,isAuthenticated,isLoading,login,logout}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth doit être utilisé dans AuthProvider');
    }

    return context;
};
