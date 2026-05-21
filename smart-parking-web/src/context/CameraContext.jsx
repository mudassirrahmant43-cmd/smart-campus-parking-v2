import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CameraContext = createContext();

export const CameraProvider = ({ children }) => {
  const [devices, setDevices] = useState([]);
  const [ipCameras, setIpCameras] = useState(() => {
    const saved = localStorage.getItem('smart_parking_ip_cameras');
    return saved ? JSON.parse(saved) : {};
  });
  const [zoneMappings, setZoneMappings] = useState(() => {
    const saved = localStorage.getItem('smart_parking_camera_zones');
    return saved ? JSON.parse(saved) : {};
  });
  const [activeStreams, setActiveStreams] = useState({}); // { deviceId: MediaStream }
  const [permissionStatus, setPermissionStatus] = useState('prompt'); // 'prompt', 'granted', 'denied'

  const addIPCamera = (name, ip) => {
    const id = `IP-${Date.now()}`;
    const newIpCameras = { ...ipCameras, [id]: { id, label: name, ip, type: 'ip' } };
    setIpCameras(newIpCameras);
    localStorage.setItem('smart_parking_ip_cameras', JSON.stringify(newIpCameras));
    return id;
  };

  const removeIPCamera = (id) => {
    const newIpCameras = { ...ipCameras };
    delete newIpCameras[id];
    setIpCameras(newIpCameras);
    localStorage.setItem('smart_parking_ip_cameras', JSON.stringify(newIpCameras));
  };

  const refreshDevices = useCallback(async () => {
    try {
      const allDevices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = allDevices.filter(device => device.kind === 'videoinput');
      setDevices(videoDevices);
    } catch (error) {
      console.error('Error enumerating devices:', error);
    }
  }, []);

  const requestPermissions = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach(track => track.stop());
      setPermissionStatus('granted');
      await refreshDevices();
      return true;
    } catch (error) {
      console.error('Permission denied:', error);
      setPermissionStatus('denied');
      return false;
    }
  };

  const startStream = async (deviceId, customConstraints = null) => {
    try {
      if (activeStreams[deviceId]) {
        stopStream(deviceId);
      }

      const device = devices.find(d => d.deviceId === deviceId);
      const isDroidCam = device?.label?.toLowerCase().includes('droidcam');

      const constraints = customConstraints || {
        video: {
          deviceId: deviceId ? { exact: deviceId } : undefined,
          width: isDroidCam ? { exact: 640 } : { ideal: 1280 },
          height: isDroidCam ? { exact: 480 } : { ideal: 720 },
          frameRate: isDroidCam ? { ideal: 15 } : { ideal: 30 }
        }
      };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      setActiveStreams(prev => ({ ...prev, [deviceId]: stream }));
      await refreshDevices();
      return stream;
    } catch (error) {
      console.error(`Error starting stream for ${deviceId}:`, error);
      throw error;
    }
  };

  const stopStream = (deviceId) => {
    const stream = activeStreams[deviceId];
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setActiveStreams(prev => {
        const next = { ...prev };
        delete next[deviceId];
        return next;
      });
    }
  };

  const assignZone = (deviceId, zoneId) => {
    const newMappings = { ...zoneMappings, [deviceId]: zoneId };
    setZoneMappings(newMappings);
    localStorage.setItem('smart_parking_camera_zones', JSON.stringify(newMappings));
  };

  useEffect(() => {
    refreshDevices();
    navigator.mediaDevices.addEventListener('devicechange', refreshDevices);
    return () => navigator.mediaDevices.removeEventListener('devicechange', refreshDevices);
  }, [refreshDevices]);

  return (
    <CameraContext.Provider value={{
      devices,
      ipCameras,
      activeStreams,
      zoneMappings,
      permissionStatus,
      requestPermissions,
      refreshDevices,
      startStream,
      stopStream,
      assignZone,
      addIPCamera,
      removeIPCamera
    }}>
      {children}
    </CameraContext.Provider>
  );
};

export const useCamera = () => useContext(CameraContext);
