// Mock In-Memory Database for MedShield AI Hackathon MVP
// In a production app, this would be MongoDB or Firestore.

export const db = {
  users: [
    { id: 'u1', email: 'admin@medshield.ai', role: 'Admin' },
    { id: 'u2', email: 'pharmacy@sector7.com', role: 'Pharmacy' },
  ],
  medicines: [
    { id: 'm1', name: 'Amoxicillin', description: 'Broad-spectrum antibiotic', category: 'Antibiotic' },
    { id: 'm2', name: 'Lisinopril', description: 'ACE inhibitor for blood pressure', category: 'Cardiac' },
    { id: 'm3', name: 'Paracetamol', description: 'Pain relief', category: 'General' },
  ],
  batches: [
    { id: 'BAT-001', medicineId: 'm1', manufacturer: 'Biotech Labs', status: 'verified', expiry: '2026-12-01' },
    { id: 'BAT-002', medicineId: 'm2', manufacturer: 'Global Pharma', status: 'verified', expiry: '2025-06-15' },
    { id: 'SUS-FAKE-99', medicineId: 'm3', manufacturer: 'Unknown', status: 'suspect', expiry: '2024-01-01' },
  ],
  shipments: [
    { id: 'SHP-101', batchId: 'BAT-001', from: 'Manufacturer', to: 'Distributor', status: 'delivered' },
    { id: 'SHP-102', batchId: 'BAT-001', from: 'Distributor', to: 'Pharmacy Sector 7', status: 'in-transit' },
  ],
  reports: [
    { id: 'R1', type: 'Side Effect', drug: 'Lisinopril', msg: 'Severe dry cough reported in Batch L-92', location: 'London, UK', time: new Date().toISOString() },
  ],
  prescriptions: [
    { id: 'P-502', patientEmail: 'user@example.com', drugs: ['Amoxicillin'], status: 'verified', riskScore: 5 },
  ]
};
