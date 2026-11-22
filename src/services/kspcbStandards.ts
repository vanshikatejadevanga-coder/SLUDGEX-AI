import { ComplianceThreshold } from '../types/compliance';

export const KSPCB_HAZARDOUS_LIMITS: Record<string, ComplianceThreshold> = {
  chromium_hexavalent: {
    parameter: 'Hexavalent Chromium (Cr VI)',
    chemicalSymbol: 'Cr⁶⁺',
    maxPermissibleLimitPpm: 50.0,
    unit: 'mg/kg (dry)',
    sourceRegulation: 'KSPCB Schedule II / CPCB Hazardous Waste Rules 2016',
    description: 'Highly carcinogenic heavy metal from electroplating and tanning ETPs.',
  },
  cadmium: {
    parameter: 'Cadmium',
    chemicalSymbol: 'Cd',
    maxPermissibleLimitPpm: 50.0,
    unit: 'mg/kg (dry)',
    sourceRegulation: 'CPCB Schedule II Class A Concentration Limits',
    description: 'Extremely bioaccumulative heavy metal; restricted from open land disposal.',
  },
  lead: {
    parameter: 'Lead',
    chemicalSymbol: 'Pb',
    maxPermissibleLimitPpm: 100.0,
    unit: 'mg/kg (dry)',
    sourceRegulation: 'KSPCB Hazardous Waste Management Guideline 2016',
    description: 'Neurotoxic metal from battery recycling and pigment synthesis effluent.',
  },
  nickel: {
    parameter: 'Nickel',
    chemicalSymbol: 'Ni',
    maxPermissibleLimitPpm: 500.0,
    unit: 'mg/kg (dry)',
    sourceRegulation: 'CPCB Schedule II Class B Standards',
    description: 'Prevalent in stainless steel processing and catalytic synthesis sludge.',
  },
  arsenic: {
    parameter: 'Arsenic',
    chemicalSymbol: 'As',
    maxPermissibleLimitPpm: 50.0,
    unit: 'mg/kg (dry)',
    sourceRegulation: 'CPCB Schedule II Class A Concentration Limits',
    description: 'High toxicity metalloid strictly prohibited from non-lined containment.',
  },
  mercury: {
    parameter: 'Mercury',
    chemicalSymbol: 'Hg',
    maxPermissibleLimitPpm: 20.0,
    unit: 'mg/kg (dry)',
    sourceRegulation: 'Minamata Convention / KSPCB Hazardous Waste Norms',
    description: 'Volatile heavy metal requiring specialized retort recovery or high-density encapsulation.',
  },
  copper: {
    parameter: 'Copper',
    chemicalSymbol: 'Cu',
    maxPermissibleLimitPpm: 5000.0,
    unit: 'mg/kg (dry)',
    sourceRegulation: 'CPCB Schedule II Class B Secondary Norms',
    description: 'Common in PCB etching and electrical component manufacturing effluent.',
  },
};

export const VALORIZATION_CRITERIA = {
  cementCoProcessing: {
    minGcvKcalKg: 2500,
    maxChlorinePercent: 0.5,
    maxMoisturePercent: 30,
    maxSulfurPercent: 1.5,
    description: 'High calorific value hazardous organic sludge suitable for cement kiln co-incineration in Bagalkot / Gulbarga clusters.',
  },
  ecoPaversAndBricks: {
    maxHeavyMetalToxicityScore: 25,
    minSilicaAluminaPercent: 40,
    maxOrganicFractionPercent: 8,
    description: 'Inorganic alum/ferric sludge from water clarification or low-metal CETPs suitable for stabilized geopolymer pavers.',
  },
  bioMethanation: {
    minOrganicFractionPercent: 65,
    maxHeavyMetalsSumPpm: 200,
    phRange: [6.8, 7.8],
    description: 'Food processing and non-toxic textile biosludge suitable for anaerobic digestion producing bio-CNG in Karnataka.',
  },
};
