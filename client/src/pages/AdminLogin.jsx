import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5001/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("admin", JSON.stringify(data.admin));

      setLoading(false);
      setShowSuccess(true);

      setTimeout(() => {
        navigate("/admin/dashboard");
      }, 2000);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fff7ed] flex items-center justify-center px-5 py-12 relative overflow-hidden">

      {/* ================= BACKGROUND DECORATIONS ================= */}

      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-orange-500/10 rounded-full"></div>

      <div className="absolute top-1/3 -right-40 w-[450px] h-[450px] bg-orange-400/10 rounded-full"></div>

      <div className="absolute -bottom-48 left-1/3 w-[500px] h-[500px] bg-red-400/10 rounded-full"></div>

      <div className="absolute top-24 right-24 w-3 h-3 bg-orange-400 rounded-full"></div>

      <div className="absolute bottom-28 left-24 w-4 h-4 bg-orange-300 rounded-full"></div>

      <div className="absolute top-1/2 left-10 w-2 h-2 bg-orange-500 rounded-full"></div>

      {/* ================= SUCCESS NOTIFICATION ================= */}

      {showSuccess && (
        <div className="fixed top-6 right-6 z-50 w-[360px] max-w-[calc(100%-2rem)]">

          <div className="bg-white rounded-2xl shadow-2xl border border-green-100 overflow-hidden">

            <div className="p-5 flex items-start gap-4">

              <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 text-xl font-bold">
                  ✓
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Login Successful
                </h3>

                <p className="text-gray-600 text-sm mt-1">
                  Welcome back, Admin!
                </p>
              </div>

            </div>

            {/* Progress Line */}
            <div className="h-1 bg-gray-100">
              <div
                className="h-full bg-green-500"
                style={{
                  width: "0%",
                  animation: "loginProgress 2s linear forwards",
                }}
              ></div>
            </div>

          </div>

          <style>
            {`
              @keyframes loginProgress {
                from {
                  width: 0%;
                }
                to {
                  width: 100%;
                }
              }
            `}
          </style>

        </div>
      )}

      {/* ================= LOGIN CARD ================= */}

      <div className="relative z-10 w-full max-w-md">

        <div className="bg-white rounded-3xl shadow-2xl border border-orange-100 p-8 md:p-10">

          {/* Logo */}
          <div className="flex justify-center mb-6">

            <div className="w-16 h-16 rounded-2xl bg-orange-600 flex items-center justify-center shadow-lg shadow-orange-600/20">
              <span className="text-3xl">
                🍽️
              </span>
            </div>

          </div>

          {/* Heading */}
          <div className="text-center mb-8">

            <p className="text-orange-600 font-bold text-sm uppercase tracking-[0.2em]">
              Halima's Home Kitchen
            </p>

            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3">
              Admin Login
            </h1>

            <p className="text-gray-500 mt-3">
              Welcome back! Login to manage your kitchen.
            </p>

          </div>

          {/* ================= FORM ================= */}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none text-gray-900 placeholder-gray-400 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition"
              />

            </div>

            {/* Password */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none text-gray-900 placeholder-gray-400 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition"
              />

            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading || showSuccess}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3.5 rounded-xl font-bold text-lg shadow-lg shadow-orange-600/20 hover:shadow-xl hover:shadow-orange-600/30 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? "Logging in..."
                : showSuccess
                ? "Login Successful ✓"
                : "Login →"}
            </button>

          </form>

          {/* Bottom Info */}
          <div className="mt-7 pt-6 border-t border-gray-100 text-center">

            <p className="text-xs text-gray-400">
              🔒 Admin access only
            </p>

            <p className="text-xs text-gray-400 mt-2">
              Manage menu, orders & kitchen operations
            </p>

          </div>

        </div>

        {/* Copyright */}
        <p className="text-center text-sm text-gray-400 mt-6">
          © 2026 Halima's Home Kitchen
        </p>

      </div>

    </main>
  );
}

export default AdminLogin;