import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

// Local Fallback Dataset for Drug Interactions
const MOCK_INTERACTIONS: Record<string, any> = {
  "paracetamol+ibuprofen": {
    riskScore: 35,
    severity: "low",
    explanation: "Safe in recommended doses. Monitor total dose of each component.",
    interactions: ["Increased risk of gastrointestinal irritation if taken long-term."]
  },
  "aspirin+warfarin": {
    riskScore: 95,
    severity: "critical",
    explanation: "Both medications prevent blood clotting; combining them severely increases risk of major internal bleeding.",
    interactions: ["Potentiation of anticoagulant effect.", "Severe hemorrage risk."]
  },
  "alcohol+paracetamol": {
    riskScore: 88,
    severity: "high",
    explanation: "Alcohol increases the production of toxic metabolites from paracetamol, potentially causing acute liver failure.",
    interactions: ["Hepatotoxicity risk.", "Acute liver damage."]
  }
};

export async function analyzeInteractions(drugs: string) {
  const normalizedInput = drugs.toLowerCase().replace(/\s+/g, "");
  
  // Check local cache/mock first for speed/reliability
  for (const key in MOCK_INTERACTIONS) {
    const parts = key.split("+");
    if (normalizedInput.includes(parts[0]) && normalizedInput.includes(parts[1])) {
      return MOCK_INTERACTIONS[key];
    }
  }

  if (!process.env.GEMINI_API_KEY) {
     return {
        riskScore: 45,
        severity: "medium",
        explanation: "### Intelligence Sync Warning\n\nGEMINI_API_KEY is missing. System fallback engaged. General safety protocols apply. Consult a professional physician.",
        interactions: ["Standard safety protocol: avoid unregulated medications.", "Monitor for unexpected side effects."]
     };
  }

  try {
    const prompt = `
      Analyze these medicines: ${drugs}.
      Identify harmful interactions, toxicity risks, and contraindications.
      Return a JSON response with:
      - riskScore (number 0-100)
      - severity (string: low, medium, high, critical)
      - explanation (string: clinical markdown)
      - interactions (array of strings: warnings)
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER },
            severity: { type: Type.STRING },
            explanation: { type: Type.STRING },
            interactions: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["riskScore", "severity", "explanation", "interactions"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Interaction Analysis Error:", error);
    return {
      riskScore: 45,
      severity: "medium",
      explanation: "### Intelligence Sync Warning\n\nThe medical AI encountered a processing delay. System fallback engaged. General safety protocols apply. Consult a professional physician.",
      interactions: ["Standard safety protocol: avoid unregulated medications.", "Monitor for unexpected side effects."]
    };
  }
}

export async function getClusterAnalysis() {
  if (!process.env.GEMINI_API_KEY) {
    return {
      summary: "Static analysis fallback: Unusual activity detected in Sector 7 supply lines.",
      clusters: [
        { name: "BATCH_ANOMALY_ALPHA", risk: "CRITICAL", findings: "Inconsistent molecular signatures in Batch S-402" },
        { name: "ROUTE_DIVERGENCE_BETA", risk: "HIGH", findings: "Shipment 992 bypassed standard verification node in Berlin" }
      ],
      timestamp: new Date().toISOString()
    };
  }

  try {
    const prompt = `
      Generate a technical AI cluster analysis report for a pharmaceutical security platform.
      Focus on:
      1. Vector anomalies in supply chain routes.
      2. Clustered side-effect reports for specific batches.
      3. Geographical hotspots for prescription fraud.
      Return a JSON with:
      - summary (string)
      - clusters (array of { name (string), risk (string), findings (string) })
      - timestamp (ISO string)
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            clusters: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  risk: { type: Type.STRING },
                  findings: { type: Type.STRING }
                }
              } 
            },
            timestamp: { type: Type.STRING }
          },
          required: ["summary", "clusters", "timestamp"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Cluster Analysis Error:", error);
    return {
      summary: "Static analysis fallback: Unusual activity detected in Sector 7 supply lines.",
      clusters: [
        { name: "BATCH_ANOMALY_ALPHA", risk: "CRITICAL", findings: "Inconsistent molecular signatures in Batch S-402" },
        { name: "ROUTE_DIVERGENCE_BETA", risk: "HIGH", findings: "Shipment 992 bypassed standard verification node in Berlin" }
      ],
      timestamp: new Date().toISOString()
    };
  }
}
