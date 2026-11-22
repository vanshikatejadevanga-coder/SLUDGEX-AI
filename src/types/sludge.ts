export type IndustrialCluster = 
  | 'Peenya Industrial Area (Bengaluru)'
  | 'Doddaballapur Apparel Park'
  | 'Bommasandra / Electronic City'
  | 'Nanjangud Industrial Area (Mysuru)'
  | 'Baikampady / Mangaluru Petrochem';

export type SludgeCategory = 'RED_HAZARDOUS' | 'ORANGE_CONTROLLED' | 'NON_HAZARDOUS_ORGANIC';

export type SludgeStatus = 'RAW_SLURRY' | 'POLYMER_CONDITIONED' | 'DEWATERED_CAKE' | 'DRIED_GRANULES' | 'VALORIZED_OFFTAKE' | 'TSDF_DISPATCHED';

export type ValorizationRoute = 
  | 'Cement Kiln Co-Processing'
  | 'Eco-Pavers & Brick Admixture'
  | 'Bio-methanation & Soil Conditioner'
  | 'Engineered TSDF Secured Landfill'
  | 'Thermal Gasification';

export interface HeavyMetalsProfile {
  chromium: number; // ppm (mg/kg) - hexavalent / total
  cadmium: number;  // ppm
  lead: number;     // ppm
  nickel: number;   // ppm
  arsenic: number;  // ppm
  mercury: number;  // ppm
  copper: number;   // ppm
  zinc: number;     // ppm
}

export interface SludgeBatch {
  id: string;
  batchNumber: string;
  facilityName: string;
  cluster: IndustrialCluster;
  originProcess: string;
  timestamp: string;
  category: SludgeCategory;
  status: SludgeStatus;
  
  // Physical & Chemical Properties
  volumeM3: number;
  initialMoisturePercent: number;
  currentMoisturePercent: number;
  drySolidsPercent: number;
  ph: number;
  volatileSolidsPercent: number;
  calorificValueKcalKg: number; // GCV
  organicFractionPercent: number;
  
  // Heavy Metals Content
  heavyMetals: HeavyMetalsProfile;
  
  // Compliance & Tracking
  kspcbForm10Manifest: string;
  transporterId: string;
  tsdfDestination: string;
  assignedValorizationRoute: ValorizationRoute;
  carbonOffsetKgCO2e: number;
  complianceStatus: 'COMPLIANT' | 'WARNING' | 'VIOLATION';
  isSimulatedDemo: boolean;
}
