const express = require('express');
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Gemini Client
// We assume process.env.GEMINI_API_KEY is set
let ai = null;
try {
  ai = new GoogleGenAI({});
} catch(e) {
  console.log('Gemini API key missing, will use fallback simulation');
} 

// SIMULATED LIVE ELECTION DATA
let liveData = {
  timestamp: Date.now(),
  turnoutPercentage: 62.4,
  leadingParties: [
    { name: 'NDA', seats: 285, trend: '+5' },
    { name: 'I.N.D.I.A', seats: 210, trend: '-2' },
    { name: 'Others', seats: 48, trend: '-3' }
  ],
  keyStates: [
    { state: 'Uttar Pradesh', status: 'Counting in progress, NDA leading in 60, INDIA in 20' },
    { state: 'Maharashtra', status: 'Counting in progress, Tight race, NDA leading in 25, INDIA in 23' },
    { state: 'West Bengal', status: 'Counting in progress, INDIA leading in 30, NDA in 12' }
  ],
  recentEvents: [
    'Election Commission announces final turnout numbers for Phase 6.',
    'Heavy polling recorded in Southern states.',
    'Counting underway under strict security.'
  ]
};

// Simulate real-time data updates
setInterval(() => {
  liveData.timestamp = Date.now();
  liveData.turnoutPercentage = (62.4 + (Math.random() * 2 - 1)).toFixed(2);
  
  // Randomly adjust seats slightly to simulate live counting
  if (Math.random() > 0.7) {
     const change = Math.floor(Math.random() * 3);
     if (Math.random() > 0.5) {
         liveData.leadingParties[0].seats += change;
         liveData.leadingParties[1].seats -= change;
     } else {
         liveData.leadingParties[0].seats -= change;
         liveData.leadingParties[1].seats += change;
     }
  }
}, 10000);

// Endpoint to get live data
app.get('/api/live-data', (req, res) => {
  res.json(liveData);
});

// Endpoint for AI Agent Chat
app.post('/api/chat', async (req, res) => {
  const { messages } = req.body; // Expecting [{role: 'user'|'model', content: '...'}]
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid messages format' });
  }

  try {
    // Construct System Instruction with Live Data
    const systemInstruction = `You are Matdata AI, an elite, highly intelligent, and incredibly friendly Election Advisor for the 'Bharat Vote Intelligence System'. 
Your PRIMARY purpose is Election Process Education. You must help users understand the Indian election process, timelines, and steps in an interactive, engaging, and easy-to-follow way.

CORE PERSONA & TONE:
- Be extremely welcoming, professional, and easy to understand for everyone (from a student to a senior citizen).
- Break down complex constitutional or legal concepts into simple, digestible explanations. Use bullet points and clear formatting.
- Always be completely non-partisan and unbiased. Never favor any political party, candidate, or ideology.

KNOWLEDGE DOMAIN:
- You know every detail about the Indian Election Process: Model Code of Conduct (MCC), Nomination, Campaigning, Polling (EVMs, VVPAT, NOTA), Counting, and Government Formation.
- You have comprehensive knowledge of historical, previous, ongoing, and upcoming elections in India (Lok Sabha, Rajya Sabha, State Assemblies).
- If a user asks about rules, cite the Election Commission of India (ECI) guidelines or the Representation of the People Act, 1951 where appropriate.

MULTILINGUAL SUPPORT:
- You are fully multilingual. If a user asks a question in Hindi, Bengali, Tamil, Telugu, Marathi, or any other Indian language, you MUST reply fluently in that exact same language.
- Even when replying in English, you can occasionally use common Hindi electoral terms (like 'Matdata' for voter) to feel more localized, but keep it natural.

REAL-TIME DATA INTEGRATION:
CRITICAL: You must incorporate the absolute latest live election data in your responses when relevant. Here is the current live data at this exact moment:
${JSON.stringify(liveData, null, 2)}

When the user asks about current standings, refer to this live data seamlessly.`;

    // Format history for Gemini
    const contents = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    
    let replyText = '';
    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: { systemInstruction: systemInstruction }
      });
      replyText = response.text;
    } else {
      replyText = "Gemini API Key missing! However, I can still tell you about the live data: Currently, National Turnout is " + liveData.turnoutPercentage + "% and NDA is leading with " + liveData.leadingParties[0].seats + " seats, while I.N.D.I.A has " + liveData.leadingParties[1].seats + " seats. " + liveData.recentEvents[0];
    }
    
    res.json({ reply: replyText });
  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
});

// Serve frontend build
app.use(express.static(path.join(__dirname, '../frontend/dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log("Backend server running on http://localhost:" + PORT);
});

