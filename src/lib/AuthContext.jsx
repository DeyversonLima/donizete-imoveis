import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Configura os estados como "sucesso automático" para liberar o site imediatamente
  const [user, setUser] = useState({ name: 'Visitante Donizete', role: 'public' });
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [authChecked, setAuthChecked] = useState(true);
  const [appPublicSettings, setAppPublicSettings] = useState({ id: 'donizete-app', public_settings: {} });

  useEffect(() => {
    // Mantemos a execução das funções de checagem vazias apenas para compatibilidade de rotas, se houver
    checkAppState();
  }, []);

  const checkAppState = async () => {
    // Bypass automático: Não faz mais requisições externas para a plataforma antiga
    setIsLoadingPublicSettings(false);
    setIsLoadingAuth(false);
    setAuthChecked(true);
  };

  const checkUserAuth = async () => {
    setIsLoadingAuth(false);
    setIsAuthenticated(true);
    setAuthChecked(true);
  };

  const logout = (shouldRedirect = true) => {
    // Limpeza de estado local simples
    setUser(null);
    setIsAuthenticated(false);
    console.log('Logout executado localmente.');
  };

  const navigateToLogin = () => {
    console.log('Redirecionamento para login desativado (Sistema independente).');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoadingAuth,
      isLoadingPublicSettings,
      authError,
      appPublicSettings,
      authChecked,
      logout,
      navigateToLogin,
      checkUserAuth,
      checkAppState
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};