import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, UtensilsCrossed, Dices, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

const NAV_ITEMS = [
  { to: '/pantry', label: 'Pantry', icon: <UtensilsCrossed size={22} /> },
  { to: '/spin',   label: 'Spin',   icon: <Dices size={22} /> },
  { to: '/cookbook', label: 'Cookbook', icon: <BookOpen size={22} /> },
];

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    navigate('/', { replace: true });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-surface font-body antialiased relative overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-xl shadow-[0_4px_20px_rgba(255,255,255,0.05)]">
        <div className="flex justify-between items-center w-full px-6 py-4">
          <Link to="/pantry">
            <h1 className="font-headline tracking-tighter uppercase text-2xl font-black text-pink-500 drop-shadow-[0_0_8px_rgba(255,0,127,0.6)]">
              Pantry Diner
            </h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map(item => (
              <Link
                key={item.to}
                to={item.to}
                className={`font-headline text-xs font-bold uppercase tracking-widest transition-colors ${
                  location.pathname === item.to
                    ? 'text-pink-500 drop-shadow-[0_0_6px_rgba(255,0,127,0.5)]'
                    : 'text-slate-400 hover:text-cyan-400'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2">
            {user && (
              <span className="hidden sm:block font-label text-[10px] uppercase tracking-widest text-slate-500 mr-2 truncate max-w-[140px]">
                {user.email}
              </span>
            )}
            {user && (
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 text-slate-400 hover:text-pink-400 transition-colors p-2 rounded-lg hover:bg-pink-500/10"
                aria-label="Sign Out"
                title="Sign Out"
              >
                <LogOut size={20} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 container mx-auto px-4 sm:px-6 py-8 pb-32">
        <div className="ambient-glow-top"></div>
        {children}
      </main>

      {/* Bottom Nav Bar (Mobile) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-end px-6 pb-6 bg-slate-900/90 backdrop-blur-2xl rounded-t-[3rem] border-t-4 border-slate-800 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] md:hidden">
        {NAV_ITEMS.map(item => (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center justify-center p-3 mb-2 rounded-full transition-all duration-150 ${
              location.pathname === item.to
                ? 'bg-pink-500 text-white shadow-[0_0_15px_rgba(255,0,127,0.8)]'
                : 'text-slate-500 hover:text-cyan-300'
            }`}
          >
            {item.icon}
            <span className="font-label text-[10px] font-bold uppercase tracking-widest mt-1">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
