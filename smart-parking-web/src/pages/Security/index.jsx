import { Card, CardHeader } from '../../components/common/Card';
import { ShieldAlert, Video, Key, CameraOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCamera } from '../../context/CameraContext';
import { useParking } from '../../context/ParkingContext';
import { useEffect, useRef } from 'react';

function MiniCameraFeed({ stream, label }) {
  const videoRef = useRef(null);
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div className="aspect-video bg-black rounded-lg relative overflow-hidden border border-white/10 flex items-center justify-center">
      {stream ? (
        <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
      ) : (
        <div className="flex flex-col items-center gap-1 opacity-20">
          <CameraOff className="w-6 h-6" />
          <span className="text-[10px] font-mono">NO SIGNAL</span>
        </div>
      )}
      <div className="absolute top-2 left-2 flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${stream ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></div>
        <span className="text-[10px] font-mono font-bold bg-black/50 px-1 rounded uppercase">{label}</span>
      </div>
    </div>
  );
}

export default function Security() {
  const { activeStreams, devices, zoneMappings } = useCamera();
  const { zones } = useParking();

  // Get active feeds
  const activeFeeds = devices.filter(d => activeStreams[d.deviceId]).slice(0, 4);

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-brand-on-background">Security Operations Center</h1>
        <p className="text-brand-on-surface-variant">Monitor access control and CCTV feeds.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardHeader title="Gate Control: North" icon={Key} />
            <div className="flex gap-4 mb-4">
              <button className="flex-1 py-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded font-medium hover:bg-emerald-500/30">Open Gate</button>
              <button className="flex-1 py-2 bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded font-medium hover:bg-rose-500/30">Lockdown</button>
            </div>
            <div className="p-3 bg-white/5 rounded border border-white/10 text-sm">
              <span className="text-brand-on-surface-variant block mb-1">Last Scan:</span>
              <span className="font-mono text-brand-primary">RFID-ST-88902</span> (Valid)
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="xl:col-span-2">
          <Card className="h-full">
            <CardHeader title="Live Surveillance Matrix" icon={Video} />
            <div className="grid grid-cols-2 gap-4">
              {activeFeeds.length > 0 ? (
                activeFeeds.map(device => {
                  const zoneId = zoneMappings[device.deviceId];
                  const zone = zones.find(z => z.id === zoneId);
                  return (
                    <MiniCameraFeed 
                      key={device.deviceId}
                      stream={activeStreams[device.deviceId]}
                      label={zone ? zone.zoneName : device.label || 'CAM-X'}
                    />
                  );
                })
              ) : (
                <>
                  <MiniCameraFeed stream={null} label="CAM-01: ENTRY" />
                  <MiniCameraFeed stream={null} label="CAM-02: ZONE A" />
                </>
              )}
            </div>
            {activeFeeds.length === 0 && (
              <p className="text-[10px] text-brand-on-surface-variant mt-4 text-center italic">
                No active camera streams. Go to "Camera Ops" to connect devices.
              </p>
            )}
          </Card>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          <CardHeader title="Security Incident Log" icon={ShieldAlert} />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-brand-on-surface-variant">
                  <th className="pb-2 font-medium">Timestamp</th>
                  <th className="pb-2 font-medium">Location</th>
                  <th className="pb-2 font-medium">Incident Type</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr>
                  <td className="py-3">10:42 AM</td>
                  <td>Gate South</td>
                  <td>Tailgating Detected</td>
                  <td><span className="text-rose-400">Investigating</span></td>
                </tr>
                <tr>
                  <td className="py-3">09:15 AM</td>
                  <td>Zone C</td>
                  <td>Unauthorized Vehicle</td>
                  <td><span className="text-emerald-400">Resolved</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
