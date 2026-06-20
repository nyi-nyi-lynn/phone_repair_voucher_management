import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/authContext";
import { supabase } from "../supabase/supabaseClient";

const HOME_ROUTES = {
  sales: "/sales",
  tech: "/tech",
  admin: "/sales",
};

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { user, role, loading, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user && role) {
      navigate(HOME_ROUTES[role] ?? "/sales", { replace: true });
    }
  }, [loading, navigate, role, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSubmitting(true);

    const { data, error: loginError } = await login(email, password);

    if (loginError) {
      setErrorMessage("အီးမေးလ် သို့မဟုတ် ပါတ်စ်ဝေါ့ မှားယွင်းနေပါသည်။");
      setSubmitting(false);
    } else if (data?.user) {
      try {
        // Fetch profile role safely
        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", data.user.id)
          .single();

        if (profileError || !profile) {
          console.error("Profile fetch error:", profileError);
          // Safe fallback: If profile is missing in DB, default to sales
          navigate("/sales");
          return;
        }

        // Explicit navigation based on exact string match
        if (profile.role === "tech") {
          navigate("/tech");
        } else if (profile.role === "sales" || profile.role === "admin") {
          navigate("/sales");
        } else {
          navigate("/sales"); // ultimate fallback
        }
      } catch (err) {
        console.error("Navigation crash:", err);
        navigate("/sales"); // emergency redirect so user is not stuck
      }
    }

    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-5 font-sans flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
        <div className="mb-6">
          <p className="text-sm font-semibold tracking-wide text-blue-600">
            Phone Repair System
          </p>
          <h1 className="mt-2 text-2xl font-bold text-gray-800">
            Sign in to continue
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Use your work email and password to access the correct dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={`w-full p-2 border rounded outline-none ${
                errorMessage ? "border-red-400 focus:border-red-500" : "border-gray-300"
              }`}
              placeholder="name@company.com"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={`w-full p-2 border rounded outline-none ${
                errorMessage ? "border-red-400 focus:border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter your password"
            />
          </div>

          {errorMessage && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 border border-red-200">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 text-white p-2 rounded font-medium hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
