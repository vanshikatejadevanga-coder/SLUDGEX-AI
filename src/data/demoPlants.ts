export interface PlantFacility {
  id: string;
  name: string;
  shortCode: string;
  cluster: string;
  capacityM3Day: number;
  currentThroughputM3Day: number;
  treatmentType: 'CENTRALIZED_CETP' | 'CAPTIVE_ETP' | 'CLUSTER_DEWATERING_STATION';
  primaryEquipment: string[];
  kspcbConsentValidity: string;
  operationalStatus: 'OPTIMAL' | 'DEGRADED_PERFORMANCE' | 'MAINTENANCE_REQUIRED';
}

export const KARNATAKA_PLANTS: PlantFacility[] = [
  {
    id: 'plant-peenya-cetp',
    name: 'Peenya Industrial Area Central CETP',
    shortCode: 'PEE-CETP-01',
    cluster: 'Peenya Industrial Area, Bengaluru',
    capacityM3Day: 1200,
    currentThroughputM3Day: 980,
    treatmentType: 'CENTRALIZED_CETP',
    primaryEquipment: [
      'Chemical Neutralization Reactor',
      'High-Rate Lamella Clarifier #1 & #2',
      'Dual-Belt Filter Press (2.0m)',
      'High-G Decanter Centrifuge',
      'Low-Temp Thermal Belt Dryer',
    ],
    kspcbConsentValidity: '2027-03-31',
    operationalStatus: 'OPTIMAL',
  },
  {
    id: 'plant-doddaballapur',
    name: 'Doddaballapur Integrated Textile CETP',
    shortCode: 'DOD-TEX-CETP',
    cluster: 'Doddaballapur Apparel Park',
    capacityM3Day: 3500,
    currentThroughputM3Day: 3120,
    treatmentType: 'CENTRALIZED_CETP',
    primaryEquipment: [
      'Equalization Tank with Air Grid',
      'Biological Activated Sludge Basins',
      'Dissolved Air Flotation (DAF)',
      'Rotary Drum Sludge Thickener',
      'Multi-Roll Belt Presses',
    ],
    kspcbConsentValidity: '2026-12-31',
    operationalStatus: 'OPTIMAL',
  },
  {
    id: 'plant-bommasandra',
    name: 'Bommasandra Electro & PCB Treatment Facility',
    shortCode: 'BOM-ETP-03',
    cluster: 'Bommasandra / Electronic City',
    capacityM3Day: 650,
    currentThroughputM3Day: 580,
    treatmentType: 'CAPTIVE_ETP',
    primaryEquipment: [
      'Hexavalent Chromium Reduction Pit',
      'Heavy Metal Hydroxide Coagulation Chamber',
      'Plate & Frame Membrane Filter Press',
      'Sludge Cake Storage Silo',
    ],
    kspcbConsentValidity: '2027-08-15',
    operationalStatus: 'DEGRADED_PERFORMANCE',
  },
];
