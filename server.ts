import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Google GenAI client lazily or when env key exists
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not configured.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "AI Solution Architect",
    timestamp: new Date().toISOString(),
  });
});

// Primary Recommendation API Endpoint
app.post("/api/architect/recommend", async (req, res) => {
  try {
    const requirements = req.body;
    if (!requirements || !requirements.title || !requirements.description) {
      return res.status(400).json({ error: "Missing title or description in project requirements." });
    }

    const ai = getGenAI();

    const systemPrompt = `You are a Principal Enterprise Solution Architect with 20+ years of software architecture experience across AWS, GCP, Azure, On-Premises, Microservices, Serverless, and Monolithic systems.
You analyze software project requirements and output a comprehensive, production-grade architectural blueprint.

Analyze the given project requirements carefully:
- Title: ${requirements.title}
- Description: ${requirements.description}
- Domain: ${requirements.domain}
- Target Audience: ${requirements.targetAudience}
- Expected Active Users/Scale: ${requirements.expectedUsers}
- Team Size: ${requirements.teamSize}
- Team Experience: ${requirements.teamExperience}
- Budget Tier: ${requirements.budget}
- Deadline: ${requirements.deadline}
- Compliance Constraints: ${Array.isArray(requirements.compliance) ? requirements.compliance.join(", ") : "None"}
- Required Features: ${Array.isArray(requirements.requiredFeatures) ? requirements.requiredFeatures.join(", ") : "None"}
- Preferred Tech: ${requirements.preferredTech || "None specified"}
- Performance Goals: ${requirements.performanceGoals || "Standard performance"}

Rules:
1. Recommend the most appropriate Architecture Pattern (e.g. 'Event-Driven Microservices', 'Modular Monolith', 'Serverless API & Edge Database', 'Layered Monolith', 'Micro-Frontends + CQRS', 'Jamstack with Cloud Functions').
2. Provide technical justifications that directly reflect the user's budget, team experience, scale, and deadline instead of generic slogans.
3. Compare 3 architecture options (The recommended one + 2 realistic alternatives) across latency, dev speed, scalability, cost, and maintenance.
4. List itemized component costs for 3 scale tiers: Low Scale (0-10k), Mid Scale (10k-100k), Enterprise (100k+ users).
5. Build a 5-6 Sprint Plan with specific deliverables for developers.
6. Design 8 to 12 dynamic architecture blueprint nodes and connecting directed edges for system visualization.
7. Perform risk analysis covering technical, operational, security, cost, and lock-in risks.`;

    const prompt = `Generate a structured architectural blueprint JSON for this software project.
Ensure the response adheres strictly to JSON format with the following keys:
{
  "recommendedPattern": "String (e.g. Modular Monolith / Event-Driven Microservices)",
  "executiveSummary": "String (2-3 paragraph executive summary explaining the vision and key architectural pillars)",
  "keyArchitecturalDecisions": ["Decision 1...", "Decision 2...", "Decision 3..."],
  "techStack": [
    {
      "category": "Frontend | Backend | Database | Cache & Queue | Auth & Security | Cloud & Hosting | DevOps & CI/CD | Monitoring & Logs",
      "name": "String (e.g. React 19 / Python FastAPI / PostgreSQL 16)",
      "version": "String",
      "whySelected": "Detailed technical rationale",
      "whyNotAlternatives": "Explicit explanation of why popular alternatives were rejected for this project",
      "pros": ["Pro 1", "Pro 2"],
      "cons": ["Trade-off 1", "Trade-off 2"]
    }
  ],
  "diagramNodes": [
    {
      "id": "node-1",
      "label": "Name of Component",
      "type": "client | gateway | service | database | cache | queue | auth | cloud | external",
      "layer": "Client | API Gateway | Services | Data Layer | Infrastructure",
      "description": "Responsibility of this component",
      "techName": "Framework/Technology",
      "protocol": "Protocol used (e.g. HTTPS, gRPC, AMQP, TLS)"
    }
  ],
  "diagramEdges": [
    {
      "from": "node-1",
      "to": "node-2",
      "label": "Action/Data Flow",
      "protocol": "Protocol"
    }
  ],
  "tradeOffComparisons": [
    {
      "patternName": "String",
      "isRecommended": true/false,
      "summary": "String",
      "latency": "Ultra Low | Low | Moderate | High",
      "developmentSpeed": "Fast (Days) | Moderate (Weeks) | Slow (Months)",
      "scalabilityCeiling": "High | Very High | Infinite / Edge",
      "operationalCost": "Low ($) | Medium ($$) | High ($$$)",
      "maintenanceComplexity": "Low | Medium | High",
      "bestSuitedFor": "String"
    }
  ],
  "sprintPlan": [
    {
      "sprintNumber": 1,
      "phaseName": "Phase Title",
      "durationWeeks": 2,
      "goals": ["Goal 1", "Goal 2"],
      "tasks": [
        { "taskName": "Task description", "ownerRole": "Backend Lead / Frontend Dev / DevOps", "complexity": "Easy | Medium | Hard" }
      ],
      "deliverables": ["Deliverable 1", "Deliverable 2"]
    }
  ],
  "totalEstimatedWeeks": 12,
  "costEstimations": [
    {
      "component": "Category (e.g. App Hosting, Managed Database, Redis, CDN)",
      "serviceName": "e.g. AWS ECS / Cloud Run / Supabase / Vercel",
      "lowScaleCost": 15,
      "midScaleCost": 150,
      "enterpriseScaleCost": 1200,
      "notes": "Cost calculation notes"
    }
  ],
  "riskAnalysis": [
    {
      "id": "risk-1",
      "category": "Technical | Operational | Security | Vendor Lock-in | Cost Spikes",
      "riskDescription": "Description of risk",
      "severity": "High | Medium | Low",
      "probability": "High | Medium | Low",
      "mitigationStrategy": "Step by step mitigation plan"
    }
  ],
  "architectNotes": "Actionable advice for the development lead"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: [systemPrompt, prompt],
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const rawText = response.text || "{}";
    let parsedData: any;
    try {
      parsedData = JSON.parse(rawText);
    } catch (parseErr) {
      console.error("Failed to parse Gemini response JSON:", rawText);
      return res.status(500).json({ error: "Failed to generate structured architecture JSON from AI model." });
    }

    const reportId = `arch_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const fullReport = {
      id: reportId,
      createdAt: new Date().toISOString(),
      requirements,
      recommendedPattern: parsedData.recommendedPattern || "Modular Monolith",
      executiveSummary: parsedData.executiveSummary || "Recommended architecture tailored for project scope.",
      keyArchitecturalDecisions: parsedData.keyArchitecturalDecisions || [],
      techStack: parsedData.techStack || [],
      diagramNodes: parsedData.diagramNodes || [],
      diagramEdges: parsedData.diagramEdges || [],
      tradeOffComparisons: parsedData.tradeOffComparisons || [],
      sprintPlan: parsedData.sprintPlan || [],
      totalEstimatedWeeks: parsedData.totalEstimatedWeeks || 8,
      costEstimations: parsedData.costEstimations || [],
      riskAnalysis: parsedData.riskAnalysis || [],
      generatedCodeFiles: [], // Client populates using starter bundle generator
      architectNotes: parsedData.architectNotes || "Keep initial architecture modular and monitor performance bottleneck indicators.",
    };

    return res.json(fullReport);
  } catch (error: any) {
    console.error("Error in /api/architect/recommend:", error);
    return res.status(500).json({ error: error.message || "An unexpected error occurred while generating architecture recommendation." });
  }
});

// Solution Architect Q&A Chat Assistant API Endpoint
app.post("/api/architect/chat", async (req, res) => {
  try {
    const { report, userMessage, chatHistory } = req.body;
    if (!userMessage) {
      return res.status(400).json({ error: "Message is required." });
    }

    const ai = getGenAI();

    const systemInstruction = `You are a World-Class Solution Architect consulting on a software project.
Current Project Title: "${report?.requirements?.title || 'Software Application'}"
Architecture Pattern: "${report?.recommendedPattern || 'Modular Monolith'}"
Domain: "${report?.requirements?.domain || 'General'}"
Tech Stack Highlights: ${report?.techStack?.map((t: any) => `${t.category}: ${t.name}`).join(", ") || "Standard Fullstack"}

Your role:
- Answer specific technical questions about why choices were made, how to implement database migrations, scale microservices, optimize costs, enforce security, handle OAuth/JWT, or debug high concurrency.
- Provide clear, direct, expert guidance with practical code snippets (Python, TypeScript, SQL, Docker, Terraform) when relevant.
- Be concise, clear, encouraging, and authoritative.`;

    const chat = ai.chats.create({
      model: "gemini-3.6-flash",
      config: {
        systemInstruction,
        temperature: 0.3,
      },
    });

    // Feed recent history
    if (Array.isArray(chatHistory)) {
      for (const msg of chatHistory.slice(-6)) {
        if (msg.sender === "user") {
          await chat.sendMessage({ message: msg.content });
        }
      }
    }

    const response = await chat.sendMessage({ message: userMessage });
    return res.json({ reply: response.text || "I have analyzed your query." });
  } catch (error: any) {
    console.error("Error in /api/architect/chat:", error);
    return res.status(500).json({ error: error.message || "Failed to process architect chat query." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
