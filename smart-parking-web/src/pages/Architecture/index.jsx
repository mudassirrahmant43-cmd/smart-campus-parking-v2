import { motion } from 'framer-motion';
import { Layers, Smartphone, Server, Database, Wifi, Zap, ShieldCheck } from 'lucide-react';
import { Card, CardHeader } from '../../components/common/Card';

export default function Architecture() {
  const layers = [
    {
      id: 'presentation',
      title: '1. Presentation Layer',
      icon: Smartphone,
      color: 'text-brand-primary',
      borderColor: 'border-brand-primary',
      bgColor: 'bg-brand-primary/10',
      description: 'React, Vite, TailwindCSS. Handles UI, routing, and state.',
      nodes: ['Student Dashboard', 'Admin Console', 'Security Panel']
    },
    {
      id: 'application',
      title: '2. Application Layer',
      icon: Layers,
      color: 'text-brand-secondary',
      borderColor: 'border-brand-secondary',
      bgColor: 'bg-brand-secondary/10',
      description: 'Business logic, auth, booking engine, notification system.',
      nodes: ['Auth Engine', 'Allocation Engine', 'API Gateway']
    },
    {
      id: 'data',
      title: '3. Data Layer',
      icon: Database,
      color: 'text-emerald-400',
      borderColor: 'border-emerald-500',
      bgColor: 'bg-emerald-500/10',
      description: 'Persistence and real-time state for slots and users.',
      nodes: ['User DB', 'Reservations DB', 'Log Analytics']
    },
    {
      id: 'iot',
      title: '4. IoT & Hardware Layer',
      icon: Wifi,
      color: 'text-amber-400',
      borderColor: 'border-amber-500',
      bgColor: 'bg-amber-500/10',
      description: 'Physical sensors and access control hardware.',
      nodes: ['Slot Sensors', 'RFID Gates', 'CCTV']
    },
    {
      id: 'power',
      title: '5. Power Grid Layer',
      icon: Zap,
      color: 'text-rose-400',
      borderColor: 'border-rose-500',
      bgColor: 'bg-rose-500/10',
      description: 'Infrastructure power dependency and failovers.',
      nodes: ['Main Supply', 'UPS Array', 'Generators']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-brand-on-background mb-4">System Architecture</h1>
        <p className="text-brand-on-surface-variant max-w-2xl mx-auto">
          An interactive visualization of the SmartCampus Parking stack, demonstrating the flow of data from physical hardware up to the presentation UI.
        </p>
      </header>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative flex flex-col gap-6"
      >
        {/* Animated connecting line in background */}
        <div className="absolute left-[38px] top-8 bottom-8 w-1 bg-gradient-to-b from-brand-primary via-emerald-500 to-rose-500 opacity-20 rounded-full hidden md:block"></div>
        <motion.div 
          className="absolute left-[38px] top-8 bottom-8 w-1 bg-gradient-to-b from-brand-primary via-emerald-500 to-rose-500 rounded-full hidden md:block origin-top"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        ></motion.div>

        {layers.map((layer, index) => (
          <motion.div key={layer.id} variants={itemVariants} className="relative flex flex-col md:flex-row gap-6 items-start">
            
            {/* Connection Node */}
            <div className={`hidden md:flex w-20 justify-center relative z-10 pt-6`}>
              <div className={`w-8 h-8 rounded-full ${layer.bgColor} border-2 ${layer.borderColor} flex items-center justify-center glow-primary`}>
                <div className={`w-3 h-3 rounded-full ${layer.bgColor.replace('/10', '')}`}></div>
              </div>
            </div>

            <Card className="flex-1 w-full border-t border-white/10 hover:bg-white/5 transition-colors group">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg ${layer.bgColor} ${layer.color}`}>
                      <layer.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold">{layer.title}</h3>
                  </div>
                  <p className="text-brand-on-surface-variant text-sm mb-4">{layer.description}</p>
                </div>
                
                <div className="flex-1">
                  <div className="grid grid-cols-2 gap-2">
                    {layer.nodes.map((node, i) => (
                      <div key={i} className="bg-brand-background/50 border border-white/5 rounded px-3 py-2 text-xs font-mono text-center group-hover:border-white/20 transition-colors">
                        {node}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
