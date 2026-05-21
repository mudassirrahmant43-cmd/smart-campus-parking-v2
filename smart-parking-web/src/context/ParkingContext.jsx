import { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../services/apiClient';
import { initiateSocketConnection } from '../services/websocketService';
import { useAuth } from './AuthContext';

const ParkingContext = createContext();

export const ParkingProvider = ({ children }) => {
  const [zones, setZones] = useState([]);
  const [slots, setSlots] = useState([]);
  const [userReservation, setUserReservation] = useState(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      const fetchData = async () => {
        try {
          const [slotsRes, zonesRes] = await Promise.all([
            apiClient.get('/parking/slots'),
            apiClient.get('/parking/zones')
          ]);
          
          setSlots(slotsRes.data.data);
          setZones(zonesRes.data.data);
        } catch (error) {
          console.error('Failed to fetch parking data:', error);
        }
      };

      fetchData();

      const socket = initiateSocketConnection();
      
      socket.on('slot_update', (data) => {
        setSlots(currentSlots => 
          currentSlots.map(s => s.id === data.slotId ? { ...s, status: data.status } : s)
        );
      });

      socket.on('zone_update', (data) => {
        setZones(currentZones =>
          currentZones.map(z => z.id === data.zoneId ? { ...z, currentOccupancy: data.currentOccupancy } : z)
        );
      });

      return () => {
        socket.off('slot_update');
        socket.off('zone_update');
      };
    }
  }, [isAuthenticated]);

  const reserveSlot = async (slotId) => {
    try {
      const { data } = await apiClient.post('/parking/book', { slotId });
      setUserReservation({
        slotId,
        reservationTime: data.data.reservationTime,
        qrCode: data.data.QRCode
      });
      return { success: true };
    } catch (error) {
      console.error('Reservation failed:', error);
      const errorMsg = error.response?.data?.error || error.message;
      return { success: false, error: errorMsg };
    }
  };

  const cancelReservation = () => {
    setUserReservation(null);
  };

  return (
    <ParkingContext.Provider value={{ zones, slots, userReservation, reserveSlot, cancelReservation }}>
      {children}
    </ParkingContext.Provider>
  );
};

export const useParking = () => useContext(ParkingContext);
