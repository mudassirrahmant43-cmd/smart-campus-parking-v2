export const MOCK_INFRASTRUCTURE = {
  powerGrid: {
    status: "stable",
    mainSupply: "active",
    voltage: 230,
    frequency: 50.1,
    currentLoad: "68%",
  },
  ups: {
    status: "standby", // active, standby, offline
    batteryLevel: 100,
    estimatedRuntime: "4h 30m",
  },
  generators: [
    { id: "GEN-01", status: "standby", fuelLevel: "85%", lastTest: "2026-05-01" },
    { id: "GEN-02", status: "standby", fuelLevel: "90%", lastTest: "2026-05-01" }
  ],
  network: {
    status: "optimal",
    latency: "12ms",
    activeNodes: 142,
    offlineNodes: 0
  },
  gates: [
    { id: "GATE-NORTH-IN", status: "online", mode: "auto" },
    { id: "GATE-NORTH-OUT", status: "online", mode: "auto" },
    { id: "GATE-SOUTH-IN", status: "online", mode: "auto" },
  ],
  servers: {
    status: "healthy",
    cpuUsage: "42%",
    memoryUsage: "64%",
    uptime: "45d 12h"
  }
};
