import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';
import { useAlert } from '../../Context/AlertContext';
import AuthLayout from '../../Layouts/AuthLayout';

const Login: React.FC = () => {
  const [email, setEmail] = useState('admin@vanloka.com');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const { login, isLoading } = useAuth();
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
      showAlert('success', 'Welcome back!', 'Login Successful');
      navigate('/dashboard');
    } catch {
      showAlert('error', 'Invalid email or password', 'Login Failed');
    }
  };

  return (
    <AuthLayout>
      <h2 className="auth-title">Welcome Back</h2>
      <p className="auth-subtitle">Sign in to your admin account</p>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-input"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="admin@vanloka.com"
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="input-wrapper">
            <input
              type={showPass ? 'text' : 'password'}
              className="form-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            <button type="button" className="input-toggle" onClick={() => setShowPass(!showPass)}>
              {showPass ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
        </div>
        <button type="submit" className="btn btn--primary btn--full" disabled={isLoading}>
          {isLoading ? <span className="btn-spinner"></span> : null}
          {isLoading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;
