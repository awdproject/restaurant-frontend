import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    
    // ENHANCED TOKEN CHECK - ADDED
    if (!userInfo) {
      alert('Please login to access dashboard');
      navigate('/login');
      return;
    }

    try {
      const userData = JSON.parse(userInfo);
      if (!userData.token) {
        alert('Invalid token. Please login again.');
        localStorage.removeItem('userInfo');
        navigate('/login');
        return;
      }
      setUser(userData);
    } catch (error) {
      console.error('Error parsing user data:', error);
      localStorage.removeItem('userInfo');
      navigate('/login');
    } finally {
      setLoading(false);
    }
    // ENHANCED CHECK END
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    alert('Logged out successfully!');
    navigate('/');
  };

  // IMPROVED LOADING STATE - ADDED
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg">Checking authentication...</p>
          <p className="text-sm text-gray-500">Please wait while we verify your session</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-4">You need to login to access this page</p>
          <button 
            onClick={() => navigate('/login')}
            className="bg-amber-500 text-white px-6 py-2 rounded-lg hover:bg-amber-600 transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user.name}!</p>
            </div>
            <button 
              onClick={handleLogout}
              className="bg-red-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-600 transition-colors duration-300"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Message */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            🎉 Welcome to Your Dashboard!
          </h2>
          <p className="text-gray-600">
            You have successfully connected your frontend with backend. 
            Your authentication is working perfectly!
          </p>
        </div>

        {/* User Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-amber-500 text-xl">👤</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">User Name</p>
                <p className="text-lg font-bold text-gray-900">{user.name}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-amber-500 text-xl">📧</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-lg font-bold text-gray-900">{user.email}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-amber-500 text-xl">🔐</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="text-lg font-bold text-green-600">Authenticated</p>
              </div>
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl shadow-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">✅ Connection Successful!</h2>
          <p className="text-xl mb-6">
            Your React Frontend is now connected with Express Backend
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div>
              <h3 className="font-bold mb-2">Frontend:</h3>
              <ul className="list-disc list-inside">
                <li>React Application</li>
                <li>Tailwind CSS</li>
                <li>Port: 5173</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2">Backend:</h3>
              <ul className="list-disc list-inside">
                <li>Express.js Server</li>
                <li>MongoDB Database</li>
                <li>Port: 5000</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;