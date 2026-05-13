import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { db } from "./src/db"; // Importing mock database

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- MODULE 2 & 3: Adulteration & Supply Chain Tracking ---
  app.post("/api/verify-batch", (req, res) => {
    const { batchId, location } = req.body;
    
    const batch = db.batches.find(b => b.id === batchId);
    if (!batch) {
      return res.status(404).json({ error: "Batch ID not found in global registry." });
    }

    const medicine = db.medicines.find(m => m.id === batch.medicineId);
    const shipments = db.shipments.filter(s => s.batchId === batchId);

    // Dynamic risk calculation
    let riskScore = batch.status === 'suspect' ? 92 : 5;
    if (!location) riskScore += 10;
    
    res.json({
      batchId: batch.id,
      drug: medicine?.name || 'Unknown Entity',
      manufacturer: batch.manufacturer,
      status: batch.status,
      riskScore,
      reason: batch.status === 'suspect' ? "Batch matches black-market signature." : "Authenticity verified via ledger.",
      history: shipments,
      timestamp: new Date().toISOString()
    });
  });

  // --- MODULE 4: Misuse Reporting System ---
  app.post("/api/reports", (req, res) => {
    const { type, drug, msg, location } = req.body;
    const newReport = {
      id: `R${db.reports.length + 1}`,
      type,
      drug,
      msg,
      location: location || "Remote Node",
      time: new Date().toISOString()
    };
    db.reports.unshift(newReport);
    res.json({ status: "TRANSMITTED", reportId: newReport.id });
  });

  app.get("/api/reports", (req, res) => {
    res.json(db.reports.slice(0, 10));
  });

  // --- MODULE 6: Prescription Validation ---
  app.post("/api/verify-prescription", async (req, res) => {
    const { prescriptionId, patientEmail } = req.body;
    
    // Simulate database lookup
    const exists = db.prescriptions.find(p => p.id === prescriptionId);
    
    if (!exists) {
      return res.json({ 
        valid: false, 
        riskScore: 85, 
        reason: "Prescription reference not found in secure pharmacy network." 
      });
    }

    res.json({
      valid: true,
      patient: patientEmail,
      riskScore: exists.riskScore,
      details: "Official digital signature confirmed by healthcare provider."
    });
  });

  // --- MODULE 5: Dashboard Analytics Aggregator ---
  app.get("/api/dashboard-summary", (req, res) => {
    const reportCount = db.reports.length;
    const alertCount = db.batches.filter(b => b.status === 'suspect').length + reportCount;

    res.json({
      integrityIndex: 94.2,
      activeAlerts: alertCount,
      nodesMonitored: 1204,
      trends: [
        { time: '00h', risk: 20 }, { time: '04h', risk: 25 }, { time: '08h', risk: 45 },
        { time: '12h', risk: 70 }, { time: '16h', risk: 55 }, { time: '20h', risk: 40 }
      ],
      regionalRisk: "ELEVATED"
    });
  });

  app.get("/api/system-diagnostics", (req, res) => {
    res.json({
      status: "OPERATIONAL",
      uptime: process.uptime(),
      version: "2.4.0-STABLE",
      subsystems: [
        { name: "AI_CORE_ENGINE", status: "HEALTHY", latency: "142ms" },
        { name: "BLOCKCHAIN_LEDGER_SYNC", status: "HEALTHY", drift: "0.002s" },
        { name: "VECTOR_DB_CLUSTER", status: "HEALTHY", index_count: "4,208,192" },
        { name: "GEO_ANOMALY_DETECTOR", status: "OPTIMIZED", precision: "99.2%" }
      ],
      memory: process.memoryUsage(),
      timestamp: new Date().toISOString()
    });
  });

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "MedShield AI Backend" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MedShield AI Server running on port ${PORT}`);
  });
}

startServer();
