// import { createContext, useContext, useState, useEffect } from 'react';

// const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [isLoggedIn, setIsLoggedIn] = useState(
//     localStorage.getItem('isLoggedIn') === 'true'
//   );
//   const [currentUser, setCurrentUser] = useState(
//     JSON.parse(localStorage.getItem('currentUser')) || null
//   );

//   useEffect(() => {
//     const checkAuth = () => {
//       const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
//       setIsLoggedIn(loggedIn);
//       setCurrentUser(loggedIn ? JSON.parse(localStorage.getItem('currentUser')) : null);
//     };

//     checkAuth();

//     window.addEventListener('storage', checkAuth);

//     return () => {
//       window.removeEventListener('storage', checkAuth);
//     };
//   }, []);

//   const login = (user) => {
//     localStorage.setItem('isLoggedIn', 'true');
//     localStorage.setItem('currentUser', JSON.stringify(user));
//     setIsLoggedIn(true);
//     setCurrentUser(user);
//   };

//   const logout = () => {
//     localStorage.removeItem('isLoggedIn');
//     localStorage.removeItem('currentUser');
//     setIsLoggedIn(false);
//     setCurrentUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ isLoggedIn, currentUser, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => useContext(AuthContext);

import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // SAFELY INITIALIZE STATE
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const user = localStorage.getItem('currentUser');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error("Error parsing currentUser from localStorage", error);
      return null;
    }
  });

  useEffect(() => {
    const checkAuth = () => {
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
      setIsLoggedIn(loggedIn);
      
      try {
        const user = localStorage.getItem('currentUser');
        setCurrentUser(loggedIn && user ? JSON.parse(user) : null);
      } catch (error) {
        setCurrentUser(null);
      }
    };

    checkAuth();

    window.addEventListener('storage', checkAuth);

    return () => {
      window.removeEventListener('storage', checkAuth);
    };
  }, []);

  const login = (user) => {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify(user));
    setIsLoggedIn(true);
    setCurrentUser(user);
  };

  const logout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
