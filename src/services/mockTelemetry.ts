import { PlantTelemetry, TelemetryAlert } from '../types/telemetry';

type TelemetryListener = (data: PlantTelemetry) => void;
type AlertListener = (alerts: TelemetryAlert[]) => void;

class MockTelemetryService {
  private listeners: Set<TelemetryListener> = new Set();
  private alertListeners: Set<AlertListener> = new Set();
  private intervalId: number | null = null;
  private isPaused: boolean = false;
  private tickCount: number = 0;
  
  // Base physical operational parameters
  private currentTelemetry: PlantTelemetry = {
    timestamp: new Date().toISOString(),
    isSimulatedDemoData: true,
    inflowRateM3h: 21.4,
    inflowTssGPerL: 34.5,
    polymerDosingRateLh: 18.2,
    polymerConcentrationPercent: 0.15,
    thickenerTorquePercent: 58.0,
    centrifugeSpeedRpm: 2950,
    beltPressPressureBar: 6.2,
    thermalDryerTempC: 94.5,
    cakeMoisturePercent: 63.8,
    cakeDrySolidsPercent: 36.2,
    filtrateTurbidityNtu: 38.5,
    powerDrawKw: 142.0,
    specificEnergyKwhPerTonDS: 78.4,
    ambientTempC: 28.5,
    scrubberPh: 7.3,
  };

  private activeAlerts: TelemetryAlert[] = [
    {
      id: 'alert-sim-01',
      timestamp: new Date(Date.now() - 1000 * 60 * 12).toLocaleTimeString(),
      severity: 'WARNING',
      parameter: 'Belt Press Pressure',
      currentValue: '6.8 bar',
      threshold: 'Max 7.0 bar',
      message: 'Simulated alert: Line pressure approaching pneumatic limit on Upper Roll #3.',
      suggestedAction: 'Verify hydraulic tensioning valve calibration or modulate sludge feed rate.',
      isSimulated: true,
    },
    {
      id: 'alert-sim-02',
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toLocaleTimeString(),
      severity: 'INFO',
      parameter: 'Polymer Dosing Optimization',
      currentValue: '18.2 L/h',
      threshold: 'Optimal Band 16-20 L/h',
      message: 'AI Optimizer trimmed cationic polymer dosing by 4.5% based on lower feed TSS.',
      suggestedAction: 'No action needed. Estimated ₹1,400 daily OPEX saving locked.',
      isSimulated: true,
    },
  ];

  constructor() {
    this.startStreaming();
  }

  private startStreaming() {
    if (typeof window === 'undefined') return;
    if (this.intervalId) clearInterval(this.intervalId);

    this.intervalId = window.setInterval(() => {
      if (this.isPaused) return;
      this.tick();
    }, 2500);
  }

  private tick() {
    this.tickCount++;
    const t = this.tickCount;
    
    // Smooth realistic oscillatory variations
    const flowNoise = Math.sin(t * 0.2) * 1.8 + (Math.random() - 0.5) * 0.6;
    const moistureNoise = Math.cos(t * 0.15) * 1.2 + (Math.random() - 0.5) * 0.4;
    const powerNoise = Math.sin(t * 0.25) * 4.5 + (Math.random() - 0.5) * 2.0;

    const newMoisture = Math.max(54, Math.min(74, 63.5 + moistureNoise));
    const newDrySolids = +(100 - newMoisture).toFixed(1);

    this.currentTelemetry = {
      timestamp: new Date().toISOString(),
      isSimulatedDemoData: true,
      inflowRateM3h: +(21.0 + flowNoise).toFixed(1),
      inflowTssGPerL: +(34.0 + Math.sin(t * 0.1) * 2.5).toFixed(1),
      polymerDosingRateLh: +(18.0 + (newMoisture > 65 ? 1.2 : -0.8)).toFixed(1),
      polymerConcentrationPercent: 0.15,
      thickenerTorquePercent: +(58.0 + Math.sin(t * 0.3) * 3.5).toFixed(1),
      centrifugeSpeedRpm: Math.round(2950 + (Math.random() - 0.5) * 30),
      beltPressPressureBar: +(6.2 + Math.sin(t * 0.18) * 0.35).toFixed(2),
      thermalDryerTempC: +(94.5 + (Math.random() - 0.5) * 1.5).toFixed(1),
      cakeMoisturePercent: +newMoisture.toFixed(1),
      cakeDrySolidsPercent: newDrySolids,
      filtrateTurbidityNtu: +(38.0 + (newMoisture > 66 ? 8.5 : -2.5) + (Math.random() - 0.5) * 2.0).toFixed(1),
      powerDrawKw: +(142.0 + powerNoise).toFixed(1),
      specificEnergyKwhPerTonDS: +(78.0 + powerNoise * 0.2).toFixed(1),
      ambientTempC: +(28.5 + Math.sin(t * 0.05) * 0.5).toFixed(1),
      scrubberPh: +(7.25 + (Math.random() - 0.5) * 0.15).toFixed(2),
    };

    this.notifyTelemetry();
  }

  public subscribe(callback: TelemetryListener): () => void {
    this.listeners.add(callback);
    callback(this.currentTelemetry);
    return () => this.listeners.delete(callback);
  }

  public subscribeAlerts(callback: AlertListener): () => void {
    this.alertListeners.add(callback);
    callback(this.activeAlerts);
    return () => this.alertListeners.delete(callback);
  }

  private notifyTelemetry() {
    this.listeners.forEach((listener) => listener(this.currentTelemetry));
  }

  public getCurrentTelemetry(): PlantTelemetry {
    return this.currentTelemetry;
  }

  public togglePause(): boolean {
    this.isPaused = !this.isPaused;
    return this.isPaused;
  }

  public getIsPaused(): boolean {
    return this.isPaused;
  }

  public triggerDemoAnomaly(type: 'MOISTURE_SPIKE' | 'PRESSURE_OVERLOAD' | 'TURBIDITY_LEAK') {
    if (type === 'MOISTURE_SPIKE') {
      this.currentTelemetry.cakeMoisturePercent = 78.4;
      this.currentTelemetry.cakeDrySolidsPercent = 21.6;
      this.activeAlerts.unshift({
        id: `alert-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        severity: 'CRITICAL',
        parameter: 'Cake Moisture Spike',
        currentValue: '78.4%',
        threshold: 'Upper Limit 68.0%',
        message: 'SIMULATED INJECTION: Dewatering performance breakdown. Cake moisture exceeded KSPCB transport baseline.',
        suggestedAction: 'Increase polymer flocculant dosage by 15% and inspect belt tensioning.',
        isSimulated: true,
      });
    } else if (type === 'PRESSURE_OVERLOAD') {
      this.currentTelemetry.beltPressPressureBar = 7.6;
      this.activeAlerts.unshift({
        id: `alert-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        severity: 'CRITICAL',
        parameter: 'Hydraulic Pressure Exceeded',
        currentValue: '7.6 bar',
        threshold: 'Relief Valve at 7.2 bar',
        message: 'SIMULATED INJECTION: Filter press belt pinch roller pressure exceeded mechanical safety margin.',
        suggestedAction: 'Automatic hydraulic dump initiated. Verify roller bearing clearance.',
        isSimulated: true,
      });
    }
    this.notifyTelemetry();
    this.alertListeners.forEach((l) => l(this.activeAlerts));
  }
}

export const mockTelemetry = new MockTelemetryService();
