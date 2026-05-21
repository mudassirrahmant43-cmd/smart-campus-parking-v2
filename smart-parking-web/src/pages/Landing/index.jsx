import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, Activity } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-brand-background text-brand-on-background flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary-container rounded-full blur-[120px] opacity-10"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-secondary-container rounded-full blur-[120px] opacity-10"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center max-w-4xl px-4"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Smart<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary-container to-brand-secondary-container">Campus</span> Parking
        </h1>
        <p className="text-lg md:text-xl text-brand-on-surface-variant mb-12 max-w-2xl mx-auto">
          Next-generation IoT parking management. Real-time slot allocation, power grid integration, and secure access control.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button 
            onClick={() => navigate('/login')}
            className="w-full sm:w-auto px-8 py-4 rounded-md bg-brand-primary-container text-brand-on-primary-container font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity glow-primary"
          >
            Access System <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-lg"
          >
            <Zap className="w-8 h-8 text-brand-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Real-Time IoT</h3>
            <p className="text-sm text-brand-on-surface-variant">Live sensor updates with millisecond latency for accurate slot tracking.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-lg"
          >
            <ShieldCheck className="w-8 h-8 text-brand-secondary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Secure Access</h3>
            <p className="text-sm text-brand-on-surface-variant">Role-based authentication via university LMS, QR, and RFID gates.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-lg"
          >
            <Activity className="w-8 h-8 text-brand-tertiary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Grid Connected</h3>
            <p className="text-sm text-brand-on-surface-variant">Fully integrated with campus power grid and backup generators.</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
