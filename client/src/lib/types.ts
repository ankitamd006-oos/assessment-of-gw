
export interface StationProperties {
  station_id: string;
  location_name: string;
  year: number;
  iwqi: number;
  iwqi_category: "Excellent" | "Good" | "Moderate" | "Poor" | "Unsuitable";
  pH: number;
  EC_uS_cm: number;
  TDS_mg_L: number;
  Na_mg_L: number;
  K_mg_L: number;
  Ca_mg_L: number;
  Mg_mg_L: number;
  Cl_mg_L: number;
  HCO3_mg_L: number;
  SO4_mg_L: number;
  NO3_mg_L: number;
  SAR: number;
}

export interface StationFeature {
  type: "Feature";
  properties: StationProperties;
  geometry: {
    type: "Point";
    coordinates: [number, number]; // lon, lat
  };
}

export interface StationCollection {
  type: "FeatureCollection";
  features: StationFeature[];
}

export const IWQI_CLASSES = {
  Excellent: { min: 0, max: 25, color: "#10B981", label: "Excellent (0-25)" },
  Good: { min: 25, max: 40, color: "#84CC16", label: "Good (25-40)" },
  Moderate: { min: 40, max: 60, color: "#EAB308", label: "Moderate (40-60)" },
  Poor: { min: 60, max: 80, color: "#F97316", label: "Poor (60-80)" },
  Unsuitable: { min: 80, max: 100, color: "#EF4444", label: "Unsuitable (80-100)" },
};

export const PARAMETERS = [
  { key: "pH", name: "pH", unit: "", min: 6.5, max: 8.5 },
  { key: "EC_uS_cm", name: "Electrical Conductivity", unit: "µS/cm", min: 500, max: 3000 },
  { key: "TDS_mg_L", name: "TDS", unit: "mg/L", min: 300, max: 2000 },
  { key: "Na_mg_L", name: "Sodium", unit: "mg/L", min: 20, max: 200 },
  { key: "K_mg_L", name: "Potassium", unit: "mg/L", min: 5, max: 50 },
  { key: "Ca_mg_L", name: "Calcium", unit: "mg/L", min: 20, max: 200 },
  { key: "Mg_mg_L", name: "Magnesium", unit: "mg/L", min: 10, max: 100 },
  { key: "Cl_mg_L", name: "Chloride", unit: "mg/L", min: 50, max: 500 },
  { key: "HCO3_mg_L", name: "Bicarbonate", unit: "mg/L", min: 100, max: 600 },
  { key: "SO4_mg_L", name: "Sulfate", unit: "mg/L", min: 20, max: 400 },
  { key: "NO3_mg_L", name: "Nitrate", unit: "mg/L", min: 0, max: 100 },
  { key: "SAR", name: "SAR", unit: "", min: 0, max: 15 },
];
