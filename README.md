# Bharat Vote Intelligence System (BVIS)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.x-61DAFB.svg?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-20.x-339933.svg?logo=node.js)
![Gemini AI](https://img.shields.io/badge/Powered_by-Google_Gemini-4285F4.svg?logo=google)

**BVIS (Bharat Vote Intelligence System)** is a state-of-the-art, full-stack civic education and real-time election tracking platform. Designed with a hyper-modern, AAA-quality "Command Center" aesthetic, it empowers Indian citizens to understand their democratic rights, track live election metrics, and converse with **Matdata AI**, a non-partisan, multilingual civic advisor.

---

## 🌟 Key Features

*   **Matdata AI Advisor**: A highly context-aware, non-partisan AI assistant powered by Google Gemini. It educates users on the Election Commission of India (ECI), Model Code of Conduct (MCC), EVMs, and constitutional articles.
*   **Multilingual Support**: Seamlessly switch the AI's language (English, Hindi, Bengali, Telugu, Marathi, Tamil) via an intuitive dropdown menu.
*   **Live Election Telemetry**: Real-time polling data, national turnout percentages, and dynamic event tickers simulated by an Express backend.
*   **AAA-Quality Visual Design**:
    *   **Premium Typography**: Utilizes *Space Grotesk* for striking headers and *Outfit* for futuristic, highly readable UI elements.
    *   **Glassmorphism & HUD Interface**: Translucent, blurred glass cards with deep drop-shadows create a high-fidelity intelligence dashboard.
    *   **Interactive Fluid Animations**: Staggered fade-ins, hover-lift physics, and pulsing live-indicators.
    *   **Custom SVG Party Emblems**: Hand-crafted, realistic SVG logos for major Indian political alliances and parties (NDA/BJP, INDIA/INC, TMC, etc.).

---

## 🏗️ System Architecture

The project is structured as a monorepo containing both the frontend and backend services:

*   **Frontend (`/frontend`)**: Built with **React** and **Vite**. Styling is handled via highly optimized, framework-agnostic Vanilla CSS utilizing CSS variables and keyframe animations.
*   **Backend (`/backend`)**: A **Node.js** and **Express** server acting as the central intelligence hub. It serves the simulated live telemetry data (`/api/live-data`) and orchestrates the connection to the Google GenAI SDK (`/api/chat`).

---

## 🚀 Getting Started

Follow these steps to run the BVIS platform on your local machine.

### Prerequisites
*   [Node.js](https://nodejs.org/) (v18 or higher recommended)
*   A Google Gemini API Key

### 1. Clone & Install Dependencies

Open your terminal and navigate to the project directory:

```bash
cd "Prompt war project 2"

# Install Backend Dependencies
cd backend
npm install

# Install Frontend Dependencies
cd ../frontend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` directory and add your Google Gemini API key:

```env
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
```

### 3. Start the Development Servers

You need to run both the backend and frontend simultaneously. Open two separate terminal windows.

**Terminal 1: Start the Backend Server**
```bash
cd "Prompt war project 2/backend"
npm start
```
*(The backend will run on `http://localhost:3000`)*

**Terminal 2: Start the Frontend Application**
```bash
cd "Prompt war project 2/frontend"
npm run dev
```
*(The frontend will run on `http://localhost:5173`)*

### 4. Explore the Platform
Open your browser and navigate to [http://localhost:5173](http://localhost:5173). 
Explore the Voter Journey, the State Party Map, and ask the AI Advisor a question in your native language!

---

## 🛡️ Disclaimer
This project is an educational and technological demonstration. It is not officially affiliated with the Election Commission of India (ECI). Always rely on official sources like [eci.gov.in](https://eci.gov.in) for legal and procedural matters regarding Indian elections.
