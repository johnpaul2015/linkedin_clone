import { Link, useNavigate } from "react-router-dom";

function Network() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Top Navbar consistent with Dashboard */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6">
              <Link
                to="/dashboard"
                className="text-2xl font-bold tracking-tight text-[#0A66C2]"
              >
                Connectly
              </Link>
            </div>

            <nav className="flex items-center space-x-1 sm:space-x-6 text-sm font-medium">
              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 px-3 py-2 text-gray-600 hover:text-[#0A66C2] transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                <span className="hidden sm:inline">Home</span>
              </Link>

              <Link
                to="/network"
                className="flex items-center gap-1.5 px-3 py-2 text-[#0A66C2] border-b-2 border-[#0A66C2]"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span className="hidden sm:inline">My Network</span>
              </Link>

              <Link
                to="/profile-setup"
                className="flex items-center gap-1.5 px-3 py-2 text-gray-600 hover:text-[#0A66C2] transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span className="hidden sm:inline">My Profile</span>
              </Link>
            </nav>

            <div className="flex items-center">
              <button
                type="button"
                onClick={handleLogout}
                className="text-xs sm:text-sm font-medium text-gray-600 hover:text-red-600 border border-gray-300 hover:border-red-300 px-3.5 py-1.5 rounded-full transition-colors"
              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm text-center">
          <div className="w-12 h-12 mx-auto rounded-full bg-blue-50 text-[#0A66C2] flex items-center justify-center">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <h1 className="mt-4 text-xl font-bold text-gray-900">My Network</h1>
          <p className="mt-2 text-sm text-gray-600 max-w-md mx-auto">
            Connection requests, user search, and your professional network will appear here once the backend networking endpoints are available.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/dashboard"
              className="px-4 py-2 bg-[#0A66C2] hover:bg-[#084e96] text-white text-sm font-medium rounded-full transition-colors"
            >
              Back to Dashboard
            </Link>
            <Link
              to="/profile-setup"
              className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-full transition-colors"
            >
              My Profile
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Network;

