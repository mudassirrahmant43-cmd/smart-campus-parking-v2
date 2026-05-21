import { useState, useEffect, useRef } from 'react';
import { useCamera } from '../context/CameraContext';
import { useParking } from '../context/ParkingContext';
import CameraCard from '../components/camera/CameraCard';
import { Badge } from '../components/common/Badge';
import { Shield, Camera, Laptop, Smartphone, Eye, RefreshCw, AlertTriangle, CheckCircle2, QrCode, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import io from 'socket.io-client';

export default function CameraMonitoring() {
  const { 
    devices, 
    activeStreams, 
    zoneMappings, 
    permissionStatus, 
    requestPermissions, 
    startStream, 
    stopStream, 
    assignZone,
    refreshDevices 
  } = useCamera();
  
  const { zones } = useParking();
  const [error, setError] = useState(null);
  const [showQR, setShowQR] = useState(false);
  const [bridgeId] = useState(() => `bridge-${Math.random().toString(36).substr(2, 9)}`);
  const [remoteFrames, setRemoteFrames] = useState({}); // { roomId: frameData }
  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = io('http://192.168.18.2:3000'); // Use local IP
    
    socketRef.current.on('connect', () => {
      socketRef.current.emit('join-bridge', bridgeId);
    });

    socketRef.current.on('camera-frame', (frame) => {
      setRemoteFrames(prev => ({ ...prev, [bridgeId]: frame }));
    });

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [bridgeId]);

  const bridgeUrl = `http://192.168.18.2:5173/bridge/${bridgeId}`;

  const handleQuickAdd = async (type) => {
    if (type === 'phone') {
      setShowQR(true);
      return;
    }
    // ... rest of logic
    await requestPermissions();
    await refreshDevices();
    const available = devices.filter(d => !activeStreams[d.deviceId]);
    if (available.length > 0) startStream(available[0].deviceId);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-on-background flex items-center gap-3">
            <Eye className="w-8 h-8 text-brand-primary" />
            Surveillance Hub
          </h1>
          <p className="text-brand-on-surface-variant">Manage integrated hardware and mobile nodes</p>
        </div>

        <button 
           onClick={refreshDevices}
           className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold transition-all"
         >
           <RefreshCw className="w-4 h-4" /> Scan Hardware
         </button>
      </header>

      {/* Connection Dashboard */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button onClick={() => handleQuickAdd('laptop')} className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-brand-primary/40 hover:bg-brand-primary/5 transition-all group flex items-center gap-4 text-left">
          <div className="w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
            <Laptop className="w-7 h-7 text-brand-primary" />
          </div>
          <div><h4 className="font-bold text-white text-sm">Laptop Camera</h4><p className="text-[10px] text-brand-on-surface-variant uppercase">Internal</p></div>
        </button>

        <button onClick={() => handleQuickAdd('surveillance')} className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-brand-primary/40 hover:bg-brand-primary/5 transition-all group flex items-center gap-4 text-left">
          <div className="w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
            <Shield className="w-7 h-7 text-brand-primary" />
          </div>
          <div><h4 className="font-bold text-white text-sm">Surveillance</h4><p className="text-[10px] text-brand-on-surface-variant uppercase">USB/CCTV</p></div>
        </button>

        <button onClick={() => handleQuickAdd('phone')} className="glass-panel p-6 rounded-2xl border border-brand-primary/20 bg-brand-primary/5 hover:bg-brand-primary/10 transition-all group flex items-center gap-4 text-left">
          <div className="w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
            <Smartphone className="w-7 h-7 text-brand-primary" />
          </div>
          <div><h4 className="font-bold text-white text-sm">Mobile Bridge</h4><p className="text-[10px] text-brand-on-surface-variant uppercase font-bold">New: Via QR</p></div>
        </button>
      </section>

      {/* QR Code Modal */}
      <AnimatePresence>
        {showQR && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-brand-background border border-white/10 p-8 rounded-3xl max-w-sm w-full text-center relative"
            >
              <button onClick={() => setShowQR(false)} className="absolute top-4 right-4 text-white/40 hover:text-white"><X /></button>
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <QrCode className="w-8 h-8 text-brand-primary" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Connect Mobile Node</h2>
              <p className="text-xs text-brand-on-surface-variant mb-6">Scan this code with your phone to use it as a live camera</p>
              
              <div className="bg-white p-4 rounded-2xl inline-block mb-6 shadow-2xl">
                <QRCodeSVG value={bridgeUrl} size={200} />
              </div>

              <div className="text-[10px] text-brand-on-surface-variant font-mono break-all opacity-50 mb-4">
                {bridgeUrl}
              </div>

              <div className="p-4 bg-white/5 rounded-xl text-left space-y-2">
                 <p className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">Instructions</p>
                 <ul className="text-[11px] text-brand-on-surface-variant list-disc ml-4 space-y-1">
                    <li>Open your phone's camera app</li>
                    <li>Scan and tap the link</li>
                    <li>Allow camera access on your phone</li>
                 </ul>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Monitoring Grid */}
      <div className="pt-4">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-on-surface-variant mb-6 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          Active Surveillance Grid
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Mobile Bridge Card */}
          {remoteFrames[bridgeId] && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="glass-panel rounded-xl overflow-hidden flex flex-col border border-brand-primary/30 shadow-lg shadow-brand-primary/5">
                <div className="relative aspect-video bg-black flex items-center justify-center">
                  <img src={remoteFrames[bridgeId]} className="w-full h-full object-cover" alt="Remote Mobile Feed" />
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <Badge variant="success" pulse>LIVE: MOBILE</Badge>
                  </div>
                </div>
                <div className="p-4 flex justify-between items-center">
                  <div>
                    <h4 className="text-sm font-bold text-white">Mobile Bridge Active</h4>
                    <p className="text-[10px] text-brand-on-surface-variant font-mono uppercase">Node: {bridgeId.slice(-4)}</p>
                  </div>
                  <button onClick={() => setRemoteFrames({})} className="text-rose-400 hover:text-rose-300 transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Regular Hardware Cards */}
          {devices.map((device) => {
            const assignedZoneId = zoneMappings[device.deviceId];
            const zone = zones.find(z => z.id === assignedZoneId);
            return (
              <CameraCard 
                key={device.deviceId}
                device={device}
                stream={activeStreams[device.deviceId]}
                onStart={startStream}
                onStop={stopStream}
                zoneName={zone?.zoneName}
                onAssignZone={assignZone}
                availableZones={zones}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
