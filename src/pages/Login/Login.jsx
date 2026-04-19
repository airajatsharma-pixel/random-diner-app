import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Activity, Smartphone, UserPlus, LogIn } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // If user is already logged in, skip login page
  useEffect(() => {
    if (user) navigate('/pantry', { replace: true });
  }, [user, navigate]);

  useEffect(() => {
    document.title = 'Login | Pantry Diner';
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert('Check your email for the confirmation link!');
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate('/pantry');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="text-center mb-10 space-y-2">
        <h1 className="font-headline text-5xl sm:text-7xl font-black text-primary uppercase text-glow-primary neon-flicker">
          Pantry Diner
        </h1>
        <p className="font-label text-on-surface-variant text-sm tracking-[0.3em] uppercase opacity-80">
          {isSignUp ? 'New Player Detected' : 'Insert Coin to Continue'}
        </p>
      </div>

      <div className="login-card">
        <form onSubmit={handleSubmit} className="space-y-8">
          {error && (
            <div className="bg-error/10 border border-error/20 text-error text-[10px] uppercase font-bold tracking-widest p-4 rounded-xl text-center">
              {error}
            </div>
          )}
          <div className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant ml-1">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type="email" 
                  placeholder="player1@diner.com"
                  className="input-field"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
                  Password
                </label>
                <Link to="#" className="text-[10px] uppercase font-bold text-secondary hover:text-secondary-dim tracking-tighter transition-colors">
                  Forgot?
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="input-field"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full relative group"
          >
            <div className="absolute inset-0 bg-primary blur-md opacity-60 group-hover:opacity-100 transition-opacity rounded-full"></div>
            <div className={`relative w-full py-5 bg-primary text-on-primary font-headline text-xl font-bold uppercase tracking-widest rounded-full transition-transform active:scale-95 flex items-center justify-center gap-3 ${isLoading ? 'animate-pulse' : ''}`}>
              {isSignUp ? <UserPlus size={20} /> : <LogIn size={20} />}
              <span>{isLoading ? 'Processing...' : (isSignUp ? 'Join the Diner' : 'Enter the Diner')}</span>
            </div>
          </button>

          <div className="relative flex items-center justify-center py-2">
            <div className="absolute w-full border-t border-outline-variant/20"></div>
            <span className="relative px-4 bg-surface-container font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
              Or Equip
            </span>
          </div>

          <div className="flex gap-4">
            <button type="button" className="social-btn">
              <Activity size={20} className="text-primary" />
              <span>Google</span>
            </button>
            <button type="button" className="social-btn">
              <Smartphone size={20} className="text-white" />
              <span>Apple</span>
            </button>
          </div>
        </form>
      </div>

      <div className="mt-8 text-center">
        <p className="font-body text-sm text-on-surface-variant">
          {isSignUp ? 'Already a regular?' : 'New here?'} 
          <button 
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="ml-2 text-secondary font-bold hover:text-secondary-dim transition-colors"
          >
            {isSignUp ? 'Return Member' : 'Join the Diner'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
