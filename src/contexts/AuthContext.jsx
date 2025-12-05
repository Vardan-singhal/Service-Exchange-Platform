import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("xp_user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem("xp_user", JSON.stringify(user));
    else localStorage.removeItem("xp_user");
  }, [user]);

  const signIn = async ({ name, id, location }) => {
    const payload = {
      id: id || `u_${Date.now()}`,
      name,
      location: location || null,
      credits: 10,
      badges: [],
      rating: 4.2
    };
    setUser(payload);
    return payload;
  };

  const signOut = () => setUser(null);

  const updateProfile = (patch) => setUser((u) => ({ ...u, ...patch }));

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export default AuthContext;