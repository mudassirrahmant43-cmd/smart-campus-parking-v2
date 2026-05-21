export const MOCK_ZONES = [
  {
    id: "ZONE_A",
    name: "Student Zone A",
    type: "student",
    totalSlots: 100,
    occupiedSlots: 78,
    status: "active",
    location: "North Campus"
  },
  {
    id: "ZONE_B",
    name: "Faculty Reserved",
    type: "faculty",
    totalSlots: 40,
    occupiedSlots: 12,
    status: "active",
    location: "Central Hub"
  },
  {
    id: "ZONE_C",
    name: "Visitor Parking",
    type: "visitor",
    totalSlots: 50,
    occupiedSlots: 45,
    status: "congested",
    location: "Main Entrance"
  }
];

// Generate some realistic slots for Zone A
export const generateMockSlots = (zoneId, count) => {
  return Array.from({ length: count }).map((_, i) => {
    const isOccupied = Math.random() > 0.4;
    const isReserved = !isOccupied && Math.random() > 0.8;
    return {
      id: `${zoneId}-S${i + 1}`,
      zoneId,
      status: isOccupied ? 'occupied' : isReserved ? 'reserved' : 'available',
      sensorId: `SNSR-${zoneId}-${1000 + i}`,
      lastUpdated: new Date().toISOString()
    };
  });
};

export const MOCK_SLOTS = [
  ...generateMockSlots("ZONE_A", 20), // Just generating 20 for visual map prototype
  ...generateMockSlots("ZONE_B", 10),
  ...generateMockSlots("ZONE_C", 10),
];
