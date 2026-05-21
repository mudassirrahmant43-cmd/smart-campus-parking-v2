import { Card, CardHeader } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { OccupancyChart } from '../../components/charts/OccupancyChart';
import { Activity, Users, Car, Zap, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Admin() {
  return (
    <div className="space-y-6">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-on-background tracking-tight">Admin Console</h1>
          <p className="text-brand-on-surface-variant">System-wide monitoring and analytics.</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="success" pulse>System Healthy</Badge>
          <Badge variant="info">IoT Sync Active</Badge>
        </div>
      </header>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-brand-primary/10 rounded-lg text-brand-primary">
                <Car className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-brand-on-surface-variant">Total Occupancy</p>
                <h3 className="text-2xl font-bold text-brand-on-surface">82%</h3>
              </div>
            </div>
          </Card>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-brand-secondary/10 rounded-lg text-brand-secondary">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-brand-on-surface-variant">Active Reservations</p>
                <h3 className="text-2xl font-bold text-brand-on-surface">145</h3>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-brand-on-surface-variant">Grid Load</p>
                <h3 className="text-2xl font-bold text-brand-on-surface">68%</h3>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}>
          <Card>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-rose-500/10 rounded-lg text-rose-500">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-brand-on-surface-variant">Security Alerts</p>
                <h3 className="text-2xl font-bold text-brand-on-surface">2</h3>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader title="Traffic Analytics" icon={Activity} />
            <OccupancyChart />
          </Card>
        </motion.div>

        {/* Live Event Stream */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Card className="h-full">
            <CardHeader title="Live Events" />
            <div className="space-y-4">
              {[
                { time: "Just now", event: "Gate North opened", type: "info" },
                { time: "2 min ago", event: "Unauthorized RFID scan", type: "error" },
                { time: "5 min ago", event: "Zone B near capacity", type: "warning" },
                { time: "12 min ago", event: "New reservation created", type: "info" },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 text-sm">
                  <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${item.type === 'error' ? 'bg-rose-500' : item.type === 'warning' ? 'bg-amber-500' : 'bg-brand-primary'}`}></div>
                  <div>
                    <p className="text-brand-on-surface">{item.event}</p>
                    <p className="text-xs text-brand-on-surface-variant">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
