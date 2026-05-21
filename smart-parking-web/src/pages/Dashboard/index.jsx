import { useAuth } from '../../context/AuthContext';
import { useParking } from '../../context/ParkingContext';
import { Card, CardHeader } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Car, Clock, MapPin, QrCode } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { user } = useAuth();
  const { userReservation } = useParking();

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-brand-on-background">Welcome back, {user?.name}</h1>
        <p className="text-brand-on-surface-variant">Manage your parking reservations and vehicle status.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card glow>
            <CardHeader title="Vehicle Info" icon={Car} />
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-brand-on-surface-variant">Plate</span>
                <span className="font-mono font-medium">{user?.vehiclePlate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-on-surface-variant">Type</span>
                <span>{user?.vehicleType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-on-surface-variant">RFID Tag</span>
                <span className="font-mono text-xs text-brand-primary">{user?.rfidTag}</span>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="md:col-span-2">
          <Card className="h-full">
            <CardHeader title="Active Reservation" icon={Clock} action={
              userReservation ? <Badge variant="success" pulse>Active</Badge> : <Badge>None</Badge>
            } />
            
            {userReservation ? (
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-brand-secondary" />
                    <div>
                      <p className="text-sm text-brand-on-surface-variant">Allocated Slot</p>
                      <p className="text-xl font-bold font-mono text-brand-primary">{userReservation.slotId}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-brand-on-surface-variant mb-1">Time Remaining</p>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div className="bg-brand-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-2 rounded-lg flex-shrink-0">
                  {/* Fake QR Code */}
                  <div className="w-32 h-32 bg-gray-200 border border-gray-300 rounded flex items-center justify-center flex-col text-gray-500">
                    <QrCode className="w-12 h-12 mb-1" />
                    <span className="text-[10px] font-mono">{userReservation.qrCode.split('-').slice(0,2).join('-')}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[120px] flex flex-col items-center justify-center text-center">
                <p className="text-brand-on-surface-variant mb-4">No active parking reservation found.</p>
                <button className="px-6 py-2 bg-brand-primary-container text-brand-on-primary-container rounded-md font-medium hover:opacity-90 transition-opacity">
                  Find Parking
                </button>
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h3 className="text-xl font-semibold mb-4 mt-8">Recent Activity</h3>
        <Card>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-brand-primary"></div>
                  <div>
                    <p className="font-medium text-sm">Gate Entry - North Campus</p>
                    <p className="text-xs text-brand-on-surface-variant">RFID Verified Successfully</p>
                  </div>
                </div>
                <span className="text-xs text-brand-on-surface-variant">May 10, 08:45 AM</span>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
