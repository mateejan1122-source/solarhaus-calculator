
export enum Step {
  Region = 1,
  Integrated = 2,
  Result = 3
}

// Fix: Changed 'Yellow' to 'Orange' to resolve type mismatch errors in constants.ts
export type ClimateZone = 'Red' | 'Orange' | 'Blue';
export type Region = 'A' | 'B' | 'C';

export interface CalculatorData {
  state: string | null;
  region: Region | null;
  climateZone: ClimateZone | null;
  sunHours: number;
  roofType: string | null;
  roofFactor: number;
  hausstrom: number;
  heizstrom: number;
  eVahrzeug: number;
}