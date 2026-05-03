const fs = require('fs');
const src = 'C:/Users/DELL/Downloads/india-election-platform.jsx';
const dst = 'C:/Prompt war project 2/frontend/src/App.jsx';

let str = fs.readFileSync(src, 'utf8');

// 1. LiveData import
str = str.replace(
  'import { useState, useEffect, useRef } from "react";',
  'import { useState, useEffect, useRef } from "react";\nimport LiveData from "./LiveData";'
);

// 2. Fonts
str = str.replace(/Cormorant\+Garamond.*?display=swap/g, "Outfit:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap");
str = str.replace(/'DM Sans', sans-serif;/g, "'Outfit', sans-serif;");
str = str.replace(/'Cormorant Garamond', serif;/g, "'Space Grotesk', sans-serif;");

// 3. CSS Animations
const anims = `
  /* ANIMATIONS */
  @keyframes slideUpFade { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .stagger-1 { animation: slideUpFade 0.5s ease forwards; opacity: 0; }
  .stagger-2 { animation: slideUpFade 0.5s ease 0.1s forwards; opacity: 0; }
  .hover-lift { transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s; }
  .hover-lift:hover { transform: translateY(-5px) scale(1.02); box-shadow: 0 12px 30px rgba(0,0,0,0.12); }
  .glass-card { background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.4); }
  .dark-glass { background: rgba(17, 16, 16, 0.6); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); }
`;
str = str.replace("body { background: var(--cream);", anims + "\n  body { background: var(--cream);");

// 4. Inject PartyLogo
const partyLogoStr = `
const PartyLogo = ({ party, size = 24 }) => {
  if (party === "NDA" || party === "BJP") return <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 4px 6px rgba(232,98,26,0.4))' }}><circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#E8621A" strokeWidth="3"/><path d="M50 20 C70 20, 85 45, 85 65 C85 85, 15 85, 15 65 C15 45, 30 20, 50 20 Z" fill="#E8621A" /><path d="M50 30 C60 30, 75 50, 75 70 C75 80, 25 80, 25 70 C25 50, 40 30, 50 30 Z" fill="#C4511A" /><path d="M50 40 C55 40, 65 60, 65 75 C65 80, 35 80, 35 75 C35 60, 45 40, 50 40 Z" fill="#FFF3EB" /></svg>;
  if (party === "INDIA" || party === "INC") return <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 4px 6px rgba(27,107,58,0.4))' }}><circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#1B6B3A" strokeWidth="3"/><path d="M30 80 C20 60, 25 40, 35 40 C40 40, 45 50, 45 50 C45 30, 50 25, 55 25 C60 25, 65 30, 65 50 C65 50, 70 40, 75 40 C80 40, 85 60, 70 80 Z" fill="#1B6B3A" /></svg>;
  if (party === "TMC") return <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 4px 6px rgba(96,208,255,0.4))' }}><circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#60D0FF" strokeWidth="3"/><path d="M30 70 Q50 30, 70 70 M40 70 Q50 40, 60 70" stroke="#60D0FF" strokeWidth="8" fill="none" strokeLinecap="round" /><circle cx="50" cy="30" r="6" fill="#60D0FF" /></svg>;
  return <svg width={size} height={size} viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#E5DDD0" stroke="#5C5753" strokeWidth="3"/><text x="50" y="65" fontSize="36" textAnchor="middle" fill="#5C5753" fontWeight="bold">{party.slice(0,2)}</text></svg>;
};

function Home({ setPage }) {`;
str = str.replace("function Home({ setPage }) {", partyLogoStr);

// 5. Replace Map state grid inner
str = str.replace(
  '<div key={s} className={`sp sp-${c}`}>{s}<br/><small>{p}</small></div>',
  '<div key={s} className={`sp sp-${c} glass-card hover-lift stagger-2`} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", padding: "16px", border: "1px solid rgba(255,255,255,0.1)" }}><PartyLogo party={p} size={42} /><div style={{fontWeight: 700, fontSize: "0.9rem", textAlign: "center", lineHeight: "1.2"}}>{s}</div><div className="sp-party-badge" style={{ background: c==="o"?"#FFF3EB":c==="g"?"#EAF5EF":c==="t"?"#EAF8FF":"#F2F2F2", color: c==="o"?"#E8621A":c==="g"?"#1B6B3A":c==="t"?"#1A90D9":"#5C5753", padding: "4px 12px", borderRadius: "100px", fontSize: "0.75rem", fontWeight: "bold" }}>{p}</div></div>'
);

// 6. Fix Fetch API
const startFetchIdx = str.indexOf('const res = await fetch("https://api.anthropic.com');
const endFetchIdx = str.indexOf('} catch {', startFetchIdx);
if (startFetchIdx > -1 && endFetchIdx > -1) {
   const newFetch = `const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json();
      const reply = data.reply || "No response received. Please try again.";
      setMsgs(prev => [...prev.filter(m => m.role !== "typing"), { role: "bot", text: reply }]);
    `;
   str = str.substring(0, startFetchIdx) + newFetch + str.substring(endFetchIdx);
}

// 7. Inject Nav
str = str.replace('<button className="nav-cta" onClick={() => goPage("advisor")}>Ask AI Advisor</button>', '<button className="nav-cta hover-lift" onClick={() => goPage("advisor")}>Ask AI Advisor</button>');
str = str.replace('</nav>', '</nav>\\n        <div className="stagger-1"><LiveData /></div>');

fs.writeFileSync(dst, str, 'utf8');
console.log("Success");
