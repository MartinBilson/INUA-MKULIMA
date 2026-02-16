import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'username' | 'password'>('username');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleContinue = () => {
    if (step === 'username' && username) {
      setStep('password');
    } else if (step === 'password' && password) {
      // Store user session
      sessionStorage.setItem('user', JSON.stringify({ 
        username, 
        name: 'KIMATHI',
        walletBalance: 2400 
      }));
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-50 to-green-100 relative overflow-hidden">
        <div className="absolute top-8 left-8 z-10">
          <div className="bg-white p-3 rounded-lg shadow-md">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-coop-green rounded flex items-center justify-center">
                <div className="grid grid-cols-2 gap-0.5">
                  <div className="w-3 h-3 border-2 border-white rounded-sm"></div>
                  <div className="w-3 h-3 border-2 border-white rounded-sm"></div>
                  <div className="w-3 h-3 border-2 border-white rounded-sm"></div>
                  <div className="w-3 h-3 border-2 border-white rounded-sm"></div>
                </div>
              </div>
              <span className="text-xl font-bold text-coop-green">BANK</span>
            </div>
          </div>
        </div>

        {/* Decorative leaves */}
        <div className="absolute top-20 right-20 w-12 h-12">
          <div className="w-8 h-12 bg-green-500 rounded-full transform -rotate-12"></div>
        </div>
        <div className="absolute top-32 right-32 w-10 h-10">
          <div className="w-6 h-10 bg-green-600 rounded-full transform rotate-45"></div>
        </div>
        <div className="absolute top-40 right-16 w-8 h-8">
          <div className="w-5 h-8 bg-green-400 rounded-full transform -rotate-45"></div>
        </div>

        {/* Main Image Placeholder */}
        <div className="flex items-center justify-center w-full p-12">
          <div className="relative">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-white rounded-t-full shadow-2xl"></div>
            <div className="relative z-10 text-center">
              <div className="w-80 h-96 bg-gradient-to-b from-blue-100 to-amber-50 rounded-lg flex items-center justify-center text-gray-400 text-sm">
                Farmer with phone<br/>in field
              </div>
            </div>
            
            {/* Government Badge */}
            <div className="absolute bottom-8 right-0 bg-white rounded-lg shadow-lg p-4 z-20">
              <div className="w-20 h-20 flex items-center justify-center">
                <div className="text-xs text-center">
                  <div className="w-16 h-16 border-4 border-green-600 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold">GOVT<br/>SEAL</span>
                  </div>
                  <p className="mt-1 text-gray-600 font-semibold text-xs">Growing together</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Decorative leaves - top right */}
            <div className="flex justify-end mb-4 gap-2">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className="w-6 h-10 bg-green-500 rounded-full transform"
                  style={{ 
                    rotate: `${i * 15 - 30}deg`,
                    opacity: 0.7 + i * 0.05 
                  }}
                ></div>
              ))}
            </div>

            <div className="mb-8">
              <p className="text-gray-500 text-sm mb-2">WELCOME TO</p>
              <h1 className="text-3xl font-bold text-green-600 mb-1">
                Inua Mkulima -
              </h1>
              <h2 className="text-3xl font-bold text-green-600">
                Subsidy Program
              </h2>
            </div>

            {step === 'username' ? (
              <div>
                <p className="text-gray-600 mb-6">Enter your username to continue</p>
                <div className="mb-6">
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="POS53110"
                    className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-coop-yellow focus:outline-none transition-colors"
                    onKeyPress={(e) => e.key === 'Enter' && handleContinue()}
                  />
                </div>
                <button
                  onClick={handleContinue}
                  disabled={!username}
                  className="w-full bg-coop-yellow hover:bg-yellow-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  Continue
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            ) : (
              <div>
                <p className="text-gray-600 mb-6">Enter your password to continue</p>
                <div className="mb-6">
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="xxxxxxxx"
                      className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-coop-yellow focus:outline-none transition-colors pr-12"
                      onKeyPress={(e) => e.key === 'Enter' && handleContinue()}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
                <button
                  onClick={handleContinue}
                  disabled={!password}
                  className="w-full bg-coop-yellow hover:bg-yellow-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  Sign in
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
