import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Smartphone, Database, Wifi, Scan, DoorOpen, Car } from 'lucide-react';

export default function Workflow() {
  const [activeFlow, setActiveFlow] = useState('booking');

  const flows = {
    booking: {
      title: "Reservation Flow",
      description: "How a user books a parking slot in real-time.",
      steps: [
        { icon: Smartphone, label: "1. User Selects Slot", desc: "User picks available slot from interactive map." },
        { icon: Wifi, label: "2. API Request", desc: "Client sends reservation intent to Allocation Engine." },
        { icon: Database, label: "3. State Lock", desc: "Database locks the slot temporarily." },
        { icon: Smartphone, label: "4. QR Generated", desc: "Reservation confirmed and QR code issued to user." }
      ]
    },
    entry: {
      title: "Entry Verification Flow",
      description: "How the physical gate processes an arriving vehicle.",
      steps: [
        { icon: Car, label: "1. Vehicle Arrives", desc: "Sensors detect vehicle presence at North Gate." },
        { icon: Scan, label: "2. RFID / QR Scan", desc: "Scanner reads user credentials." },
        { icon: Database, label: "3. Verification", desc: "System checks active reservations and DB." },
        { icon: DoorOpen, label: "4. Gate Opens", desc: "Access granted, slot marked as occupied." }
      ]
    }
  };

  const currentFlow = flows[activeFlow];

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-brand-on-background mb-4">System Workflows</h1>
        <p className="text-brand-on-surface-variant max-w-2xl mx-auto">
          Step-by-step visualizations of critical operations in the SmartCampus Parking platform.
        </p>
      </header>

      <div className="flex justify-center gap-4 mb-12">
        <button 
          onClick={() => setActiveFlow('booking')}
          className={`px-6 py-2 rounded-full font-medium transition-all ${activeFlow === 'booking' ? 'bg-brand-primary text-brand-on-primary shadow-[0_0_15px_rgba(0,229,255,0.4)]' : 'bg-white/5 text-brand-on-surface-variant hover:bg-white/10'}`}
        >
          Reservation Flow
        </button>
        <button 
          onClick={() => setActiveFlow('entry')}
          className={`px-6 py-2 rounded-full font-medium transition-all ${activeFlow === 'entry' ? 'bg-emerald-500 text-emerald-950 shadow-[0_0_15px_rgba(16,185,129,0.4)]' : 'bg-white/5 text-brand-on-surface-variant hover:bg-white/10'}`}
        >
          Gate Entry Flow
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeFlow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="p-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold mb-2">{currentFlow.title}</h2>
              <p className="text-brand-on-surface-variant">{currentFlow.description}</p>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center relative">
              {/* Connecting line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 -z-10 hidden md:block rounded-full"></div>
              
              <div className="absolute top-1/2 left-0 h-1 bg-brand-primary -z-10 hidden md:block rounded-full origin-left"
                   style={{ animation: 'flowProgress 4s ease-in-out infinite' }}></div>

              <style>{`
                @keyframes flowProgress {
                  0% { width: 0%; opacity: 1; }
                  80% { width: 100%; opacity: 1; }
                  100% { width: 100%; opacity: 0; }
                }
              `}</style>

              {currentFlow.steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center max-w-[200px] text-center mb-8 md:mb-0 relative bg-brand-surface-container-high/80 p-4 rounded-xl border border-white/5">
                  <div className="w-16 h-16 rounded-full bg-brand-background border-2 border-brand-primary flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,229,255,0.2)]">
                    <step.icon className="w-8 h-8 text-brand-primary" />
                  </div>
                  <h4 className="font-bold text-sm mb-2">{step.label}</h4>
                  <p className="text-xs text-brand-on-surface-variant">{step.desc}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
