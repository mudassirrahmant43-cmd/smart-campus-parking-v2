import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';
import { Camera, RefreshCw, Shield, AlertCircle } from 'lucide-react';

export default function CameraBridge() {
  const { roomId } = useParams();
  const [status, setStatus] = useState('connecting');
  const [error, setError] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const socketRef = useRef(null);
  const [streamActive, setStreamActive] = useState(false);

  useEffect(() => {
    socketRef.current = io('http://192.168.18.2:3000'); // Use local network IP
    
    socketRef.current.on('connect', () => {
      setStatus('connected');
      socketRef.current.emit('join-bridge', roomId);
    });

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, [roomId]);

  const startStreaming = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: 640, height: 480 }, 
        audio: false 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setStreamActive(true);
        setStatus('streaming');

        // Start frame capture loop
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        
        const captureFrame = () => {
          if (videoRef.current && socketRef.current) {
            context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
            const frame = canvas.toDataURL('image/jpeg', 0.5); // Compress to 50%
            socketRef.current.emit('camera-frame', { roomId, frame });
          }
          requestAnimationFrame(captureFrame);
        };
        
        requestAnimationFrame(captureFrame);
      }
    } catch (err) {
      console.error(err);
      setError("Could not access camera. Please allow permissions.");
    }
  };

  return (
    <div className="min-h-screen bg-brand-background text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-md space-y-8 text-center">
        <header>
          <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-10 h-10 text-brand-primary" />
          </div>
          <h1 className="text-2xl font-bold">Campus Security Bridge</h1>
          <p className="text-brand-on-surface-variant mt-2 text-sm">
            Mobile node for Smart Parking Surveillance
          </p>
        </header>

        <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-6">
          <div className="flex items-center justify-center gap-2">
            <div className={`w-2 h-2 rounded-full ${status === 'streaming' ? 'bg-emerald-500 animate-pulse' : 'bg-brand-primary'}`} />
            <span className="text-xs font-mono uppercase tracking-widest">{status}</span>
          </div>

          {!streamActive ? (
            <button 
              onClick={startStreaming}
              className="w-full py-4 bg-brand-primary text-brand-on-primary rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all"
            >
              <Camera className="w-6 h-6" />
              Activate Camera Node
            </button>
          ) : (
            <div className="relative aspect-video bg-black rounded-lg overflow-hidden border border-brand-primary/30">
               <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-full h-px bg-brand-primary/20 absolute top-1/2" />
                  <div className="h-full w-px bg-brand-primary/20 absolute left-1/2" />
               </div>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 text-rose-400 text-xs justify-center">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
        </div>

        <footer className="text-[10px] text-brand-on-surface-variant uppercase tracking-widest">
          Secure Encrypted Uplink • {roomId}
        </footer>
      </div>

      <canvas ref={canvasRef} width="640" height="480" className="hidden" />
    </div>
  );
}
