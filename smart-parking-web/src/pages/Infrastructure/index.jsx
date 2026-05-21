import { useInfrastructure } from '../../context/InfrastructureContext';
import { Card, CardHeader } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Battery, Zap, AlertTriangle, Server, Network, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Infrastructure() {
  const { infrastructure, isPowerFailureMode, simulatePowerFailure, resolvePowerFailure } = useInfrastructure();
  
  const { powerGrid, ups, generators, servers, network } = infrastructure;

  return (
    <div className="space-y-6 pb-10">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-on-background">Infrastructure & Power Grid</h1>
          <p className="text-brand-on-surface-variant">Real-time monitoring of critical campus systems.</p>
        </div>
        
        <div className="flex items-center gap-3">
          {isPowerFailureMode ? (
            <button onClick={resolvePowerFailure} className="px-4 py-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 rounded font-medium hover:bg-emerald-500/30">
              Restore Main Power
            </button>
          ) : (
            <button onClick={simulatePowerFailure} className="px-4 py-2 bg-rose-500/20 text-rose-400 border border-rose-500/50 rounded font-medium hover:bg-rose-500/30 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Simulate Power Failure
            </button>
          )}
        </div>
      </header>

      <AnimatePresence>
        {isPowerFailureMode && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="p-4 bg-rose-500/10 border border-rose-500/50 rounded-xl mb-6 flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-rose-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-rose-500">CRITICAL: MAIN POWER GRID FAILURE DETECTED</h3>
                <p className="text-sm text-brand-on-surface-variant mt-1">
                  The campus main power supply is offline. Emergency protocols initiated. 
                  UPS systems are active and carrying the load. Backup generators are spinning up.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Power Grid Status */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className={isPowerFailureMode ? "border-rose-500/50 shadow-[0_0_20px_rgba(244,63,94,0.1)]" : "border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.05)]"}>
            <CardHeader title="Main Power Grid" icon={Zap} action={
              isPowerFailureMode ? <Badge variant="error" pulse>OFFLINE</Badge> : <Badge variant="success" pulse>ONLINE</Badge>
            } />
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-brand-on-surface-variant">Voltage</span>
                <span className={`font-mono font-bold ${isPowerFailureMode ? 'text-rose-500' : 'text-emerald-400'}`}>{powerGrid.voltage}V</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-brand-on-surface-variant">Current Load</span>
                <span className="font-mono font-bold">{powerGrid.currentLoad}</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* UPS Status */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className={ups.status === 'active' ? "border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.1)]" : ""}>
            <CardHeader title="UPS Battery Array" icon={Battery} action={
              <Badge variant={ups.status === 'active' ? 'warning' : 'info'} pulse={ups.status === 'active'}>
                {ups.status.toUpperCase()}
              </Badge>
            } />
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-brand-on-surface-variant">Charge Level</span>
                  <span className="font-mono">{ups.batteryLevel}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div className={`h-2 rounded-full transition-all duration-1000 ${ups.batteryLevel < 20 ? 'bg-rose-500' : ups.batteryLevel < 50 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${ups.batteryLevel}%` }}></div>
                </div>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-brand-on-surface-variant">Est. Runtime</span>
                <span className="font-mono font-bold text-amber-400">{ups.estimatedRuntime}</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Generators */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card>
            <CardHeader title="Backup Generators" icon={Zap} />
            <div className="space-y-3">
              {generators.map((gen, idx) => (
                <div key={idx} className="bg-white/5 p-3 rounded border border-white/5 flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold">{gen.id}</span>
                    <Badge variant={gen.status === 'active' ? 'success' : gen.status === 'starting' ? 'warning' : 'default'} pulse={gen.status !== 'standby'}>
                      {gen.status.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-brand-on-surface-variant text-xs">Fuel: {gen.fuelLevel}</span>
                    <span className="text-brand-on-surface-variant text-xs">Test: {gen.lastTest}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
        
        {/* Servers */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <CardHeader title="Core Servers" icon={Server} action={<Badge variant="success">HEALTHY</Badge>} />
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-brand-on-surface-variant">CPU Usage</span>
                <span className="font-mono">{servers.cpuUsage}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-brand-on-surface-variant">Memory</span>
                <span className="font-mono">{servers.memoryUsage}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-brand-on-surface-variant">Uptime</span>
                <span className="font-mono">{servers.uptime}</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Network */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card>
            <CardHeader title="Network Nodes" icon={Network} action={<Badge variant="info">OPTIMAL</Badge>} />
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-brand-on-surface-variant">Latency</span>
                <span className="font-mono text-emerald-400">{network.latency}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-brand-on-surface-variant">Active Sensors</span>
                <span className="font-mono">{network.activeNodes}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-brand-on-surface-variant">Offline Nodes</span>
                <span className="font-mono text-emerald-400">{network.offlineNodes}</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
