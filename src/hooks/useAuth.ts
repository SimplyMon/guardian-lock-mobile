// src/hooks/useAuth.ts
import { useState, useEffect } from "react";
import { auth } from "../utils/firebaseConfig";
import {
  User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Listen to authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user); // Update user state when auth state changes
    });

    // Cleanup the subscription when the component unmounts
    return unsubscribe;
  }, []);

  // Login function
  const login = async (email: string, password: string) => {
    setError(null); // Clear previous errors when attempting to login
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError(err.message); // Capture any errors that happen during login
    }
  };

  // Signup function
  const signup = async (email: string, password: string) => {
    setError(null); // Clear previous errors when attempting to sign up
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError(err.message); // Capture any errors that happen during signup
    }
  };

  // Logout function
  const logout = async () => {
    await signOut(auth);
  };

  return { user, login, signup, logout, error };
};
