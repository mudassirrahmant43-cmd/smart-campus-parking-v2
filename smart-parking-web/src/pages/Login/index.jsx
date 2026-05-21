import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Shield, Fingerprint, QrCode, Lock } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login({ email, password });
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  const roles = [
    { id: 'student', label: 'Student', icon: Fingerprint, email: 'student1@smartcampus.edu' },
    { id: 'faculty', label: 'Faculty', icon: Lock, email: 'faculty1@smartcampus.edu' },
    { id: 'security', label: 'Security', icon: Shield, email: 'security1@smartcampus.edu' },
    { id: 'admin', label: 'Admin', icon: QrCode, email: 'admin@smartcampus.edu' },
  ];

  const quickFill = (roleEmail) => {
    setEmail(roleEmail);
    setPassword('password123');
  };

  return (
    <div className="min-h-screen bg-brand-background flex items-center justify-center p-4 relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary to-brand-secondary"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel w-full max-w-md p-8 rounded-xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-brand-primary-container"></div>
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-brand-on-background mb-2">Secure Gateway</h2>
          <p className="text-brand-on-surface-variant text-sm">Authenticate to access SmartCampus Parking</p>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded-lg text-sm mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brand-on-surface mb-1">Campus Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@smartcampus.edu"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-brand-on-background focus:outline-none focus:border-brand-primary transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-on-surface mb-1">Secure Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-brand-on-background focus:outline-none focus:border-brand-primary transition-colors"
                required
              />
              <p className="text-[10px] text-brand-on-surface-variant mt-1.5 opacity-60">
                Tip: Use <span className="text-brand-primary">password123</span> for default campus accounts.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-semibold text-brand-on-surface-variant uppercase tracking-wider">Quick Select Role</label>
            <div className="grid grid-cols-4 gap-2">
              {roles.map(role => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => quickFill(role.email)}
                  title={`Quick-fill as ${role.label}`}
                  className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${
                    email === role.email 
                      ? 'border-brand-primary bg-brand-primary/10 text-brand-primary' 
                      : 'border-white/10 hover:border-white/30 text-brand-on-surface-variant'
                  }`}
                >
                  <role.icon className="w-5 h-5 mb-1" />
                  <span className="text-[10px] font-medium">{role.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/10">
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-md bg-brand-primary-container text-brand-on-primary-container font-bold flex items-center justify-center gap-2 hover:opacity-90 glow-primary transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <span className="animate-pulse">Authenticating...</span>
              ) : (
                <>Authorize Access <Lock className="w-4 h-4" /></>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
