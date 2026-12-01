import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { API_URL } from '../api/config';

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [profileCheckFailed, setProfileCheckFailed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleOnChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const checkProfileAndRedirect = async (accessToken) => {
    try {
      const profileRes = await fetch(`${API_URL}/profile/me/`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (profileRes.status === 401 || profileRes.status === 403) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        setProfileCheckFailed(false);
        setErrorMsg("Your session has expired or is invalid. Please log in again.");
        return;
      }

      if (!profileRes.ok) {
        setProfileCheckFailed(true);
        setErrorMsg(`Logged in, but unable to check your profile status (HTTP ${profileRes.status}). Please try again.`);
        return;
      }

      let profileData = null;
      try {
        profileData = await profileRes.json();
      } catch {
        setProfileCheckFailed(true);
        setErrorMsg("Received an invalid profile response from the server. Please try again.");
        return;
      }

      if (!Array.isArray(profileData)) {
        setProfileCheckFailed(true);
        setErrorMsg("Unexpected profile format received from the server. Please try again.");
        return;
      }

      setProfileCheckFailed(false);
      setForm({ email: "", password: "" });

      if (profileData.length === 0) {
        navigate("/profile-setup", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch {
      setProfileCheckFailed(true);
      setErrorMsg("Logged in, but failed to reach the server to verify your profile. Please check your connection and try again.");
    }
  };

  const handleRetryProfileCheck = async () => {
    if (loading) return;
    const token = localStorage.getItem("access");
    if (!token) {
      setProfileCheckFailed(false);
      setErrorMsg("Authentication token is missing. Please log in again.");
      return;
    }

    setErrorMsg("");
    setLoading(true);
    try {
      await checkProfileAndRedirect(token);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitHandler = async (e) => {
    e.preventDefault();
    if (loading) return;

    setErrorMsg("");
    setProfileCheckFailed(false);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/token/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (!res.ok) {
        let msg = "Invalid email or password.";
        if (typeof data === "object" && data !== null) {
          const parsed = Object.values(data).flat().join(" ");
          if (parsed) msg = parsed;
        }
        setErrorMsg(msg);
        return;
      }

      if (!data?.access) {
        setErrorMsg("Authentication failed: access token missing in server response.");
        return;
      }

      // Store tokens
      localStorage.setItem("access", data.access);
      if (data.refresh) {
        localStorage.setItem("refresh", data.refresh);
      }

      await checkProfileAndRedirect(data.access);
    } catch {
      setErrorMsg("Failed to connect to the server. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center px-4 py-12">
      {/* Top Logo */}
      <div className="mb-6 text-center">
        <Link
          to="/"
          className="text-3xl font-bold tracking-tight text-[#0A66C2]"
        >
          Connectly
        </Link>
      </div>

      {/* Centered Login Card */}
      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
        <p className="mt-2 text-sm text-gray-600">
          Log in to continue to Connectly.
        </p>

        {/* Error Feedback Banner */}
        {errorMsg && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg text-center space-y-2">
            <p>{errorMsg}</p>
            {profileCheckFailed && (
              <button
                type="button"
                onClick={handleRetryProfileCheck}
                disabled={loading}
                className="text-xs font-semibold text-[#0A66C2] hover:underline disabled:opacity-50"
              >
                {loading ? "Retrying..." : "Retry profile check"}
              </button>
            )}
          </div>
        )}

        {/* Login Form */}
        <form className="mt-6 space-y-4" onSubmit={handleSubmitHandler}>
          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0A66C2] focus:border-transparent text-sm"
              name="email"
              value={form.email}
              onChange={handleOnChange}
            />
          </div>

          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0A66C2] focus:border-transparent text-sm"
              name="password"
              value={form.password}
              onChange={handleOnChange}
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0A66C2] hover:bg-[#084e96] disabled:bg-blue-300 text-white font-medium py-3 px-4 rounded-full transition-colors shadow-sm text-sm"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Sign Up Link */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="text-[#0A66C2] font-medium hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>

      {/* Return to Home Link */}
      <div className="mt-6 text-center">
        <Link
          to="/"
          className="text-sm text-gray-500 hover:text-gray-800 transition-colors"
        >
          &larr; Back to home
        </Link>
      </div>
    </div>
  );
}

export default Login;
