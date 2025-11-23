import React, { useState } from 'react';
import { Menu, X, Globe, User, LogOut, ChevronDown, Calendar, Settings } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleAuth = (view: 'login' | 'signup') => {
    setAuthView(view);
    setShowAuthModal(true);
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    await signOut();
    setIsProfileOpen(false);
    navigate('/');
  };

  const displayName = profile?.full_name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User';
  const avatarUrl = profile?.avatar_url || user?.user_metadata?.avatar_url;

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <div className="w-8 h-8 rounded-lg bg-nepal-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="font-sans font-bold text-xl tracking-tight text-nepal-primary">
                Nepal<span className="text-nepal-secondary">Connect</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-600 hover:text-nepal-primary font-medium transition-colors">Home</Link>
              <Link to="/communities" className="text-gray-600 hover:text-nepal-primary font-medium transition-colors">Communities</Link>
              <Link to="/events" className="text-gray-600 hover:text-nepal-primary font-medium transition-colors">Events</Link>
              <Link to="/business" className="text-gray-600 hover:text-nepal-primary font-medium transition-colors">Businesses</Link>
              {user && <Link to="/dashboard" className="text-gray-600 hover:text-nepal-primary font-medium transition-colors">Dashboard</Link>}
            </div>

            {/* Desktop Right Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="p-2 text-gray-500 hover:text-nepal-primary transition-colors">
                <Globe className="w-5 h-5" />
              </button>

              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 hover:bg-gray-50 p-1.5 rounded-full pr-3 transition-colors border border-transparent hover:border-gray-100"
                  >
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="Avatar" className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-nepal-secondary/10 text-nepal-secondary flex items-center justify-center">
                        <User className="w-5 h-5" />
                      </div>
                    )}
                    <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate">{displayName}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>

                  {/* Profile Dropdown */}
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-fade-in-up">
                      <div className="px-4 py-2 border-b border-gray-50">
                        <p className="text-xs text-gray-400 uppercase font-semibold">Signed in as</p>
                        <p className="text-sm font-bold text-gray-900 truncate">{user.email}</p>
                      </div>
                      <Link to="/dashboard" onClick={() => setIsProfileOpen(false)} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nepal-primary">
                        <User className="w-4 h-4 mr-2" /> My Profile
                      </Link>
                      <Link to="/events" onClick={() => setIsProfileOpen(false)} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nepal-primary">
                        <Calendar className="w-4 h-4 mr-2" /> My Events
                      </Link>
                      <Link to="/settings" onClick={() => setIsProfileOpen(false)} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nepal-primary">
                        <Settings className="w-4 h-4 mr-2" /> Settings
                      </Link>
                      <div className="border-t border-gray-50 mt-1 pt-1">
                        <button 
                          onClick={handleLogout}
                          className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <LogOut className="w-4 h-4 mr-2" /> Log Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <button 
                    onClick={() => handleAuth('login')}
                    className="px-5 py-2 text-nepal-primary font-medium hover:bg-nepal-primary/5 rounded-full transition-colors"
                  >
                    Log In
                  </button>
                  <button 
                    onClick={() => handleAuth('signup')}
                    className="px-5 py-2 bg-nepal-primary text-white font-medium rounded-full shadow-md hover:bg-nepal-primary/90 transition-all transform hover:scale-105"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl z-40">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Home</Link>
              <Link to="/communities" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Communities</Link>
              <Link to="/events" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Events</Link>
              <Link to="/business" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Business</Link>
              
              <div className="pt-4 flex flex-col gap-3 px-3 mt-4 border-t border-gray-100">
                {user ? (
                   <>
                     <div className="flex items-center gap-3 px-2 py-2 mb-2">
                        {avatarUrl ? (
                          <img src={avatarUrl} alt="Avatar" className="w-10 h-10 rounded-full" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-nepal-secondary/10 flex items-center justify-center text-nepal-secondary">
                             <User className="w-6 h-6" />
                          </div>
                        )}
                        <div>
                           <p className="font-bold text-gray-900">{displayName}</p>
                           <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                     </div>
                     <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="w-full text-center py-2 bg-gray-100 rounded-xl font-medium">Dashboard</Link>
                     <button onClick={handleLogout} className="w-full text-center py-2 text-red-600 border border-red-100 rounded-xl font-medium">Log Out</button>
                   </>
                ) : (
                  <>
                    <button onClick={() => handleAuth('login')} className="w-full text-center py-2.5 text-nepal-primary font-bold border-2 border-nepal-primary/20 rounded-xl hover:bg-nepal-primary/5">
                      Log In
                    </button>
                    <button onClick={() => handleAuth('signup')} className="w-full text-center py-2.5 bg-nepal-primary text-white font-bold rounded-xl shadow-md">
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
        defaultView={authView}
      />
    </>
  );
};

export default Navbar;