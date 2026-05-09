import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Users, Settings as SettingsIcon, Package, LogOut, Moon, Sun, Menu, X, ChevronUp, User, Shield } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('fluxinvoice_theme') === 'dark' || 
           (!localStorage.getItem('fluxinvoice_theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  // Load user profile from localStorage (falls back to defaults)
  const [userProfile] = useState(() => {
    const saved = localStorage.getItem('fluxinvoice_user_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Admin User',
      email: 'admin@fluxinvoice.com',
      role: 'Administrator',
      avatarUrl: null,
    };
  });

  const userInitials = userProfile.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('fluxinvoice_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('fluxinvoice_theme', 'light');
    }
  }, [isDark]);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Invoices', path: '/invoices', icon: FileText },
    { name: 'Clients', path: '/clients', icon: Users },
    { name: 'Products', path: '/products', icon: Package },
    { name: 'Settings', path: '/settings', icon: SettingsIcon },
  ];

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-200">
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6 dark:text-white" /> : <Menu className="w-6 h-6 dark:text-white" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-brand">
            FluxInvoice
          </h1>
          <button onClick={toggleTheme} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || 
                            (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-brand-teal/10 text-brand-teal dark:bg-brand-teal/20 dark:text-brand-teal shadow-sm' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-brand-card dark:hover:text-gray-100'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'stroke-2' : 'stroke-[1.5]'}`} />
                <span className={`font-medium ${isActive ? 'font-semibold' : ''}`}>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile Section */}
        <div className="relative p-4 border-t border-gray-200 dark:border-gray-700" ref={profileRef}>
          {/* Profile Dropdown (opens upward) */}
          <div className={`absolute bottom-full left-3 right-3 mb-2 transition-all duration-200 origin-bottom ${
            isProfileOpen 
              ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
              : 'opacity-0 scale-95 translate-y-2 pointer-events-none'
          }`}>
            <div className="bg-white dark:bg-gray-700 rounded-xl shadow-xl border border-gray-200 dark:border-gray-600 overflow-hidden backdrop-blur-xl">
              {/* Profile Header in Dropdown */}
              <div className="px-4 py-3 bg-gradient-to-r from-brand-teal/10 to-brand-orange/10 dark:from-brand-teal/20 dark:to-brand-orange/20 border-b border-gray-100 dark:border-gray-600">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{userProfile.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{userProfile.email}</p>
              </div>
              
              {/* Dropdown Menu Items */}
              <div className="py-1">
                <button
                  onClick={() => { navigate('/settings'); setIsProfileOpen(false); setIsMobileMenuOpen(false); }}
                  className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600/50 transition-colors gap-3"
                >
                  <User className="w-4 h-4 text-brand-teal" />
                  <span>Edit Profile</span>
                </button>
                <button
                  onClick={() => { navigate('/settings'); setIsProfileOpen(false); setIsMobileMenuOpen(false); }}
                  className="flex items-center w-full px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600/50 transition-colors gap-3"
                >
                  <Shield className="w-4 h-4 text-brand-teal" />
                  <span>Account Settings</span>
                </button>
              </div>

              {/* Logout in Dropdown */}
              <div className="border-t border-gray-100 dark:border-gray-600 py-1">
                <button
                  onClick={() => { navigate('/login'); setIsProfileOpen(false); }}
                  className="flex items-center w-full px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors gap-3"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Profile Trigger Button */}
          <button 
            id="user-profile-button"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className={`flex items-center w-full gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
              isProfileOpen 
                ? 'bg-gray-100 dark:bg-gray-700' 
                : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
            }`}
          >
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-teal to-brand-orange flex items-center justify-center shadow-md ring-2 ring-white dark:ring-gray-800 transition-shadow group-hover:shadow-lg">
                {userProfile.avatarUrl ? (
                  <img src={userProfile.avatarUrl} alt={userProfile.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span className="text-xs font-bold text-white tracking-wide">{userInitials}</span>
                )}
              </div>
              {/* Online indicator */}
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-gray-800 rounded-full"></span>
            </div>
            
            {/* Name & Role */}
            <div className="flex-1 text-left min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{userProfile.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{userProfile.role}</p>
            </div>

            {/* Chevron */}
            <ChevronUp className={`w-4 h-4 text-gray-400 dark:text-gray-500 transition-transform duration-200 flex-shrink-0 ${
              isProfileOpen ? 'rotate-0' : 'rotate-180'
            }`} />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gray-50/50 dark:bg-gray-900 w-full">
        <div className="p-4 lg:p-8 mt-14 lg:mt-0 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
