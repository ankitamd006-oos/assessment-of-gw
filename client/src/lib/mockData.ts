import { StationCollection, StationFeature, IWQI_CLASSES } from "./types";

const KOLAR_CENTER_LAT = 13.13;
const KOLAR_CENTER_LON = 78.13;

function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function getIWQICategory(value: number): "Excellent" | "Good" | "Moderate" | "Poor" | "Unsuitable" {
  if (value <= 25) return "Excellent";
  if (value <= 40) return "Good";
  if (value <= 60) return "Moderate";
  if (value <= 80) return "Poor";
  return "Unsuitable";
}

const LOCATIONS = [
  "Mulbagal", "Bangarapet", "Kolar Gold Fields", "Malur", "Srinivaspur",
  "Vemagal", "Narsapura", "Tekal", "Bethamangala", "Robertsonpet",
  "Kyasamballi", "Budikote", "Guttahalli", "Huthur", "Sugatur",
  "Vakkaleri", "Masti", "Kamasamudram", "Yeldur", "Ronur"
];

const BASE_STATIONS = LOCATIONS.map((name, i) => ({
  id: `STN-${100 + i}`,
  name,
  lat: KOLAR_CENTER_LAT + randomInRange(-0.15, 0.15),
  lon: KOLAR_CENTER_LON + randomInRange(-0.15, 0.15),
}));

export function generateGeoJSON(year: number): StationCollection {
  const features: StationFeature[] = BASE_STATIONS.map((station) => {
    // Simulate some trend: decreasing quality (increasing IWQI) over years generally
    const baseIWQI = randomInRange(20, 70); 
    const trend = (year - 2020) * randomInRange(0, 5); // Worsening over time
    const iwqi = Math.min(99, Math.max(10, baseIWQI + trend + randomInRange(-5, 5)));
    
    return {
      type: "Feature",
      properties: {
        station_id: station.id,
        location_name: station.name,
        year,
        iwqi: Math.round(iwqi),
        iwqi_category: getIWQICategory(iwqi),
        pH: parseFloat(randomInRange(6.5, 8.5).toFixed(2)),
        EC_uS_cm: Math.round(randomInRange(500, 3000)),
        TDS_mg_L: Math.round(randomInRange(300, 2000)),
        Na_mg_L: Math.round(randomInRange(20, 200)),
        K_mg_L: parseFloat(randomInRange(5, 50).toFixed(1)),
        Ca_mg_L: Math.round(randomInRange(20, 200)),
        Mg_mg_L: Math.round(randomInRange(10, 100)),
        Cl_mg_L: Math.round(randomInRange(50, 500)),
        HCO3_mg_L: Math.round(randomInRange(100, 600)),
        SO4_mg_L: Math.round(randomInRange(20, 400)),
        NO3_mg_L: parseFloat(randomInRange(0, 100).toFixed(1)),
        SAR: parseFloat(randomInRange(0, 15).toFixed(2)),
      },
      geometry: {
        type: "Point",
        coordinates: [station.lon, station.lat],
      },
    };
  });

  return {
    type: "FeatureCollection",
    features,
  };
}

export const data2020 = generateGeoJSON(2020);
export const data2022 = generateGeoJSON(2022);
export const data2024 = generateGeoJSON(2024);
