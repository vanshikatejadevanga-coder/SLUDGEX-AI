export interface PlantTelemetry {
  timestamp: string;
  isSimulatedDemoData: boolean; // Flag to enforce transparent hackathon demo labeling
  
  // Dewatering & Flow
  inflowRateM3h: number;             // e.g. 18.5 m3/h
  inflowTssGPerL: number;            // Total suspended solids (g/L)
  polymerDosingRateLh: number;       // Liters / hour of polymer solution
  polymerConcentrationPercent: number;// 0.15% typical PAM
  
  // Equipment Metrics
  thickenerTorquePercent: number;    // Clarifier rake torque % (60% nominal)
  centrifugeSpeedRpm: number;        // Decanter centrifuge RPM (2800 - 3200)
  beltPressPressureBar: number;      // Belt filter press pneumatic pressure (5.5 - 7.0 bar)
  thermalDryerTempC: number;         // Low-temperature dryer inlet (95°C)
  
  // Output Quality
  cakeMoisturePercent: number;       // Target < 65% for filter press / < 15% for thermal
  cakeDrySolidsPercent: number;      // 100 - moisture
  filtrateTurbidityNtu: number;      // Filtrate clarity (< 50 NTU is high efficiency)
  
  // Energy & Environment
  powerDrawKw: number;               // Current electrical demand
  specificEnergyKwhPerTonDS: number; // Specific energy per ton dry solids
  ambientTempC: number;
  scrubberPh: number;                // Odor control chemical scrubber pH
}

export interface TelemetryAlert {
  id: string;
  timestamp: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  parameter: string;
  currentValue: string;
  threshold: string;
  message: string;
  suggestedAction: string;
  isSimulated: boolean;
}
