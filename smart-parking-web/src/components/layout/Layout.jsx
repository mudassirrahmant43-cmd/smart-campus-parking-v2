import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Map, 
  ShieldAlert, 
  Settings, 
  LogOut, 
  Activity, 
  Network,
  Cpu,
  Video
} from 'lucide-react';

export const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['Student', 'Faculty'] },
    { name: 'Parking Map', path: '/map', icon: Map, roles: ['Student', 'Faculty', 'Admin', 'Security'] },
    { name: 'Camera Ops', path: '/monitoring', icon: Video, roles: ['Admin', 'Security'] },
    { name: 'Admin Console', path: '/admin', icon: Settings, roles: ['Admin'] },
    { name: 'Security Ops', path: '/security', icon: ShieldAlert, roles: ['Admin', 'Security'] },
    { name: 'Infrastructure', path: '/infrastructure', icon: Activity, roles: ['Admin'] },
    { name: 'Architecture', path: '/architecture', icon: Network, roles: ['Student', 'Faculty', 'Admin', 'Security'] },
    { name: 'Workflows', path: '/workflow', icon: Cpu, roles: ['Student', 'Faculty', 'Admin', 'Security'] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(user?.role));

  return (
    <div className="min-h-screen bg-brand-background text-brand-on-background flex overflow-hidden">
      {/* Sidebar Desktop */}
      <aside className="w-64 glass-panel hidden md:flex flex-col flex-shrink-0 z-20">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <span className="text-xl font-bold text-brand-primary tracking-tight">Smart<span className="text-brand-on-surface">Campus</span></span>
        </div>
        
        <div className="p-4 flex-1 overflow-y-auto space-y-2">
          {filteredNavItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 ${
                  isActive 
                    ? 'bg-brand-primary/10 text-brand-primary-container border border-brand-primary/20 glow-primary' 
                    : 'text-brand-on-surface hover:bg-white/5 hover:text-brand-primary'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.name}</span>
            </NavLink>
          ))}
        </div>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-4 py-3 mb-2 rounded-md bg-white/5">
            <div className="w-8 h-8 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary font-bold">
              {user?.fullName?.charAt(0)}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold truncate w-32">{user?.fullName}</span>
              <span className="text-xs text-brand-on-surface-variant capitalize">{user?.role}</span>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-brand-error hover:bg-brand-error/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header Mobile */}
        <header className="h-16 glass-panel md:hidden flex items-center justify-between px-4 z-20">
          <span className="text-xl font-bold text-brand-primary tracking-tight">Smart<span className="text-brand-on-surface">Campus</span></span>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-brand-on-surface hover:text-brand-primary focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </header>

        {/* Main Scrollable Area */}
        <main className="flex-1 overflow-y-auto relative p-4 md:p-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute right-0 top-0 bottom-0 w-64 glass-panel flex flex-col">
            <div className="p-4 flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-brand-on-surface p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-4 flex-1 space-y-2">
              {filteredNavItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 ${
                      isActive 
                        ? 'bg-brand-primary/10 text-brand-primary-container border border-brand-primary/20' 
                        : 'text-brand-on-surface hover:bg-white/5'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
