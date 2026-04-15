import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { user, loading, signIn, signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [mode, setMode] = useState('signIn');
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');

    const action = mode === 'signUp' ? signUp : signIn;
    const { error } = await action(email, password);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    navigate(from, { replace: true });
  };

  if (loading) {
    return (
      <div className="page-header">Loading authentication...</div>
    );
  }

  if (user) {
    return (
      <div className="card">
        <h1 className="page-header">Welcome back</h1>
        <p className="text-gray-700">You are signed in as <strong>{user.email}</strong>.</p>
        <p className="text-gray-600 mt-3">Go to your dashboard or submit your own stats.</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex justify-center mb-6">
        <img src="/logo.png" alt="King of Swing Logo" className="w-20 md:w-30" />
      </div>
      <h1 className="page-header">Sign in to King of Swing</h1>
      <div className="card">
        <div className="mb-6 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMode('signIn')}
            className={`px-4 py-2 rounded-lg ${mode === 'signIn' ? 'bg-golf-green text-white' : 'bg-gray-100 text-gray-700'}`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('signUp')}
            className={`px-4 py-2 rounded-lg ${mode === 'signUp' ? 'bg-golf-green text-white' : 'bg-gray-100 text-gray-700'}`}
          >
            Register
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
              placeholder="Enter your password"
            />
          </div>

          {errorMessage && (
            <div className="text-red-700 bg-red-100 border border-red-200 rounded-lg p-3">{errorMessage}</div>
          )}

          <button type="submit" className="btn-primary w-full">
            {mode === 'signUp' ? 'Create account' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
