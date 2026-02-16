import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

const DashboardLayout = () => {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  const user = JSON.parse(sessionStorage.getItem('user') || '{}');

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Header */}
      <header className="bg-gradient-to-r from-yellow-700 via-yellow-600 to-yellow-700 text-white px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Inua Mkulima Subsidy Program</h1>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm opacity-90">Logged In As:</p>
              <p className="font-bold">{user.name || 'KIMATHI'}</p>
            </div>
            <button
              onClick={() => setShowLogoutModal(true)}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors border border-white/30"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg">
          <nav className="py-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full text-left px-6 py-3 hover:bg-yellow-50 border-l-4 border-coop-yellow bg-yellow-50 font-medium text-gray-800"
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate('/transactions')}
              className="w-full text-left px-6 py-3 hover:bg-gray-50 border-l-4 border-transparent text-gray-600"
            >
              Transactions
            </button>
            <button
              onClick={() => navigate('/reports')}
              className="w-full text-left px-6 py-3 hover:bg-gray-50 border-l-4 border-transparent text-gray-600"
            >
              Reports
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Log Out?</h2>
              <div className="w-16 h-16 mx-auto my-4 border-2 border-gray-300 rounded-xl flex items-center justify-center">
                <svg className="w-8 h-8 text-coop-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </div>
              <p className="text-gray-600">Are you sure you want to log out?</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                Yes, log out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
