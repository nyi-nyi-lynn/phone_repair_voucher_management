import { useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import { AuthContext } from "./authContext";

async function loadProfileRole(userId) {
  const { data, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    return null;
  }

  return data?.role ?? null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const initialize = async () => {
      const { data } = await supabase.auth.getSession();
      const sessionUser = data.session?.user ?? null;

      if (!active) return;

      if (!sessionUser) {
        setUser(null);
        setRole(null);
        setLoading(false);
        return;
      }

      setUser(sessionUser);
      setRole(await loadProfileRole(sessionUser.id));
      setLoading(false);
    };

    void initialize();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        const sessionUser = session?.user ?? null;

        if (!active) return;

        setLoading(true);
        setUser(sessionUser);

        if (!sessionUser) {
          setRole(null);
          setLoading(false);
          return;
        }

        setRole(await loadProfileRole(sessionUser.id));
        setLoading(false);
      }
    );

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { data, error };
    }

    return { data, error: null };
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  const value = {
    user,
    role,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
