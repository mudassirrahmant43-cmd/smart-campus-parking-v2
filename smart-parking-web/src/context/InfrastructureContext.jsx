import { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../services/apiClient';
import { initiateSocketConnection } from '../services/websocketService';
import { useAuth } from './AuthContext';

const InfrastructureContext = createContext();

export const InfrastructureProvider = ({ children }) => {
  const [infrastructure, setInfrastructure] = useState({
    powerGrid: { voltage: 220, currentLoad: '70%' },
    ups: { status: 'standby', batteryLevel: 100 },
    generators: [],
    servers: { uptime: '99.9%', cpuUsage: '40%', memoryUsage: '60%' },
    network: { latency: '12ms', activeNodes: 45, offlineNodes: 0 }
  });
  
  const [isPowerFailureMode, setIsPowerFailureMode] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      const fetchInfra = async () => {
        try {
          const { data } = await apiClient.get('/infrastructure/status');
          const mainGrid = data.data.find(i => i.systemType === 'Main Server');
          const ups = data.data.find(i => i.systemType === 'UPS');
          const generators = data.data.filter(i => i.systemType === 'Generator');
          
          if (mainGrid) {
            setInfrastructure(prev => ({
              ...prev,
              powerGrid: { ...prev.powerGrid, voltage: mainGrid.voltage },
              ups: { ...prev.ups, status: ups ? ups.status : 'standby' },
              generators: generators || []
            }));
            if (mainGrid.status === 'offline') setIsPowerFailureMode(true);
          }
        } catch (error) {
          console.error("Failed to fetch infrastructure:", error);
        }
      };

      fetchInfra();

      const socket = initiateSocketConnection();
      
      socket.on('infrastructure_alert', (data) => {
        if (data.type === 'power_outage') {
          setIsPowerFailureMode(true);
          setInfrastructure(current => ({
            ...current,
            powerGrid: { ...current.powerGrid, voltage: 0 },
            ups: { ...current.ups, status: 'active', batteryLevel: 85 }
          }));
        } else if (data.type === 'power_restored') {
          setIsPowerFailureMode(false);
          setInfrastructure(current => ({
            ...current,
            powerGrid: { ...current.powerGrid, voltage: 220 },
            ups: { ...current.ups, status: 'standby', batteryLevel: 100 }
          }));
        }
      });

      return () => {
        socket.off('infrastructure_alert');
      };
    }
  }, [isAuthenticated]);

  const simulatePowerFailure = () => {
    setIsPowerFailureMode(true);
  };

  const resolvePowerFailure = () => {
    setIsPowerFailureMode(false);
  };

  return (
    <InfrastructureContext.Provider value={{ 
      infrastructure, 
      isPowerFailureMode, 
      simulatePowerFailure, 
      resolvePowerFailure 
    }}>
      {children}
    </InfrastructureContext.Provider>
  );
};

export const useInfrastructure = () => useContext(InfrastructureContext);
