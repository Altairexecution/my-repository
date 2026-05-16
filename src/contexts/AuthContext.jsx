import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { demoUsers } from "@/data/mockData";
import { firebaseAuthApi, hasFirebaseConfig } from "@/lib/firebase";

const AuthContext = createContext(null);

function loadStoredUser() {
  const stored = localStorage.getItem("smartattend:user");
  return stored ? JSON.parse(stored) : null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser);
  const [loading, setLoading] = useState(hasFirebaseConfig);

  useEffect(() => {
    if (!hasFirebaseConfig) return undefined;
    return firebaseAuthApi.onChange(async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        localStorage.removeItem("smartattend:user");
        setLoading(false);
        return;
      }
      const role = firebaseUser.email?.includes("admin") ? "admin" : "teacher";
      const profile = {
        id: firebaseUser.uid,
        email: firebaseUser.email,
        name: firebaseUser.displayName || firebaseUser.email?.split("@")[0],
        role,
        status: "Active"
      };
      setUser(profile);
      localStorage.setItem("smartattend:user", JSON.stringify(profile));
      setLoading(false);
    });
  }, []);

  const signIn = async (email, password) => {
    if (hasFirebaseConfig) {
      await firebaseAuthApi.signIn(email, password);
      return;
    }
    const found = demoUsers.find((item) => item.email === email && item.password === password);
    if (!found) throw new Error("Invalid email or password");
    const profile = { ...found };
    delete profile.password;
    setUser(profile);
    localStorage.setItem("smartattend:user", JSON.stringify(profile));
  };

  const logout = async () => {
    if (hasFirebaseConfig) await firebaseAuthApi.signOut();
    setUser(null);
    localStorage.removeItem("smartattend:user");
  };

  const resetPassword = async (email) => {
    if (hasFirebaseConfig) return firebaseAuthApi.resetPassword(email);
    return Promise.resolve(email);
  };

  const value = useMemo(() => ({ user, loading, signIn, logout, resetPassword }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
