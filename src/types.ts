export interface User {
  uid: string;
  email: string;
  role: 'consumer' | 'pharmacy' | 'regulator' | 'manufacturer' | 'distributor';
  displayName?: string;
}

export interface Drug {
  id: string;
  name: string;
  manufacturer: string;
  description: string;
  sideEffects: string[];
}

export interface Batch {
  id: string;
  drugId: string;
  status: 'released' | 'suspect' | 'recalled' | 'verified';
  productionDate: string;
  expiryDate: string;
  atLocation: string;
}

export interface InteractionResult {
  riskScore: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  explanation: string;
  detectedInteractions: string[];
}
