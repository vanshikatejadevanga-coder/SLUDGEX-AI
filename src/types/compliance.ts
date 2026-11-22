export interface ComplianceThreshold {
  parameter: string;
  chemicalSymbol: string;
  maxPermissibleLimitPpm: number;
  unit: string;
  sourceRegulation: string;
  description: string;
}

export interface KSPCBForm10Manifest {
  manifestNumber: string;
  issueDate: string;
  generatorName: string;
  generatorKspcbConsentNo: string;
  generatorAddress: string;
  transporterName: string;
  transporterRegistrationNo: string;
  vehicleRegistrationNo: string;
  driverName: string;
  driverPhone: string;
  receiverFacilityName: string; // e.g. "Ramky Dobbaspet Integrated TSDF"
  receiverAuthorizationNo: string;
  wasteDescription: string;
  wasteCategorySchedule: string; // "Schedule II, Class A"
  netWeightMetricTonnes: number;
  physicalState: 'Semi-solid Cake' | 'Dry Granules' | 'Liquid Slurry';
  specialHandlingInstructions: string;
  qrVerificationCode: string;
  isSimulatedDemoDoc: boolean;
}

export interface ComplianceAuditReport {
  overallScorePercent: number;
  status: 'EXEMPLARY' | 'COMPLIANT' | 'NEEDS_ATTENTION' | 'NON_COMPLIANT';
  violationsCount: number;
  warningsCount: number;
  monitoredParametersCount: number;
  lastAuditDate: string;
  kspcbRegionalOffice: string;
  findings: Array<{
    parameter: string;
    measuredValue: number;
    statutoryLimit: number;
    status: 'PASS' | 'WARNING' | 'FAIL';
    statutoryRef: string;
    recommendation: string;
  }>;
}
