import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { LogIn, Mail, Lock } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (res.ok) {
        const user = await res.json();
        login(user);
        navigate('/');
      } else {
        setError('The email or password you entered is incorrect.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col lg:flex-row items-center justify-center p-4 lg:p-20 gap-10 lg:gap-20">
      {/* Left Side: Branding */}
      <div className="max-w-[500px] text-center lg:text-left">
        <h1 className="text-brand text-6xl font-bold mb-4">corpnet</h1>
        <p className="text-2xl text-gray-800 leading-tight">
          CorpNet helps you connect and share with the people in your organization.
        </p>
      </div>

      {/* Right Side: Login Form */}
      <div className="max-w-[400px] w-full">
        <div className="bg-white rounded-lg shadow-xl p-4 border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                {error}
              </div>
            )}
            <input
              type="email"
              required
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-1 focus:ring-brand focus:border-brand outline-none text-lg"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              required
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-1 focus:ring-brand focus:border-brand outline-none text-lg"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="submit"
              className="w-full bg-brand hover:bg-brand-dark text-white font-bold py-3 rounded-lg text-xl transition-colors"
            >
              Log In
            </button>
            <div className="text-center">
              <a href="#" className="text-brand text-sm hover:underline">Forgotten password?</a>
            </div>
            <div className="border-t border-gray-200 my-4"></div>
            <div className="text-center">
              <Link
                to="/register"
                className="inline-block bg-[#42b72a] hover:bg-[#36a420] text-white font-bold px-6 py-3 rounded-lg text-lg transition-colors"
              >
                Create new account
              </Link>
            </div>
          </form>
        </div>
        <p className="text-sm text-gray-700 mt-6 text-center">
          <span className="font-bold">Create a Page</span> for a celebrity, brand or business.
        </p>
        
        <div className="mt-8 bg-blue-50 p-4 rounded-xl border border-blue-100">
          <p className="text-xs text-blue-700 font-bold mb-2 uppercase tracking-wider">Demo Credentials:</p>
          <div className="grid grid-cols-2 gap-4 text-xs text-blue-600">
            <div>
              <p className="font-bold">Admin:</p>
              <p>admin@gmail.com / 123456@</p>
            </div>
            <div>
              <p className="font-bold">User:</p>
              <p>user@gmail.com / 123456</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
