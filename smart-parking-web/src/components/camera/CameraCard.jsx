import { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Maximize, Trash2, MapPin, RefreshCw, Link, Globe } from 'lucide-react';
import { Badge } from '../common/Badge';

export default function CameraCard({ 
  device, 
  stream, 
  onStop, 
  onStart, 
  zoneName, 
  onAssignZone, 
  availableZones,
  onRemove,
  isIPFallback = false,
  onToggleIPMode
}) {
  const videoRef = useRef(null);
  const [showIPInput, setShowIPInput] = useState(false);
  const [ipAddress, setIpAddress] = useState('');

  useEffect(() => {
    if (videoRef.current && stream && device.type !== 'ip') {
      videoRef.current.srcObject = stream;
      videoRef.current.load();
      videoRef.current.play().catch(e => console.error("Video play failed:", e));
    }
  }, [stream, device.type]);

  const handleIPConnect = () => {
    if (ipAddress) {
      onToggleIPMode(device.deviceId, ipAddress);
      setShowIPInput(false);
    }
  };

  return (
    <div className="glass-panel rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-white/10 transition-all group">
      {/* Video Preview */}
      <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
        {device.type === 'ip' ? (
          <img 
            src={`http://${device.ip}/video`} 
            className="w-full h-full object-cover"
            alt="IP Camera Feed"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://via.placeholder.com/640x480/000000/FFFFFF?text=IP+STREAM+OFFLINE';
            }}
          />
        ) : stream ? (
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 text-brand-on-surface-variant/40">
            <CameraOff className="w-12 h-12" />
            <span className="text-xs font-mono uppercase tracking-widest">Feed Offline</span>
          </div>
        )}

        {/* Overlays */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-20">
           <Badge variant={(stream || device.type === 'ip') ? "success" : "error"} pulse={!!stream || device.type === 'ip'}>
             {(stream || device.type === 'ip') ? "Live" : "Disconnected"}
           </Badge>
           {device.type === 'ip' && (
             <Badge variant="info" className="bg-blue-500/80">IP MODE</Badge>
           )}
           {zoneName && (
             <div className="bg-brand-primary/80 backdrop-blur-md px-2 py-1 rounded text-[9px] font-bold text-white flex items-center gap-1">
               <MapPin className="w-2.5 h-2.5" /> {zoneName}
             </div>
           )}
        </div>

        {showIPInput && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-30 flex flex-col items-center justify-center p-6 text-center">
            <Globe className="w-8 h-8 text-brand-primary mb-2" />
            <h5 className="text-xs font-bold text-white mb-1">Connect via IP Address</h5>
            <p className="text-[10px] text-brand-on-surface-variant mb-4">Enter the WiFi IP shown on your phone app</p>
            <input 
              type="text" 
              placeholder="e.g. 192.168.1.10:4747"
              value={ipAddress}
              onChange={(e) => setIpAddress(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-xs text-white mb-3 focus:border-brand-primary outline-none"
            />
            <div className="flex gap-2 w-full">
              <button onClick={() => setShowIPInput(false)} className="flex-1 py-2 text-[10px] font-bold text-white/60 hover:text-white transition-colors">Cancel</button>
              <button onClick={handleIPConnect} className="flex-1 py-2 bg-brand-primary text-brand-on-primary rounded font-bold text-[10px]">Connect</button>
            </div>
          </div>
        )}
      </div>

      {/* Info & Controls */}
      <div className="p-4 space-y-4">
        <div className="flex justify-between items-start">
          <div className="flex-1 mr-2 overflow-hidden">
            <h4 className="text-sm font-bold text-brand-on-background truncate">{device.label || 'Unknown Camera'}</h4>
            <p className="text-[10px] text-brand-on-surface-variant font-mono uppercase mt-0.5">
              {device.type === 'ip' ? `IP: ${device.ip}` : `ID: ${device.deviceId.slice(0, 12)}...`}
            </p>
          </div>
          {device.type === 'ip' && (
             <button onClick={() => onRemove(device.id)} className="text-brand-on-surface-variant hover:text-brand-error transition-colors">
               <Trash2 className="w-4 h-4" />
             </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <select 
            className="flex-1 bg-white/5 border border-white/10 rounded px-2 py-1.5 text-[10px] text-brand-on-surface focus:outline-none focus:border-brand-primary"
            onChange={(e) => onAssignZone(device.type === 'ip' ? device.id : device.deviceId, e.target.value)}
            value={zoneName || ''}
          >
            <option value="">Unassigned Zone</option>
            {availableZones.map(z => (
              <option key={z.id} value={z.id}>{z.zoneName}</option>
            ))}
          </select>

          <div className="flex gap-2">
            {!stream && device.type !== 'ip' && device.label.toLowerCase().includes('droidcam') && (
              <button 
                onClick={() => setShowIPInput(true)}
                title="Switch to IP Mode (No Driver)"
                className="p-1.5 bg-brand-primary/10 text-brand-primary border border-brand-primary/20 rounded hover:bg-brand-primary hover:text-white transition-all"
              >
                <Link className="w-4 h-4" />
              </button>
            )}
            
            {device.type !== 'ip' && stream && (
              <button 
                onClick={() => onStart(device.deviceId)} 
                className="p-1.5 bg-white/5 text-brand-on-surface-variant hover:text-brand-primary rounded transition-all"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}

            {device.type !== 'ip' && (
              stream ? (
                <button 
                  onClick={() => onStop(device.deviceId)}
                  className="px-4 py-1.5 bg-brand-error/20 text-brand-error border border-brand-error/30 rounded text-[10px] font-bold uppercase hover:bg-brand-error hover:text-white transition-all"
                >
                  Stop
                </button>
              ) : (
                <button 
                  onClick={() => onStart(device.deviceId)}
                  className="px-4 py-1.5 bg-brand-primary/20 text-brand-primary border border-brand-primary/30 rounded text-[10px] font-bold uppercase hover:bg-brand-primary hover:text-white transition-all"
                >
                  Start
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
