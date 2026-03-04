
import { Region, ClimateZone } from './types';

export interface StateConfig {
  region: Region;
  zone: ClimateZone;
  hours: number;
  color: string;
}

// Solid Color Hex Codes per User Request:
// Red: #EF4444
// Orange: #F97316
// Blue: #3B82F6

export const GERMAN_STATE_DATA: Record<string, StateConfig> = {
  // Region A (Süd)
  'Bayern': { region: 'A', zone: 'Red', hours: 1650, color: '#EF4444' },
  'Baden-Württemberg': { region: 'A', zone: 'Red', hours: 1650, color: '#EF4444' },
  'Rheinland-Pfalz': { region: 'A', zone: 'Orange', hours: 1550, color: '#F97316' },
  'Saarland': { region: 'A', zone: 'Blue', hours: 1450, color: '#3B82F6' },

  // Region B (Mitte)
  'Sachsen': { region: 'B', zone: 'Red', hours: 1500, color: '#EF4444' },
  'Berlin': { region: 'B', zone: 'Red', hours: 1500, color: '#EF4444' },
  'Brandenburg': { region: 'B', zone: 'Red', hours: 1500, color: '#EF4444' },
  'Hessen': { region: 'B', zone: 'Orange', hours: 1450, color: '#F97316' },
  'Thüringen': { region: 'B', zone: 'Orange', hours: 1450, color: '#F97316' },
  'Sachsen-Anhalt': { region: 'B', zone: 'Orange', hours: 1450, color: '#F97316' },
  'Nordrhein-Westfalen': { region: 'B', zone: 'Blue', hours: 1350, color: '#3B82F6' },

  // Region C (Nord)
  'Mecklenburg-Vorpommern': { region: 'C', zone: 'Red', hours: 1350, color: '#EF4444' },
  'Niedersachsen': { region: 'C', zone: 'Orange', hours: 1250, color: '#F97316' },
  'Schleswig-Holstein': { region: 'C', zone: 'Blue', hours: 1150, color: '#3B82F6' },
  'Hamburg': { region: 'C', zone: 'Blue', hours: 1150, color: '#3B82F6' },
  'Bremen': { region: 'C', zone: 'Blue', hours: 1150, color: '#3B82F6' },
};

export const ROOF_FACTORS: Record<string, number> = {
  'saddle': 1.0,
  'flat': 0.9,
  'pult': 0.95,
  'other': 0.85,
};

export const COLORS = {
  active: '#4CAF50',
  orange: '#F97316',
  dark: '#1e293b',
};
