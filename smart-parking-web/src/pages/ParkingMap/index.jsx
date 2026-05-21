import { useState, useEffect } from 'react';
import { useParking } from '../../context/ParkingContext';
import { useAuth } from '../../context/AuthContext';
import { Card, CardHeader } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { MapPin, Info, Navigation2, Car, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ParkingMap() {
  const { zones, slots, reserveSlot, userReservation } = useParking();
  const { user } = useAuth();
  const [selectedZoneId, setSelectedZoneId] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [error, setError] = useState('');

  // Set initial zone
  useEffect(() => {
    if (zones.length > 0 && !selectedZoneId) {
      setSelectedZoneId(zones[0].id);
    }
  }, [zones, selectedZoneId]);

  const zoneSlots = slots.filter(s => s.zoneId === selectedZoneId);
  const activeZone = zones.find(z => z.id === selectedZoneId);

  const handleSlotClick = (slot) => {
    setError('');
    if (slot.status === 'available' && !userReservation) {
      setSelectedSlot(slot);
    }
  };

  const handleReserve = async () => {
    if (selectedSlot && user) {
      const result = await reserveSlot(selectedSlot.id);
      if (result.success) {
        setSelectedSlot(null);
      } else {
        setError(result.error);
      }
    }
  };

  const getSlotColorClass = (slot) => {
    switch (slot.status) {
      case 'occupied': return 'bg-rose-500/20 border-rose-500/50 text-rose-400 opacity-50 cursor-not-allowed';
      case 'reserved': return 'bg-amber-500/20 border-amber-500/50 text-amber-400 opacity-70 cursor-not-allowed';
      default: return 'bg-white/5 text-white hover:bg-white/10 cursor-pointer';
    }
  };

  const getSlotStyle = (slot) => {
    if (slot.status === 'available') {
      const color = slot.zone?.colorCode || '#ffffff';
      return { 
        borderColor: color, 
        boxShadow: selectedSlot?.id === slot.id ? `0 0 15px ${color}` : `inset 0 0 8px ${color}33`
      };
    }
    return {};
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
      {/* Map View */}
      <div className="flex-1 flex flex-col h-full">
        <header className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-brand-on-background">Intelligent Parking Hub</h1>
            <p className="text-brand-on-surface-variant text-sm">Zone-based campus allocation & real-time IoT tracking</p>
          </div>
          
          <div className="flex flex-wrap gap-2 bg-white/5 p-1 rounded-lg max-w-full overflow-x-auto">
            {zones.map(zone => (
              <button
                key={zone.id}
                onClick={() => setSelectedZoneId(zone.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all whitespace-nowrap ${
                  selectedZoneId === zone.id 
                    ? 'bg-brand-primary text-brand-on-primary scale-105 shadow-lg' 
                    : 'text-brand-on-surface-variant hover:text-white hover:bg-white/5'
                }`}
              >
                {zone.zoneName}
              </button>
            ))}
          </div>
        </header>

        <Card className="flex-1 relative overflow-hidden flex flex-col">
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            <Badge variant="success" pulse>System Live</Badge>
            {activeZone && (
               <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                 <div className="w-2 h-2 rounded-full" style={{ backgroundColor: activeZone.colorCode }}></div>
                 <span className="text-[10px] font-bold uppercase tracking-wider text-white/80">{activeZone.zoneType} Access Only</span>
               </div>
            )}
          </div>
          
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 bg-brand-surface-container/90 p-3 rounded-lg border border-white/10 backdrop-blur-md shadow-2xl">
            <h6 className="text-[10px] font-bold uppercase text-brand-on-surface-variant mb-1 border-b border-white/10 pb-1">Occupancy Legend</h6>
            <div className="flex items-center gap-2 text-[10px] text-brand-on-surface-variant">
              <div className="w-2.5 h-2.5 bg-white/5 border border-white/40 rounded-sm"></div> Available
            </div>
            <div className="flex items-center gap-2 text-[10px] text-brand-on-surface-variant">
              <div className="w-2.5 h-2.5 bg-rose-500/20 border border-rose-500/50 rounded-sm"></div> Occupied
            </div>
            <div className="flex items-center gap-2 text-[10px] text-brand-on-surface-variant">
              <div className="w-2.5 h-2.5 bg-amber-500/20 border border-amber-500/50 rounded-sm"></div> Reserved
            </div>
          </div>

          <div className="flex-1 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-brand-surface-container-low rounded-lg border border-white/5 p-8 overflow-auto flex items-center justify-center">
            
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4 p-6 bg-brand-background/40 rounded-2xl border border-white/5 backdrop-blur-sm shadow-inner">
              <AnimatePresence mode="popLayout">
                {zoneSlots.map((slot, index) => (
                  <motion.div
                    key={slot.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 300, delay: index * 0.01 }}
                    onClick={() => handleSlotClick(slot)}
                    style={getSlotStyle(slot)}
                    className={`w-12 h-16 md:w-16 md:h-20 rounded-lg border-2 flex flex-col items-center justify-center transition-all duration-300 relative group ${getSlotColorClass(slot)} ${selectedSlot?.id === slot.id ? 'z-10' : ''}`}
                  >
                    <span className="text-[9px] font-mono font-bold absolute top-1 left-1 opacity-40">{slot.id}</span>
                    {slot.status === 'available' && <Navigation2 className="w-4 h-4 opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all" />}
                    {slot.status === 'occupied' && <Car className="w-5 h-5 text-rose-400/60" />}
                    {slot.status === 'reserved' && <Badge variant="warning" className="scale-75">Booked</Badge>}
                    
                    {slot.status === 'available' && (
                       <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"></div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
          </div>
        </Card>
      </div>

      {/* Side Panel */}
      <div className="w-full lg:w-80 flex flex-col gap-6">
        <Card className="border-t-4" style={{ borderTopColor: activeZone?.colorCode }}>
          <CardHeader title="Zone Allocation" icon={Info} />
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-lg font-bold text-white">{activeZone?.zoneName}</h4>
                <Badge className="mt-1" variant="info">{activeZone?.zoneType}</Badge>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-brand-on-surface-variant block">Priority</span>
                <span className="text-brand-primary font-bold">Level {activeZone?.priorityLevel}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-brand-on-surface-variant">Occupancy</span>
                <span className="font-bold text-white">
                  {activeZone?.currentOccupancy} / {activeZone?.capacity}
                </span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(activeZone?.currentOccupancy / activeZone?.capacity) * 100}%` }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: activeZone?.colorCode }}
                ></motion.div>
              </div>
            </div>

            <div className="bg-white/5 p-3 rounded-lg border border-white/5">
              <span className="block text-[10px] uppercase font-bold text-brand-on-surface-variant mb-2">Access Rules</span>
              <ul className="text-[11px] space-y-1.5 text-brand-on-surface/80">
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-brand-primary"></div>
                  {activeZone?.zoneType} role required for reservation
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-brand-primary"></div>
                  Automatic violation detection active
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-brand-primary"></div>
                  RFID / Digital Permit check on entry
                </li>
              </ul>
            </div>
          </div>
        </Card>

        {error && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase mb-1">Reservation Denied</p>
                <p className="text-xs opacity-90 leading-relaxed">{error}</p>
              </div>
            </div>
          </motion.div>
        )}

        {selectedSlot && !error && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card glow className="border-brand-primary/50 bg-brand-primary/5">
              <CardHeader title="Secure Reservation" icon={Navigation2} />
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                  <span className="text-xs text-brand-on-surface-variant">Slot Identifier</span>
                  <span className="font-mono font-bold text-brand-primary text-lg">{selectedSlot.id}</span>
                </div>
                <div className="text-[10px] text-brand-on-surface-variant italic text-center">
                  Allocation will be linked to your {user?.role} ID.
                </div>
                <button 
                  onClick={handleReserve}
                  className="w-full py-4 bg-brand-primary-container text-brand-on-primary-container rounded-lg font-bold hover:brightness-110 shadow-lg glow-primary transition-all flex items-center justify-center gap-2"
                >
                  Confirm Allocation <Navigation2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          </motion.div>
        )}

        {userReservation && (
          <Card className="border-emerald-500/30 bg-emerald-500/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-bl-full flex items-center justify-center">
              <Badge variant="success" pulse />
            </div>
            <h4 className="font-bold text-emerald-400 mb-3 flex items-center gap-2">
              Digital Allocation Active
            </h4>
            <div className="space-y-1">
              <p className="text-[10px] text-brand-on-surface-variant uppercase font-bold">Authorized Slot</p>
              <p className="text-3xl font-mono font-black text-brand-on-surface tracking-tighter">{userReservation.slotId}</p>
            </div>
            <p className="text-[10px] text-emerald-500/70 mt-4 leading-relaxed">
              Your digital permit is active. Access the dashboard to view your Entry QR Code.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
