import { useState, useEffect, useRef } from "react";
import LiveData from "./LiveData";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --saffron: #E8621A;
    --saffron-d: #C4511A;
    --saffron-pale: #FFF3EB;
    --saffron-border: rgba(232,98,26,0.18);
    --ink: #111010;
    --ink2: #2A2825;
    --ink3: #3D3A36;
    --cream: #F7F3ED;
    --cream2: #EDE7DC;
    --cream3: #E5DDD0;
    --white: #FDFCFA;
    --green: #1B6B3A;
    --green-pale: #EAF5EF;
    --green-border: rgba(27,107,58,0.18);
    --ashoka: #1A3FA0;
    --gold: #B8861C;
    --muted: #5C5753;
    --muted2: #8A8480;
    --border: #DDD8CF;
    --shadow-sm: 0 1px 8px rgba(0,0,0,0.06);
    --shadow-md: 0 4px 24px rgba(0,0,0,0.09);
    --shadow-lg: 0 12px 48px rgba(0,0,0,0.13);
  }

  
  /* ANIMATIONS */
  @keyframes slideUpFade { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .stagger-1 { animation: slideUpFade 0.5s ease forwards; opacity: 0; }
  .stagger-2 { animation: slideUpFade 0.5s ease 0.1s forwards; opacity: 0; }
  .hover-lift { transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s; }
  .hover-lift:hover { transform: translateY(-5px) scale(1.02); box-shadow: 0 12px 30px rgba(0,0,0,0.12); }
  .glass-card { background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.4); }
  .dark-glass { background: rgba(17, 16, 16, 0.6); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); }

  body { background: var(--cream); color: var(--ink); font-family: 'Outfit', sans-serif; }

  .app-root { min-height: 100vh; background: var(--cream); }

  /* NAV */
  .nav {
    position: sticky; top: 0; z-index: 100;
    background: rgba(247,243,237,0.94);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 32px; height: 64px;
  }
  .nav-brand { display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .nav-chakra-wrap { width: 34px; height: 34px; animation: spin 25s linear infinite; }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .nav-title { font-family: 'Space Grotesk', sans-serif; font-size: 1.5rem; font-weight: 700; color: var(--ink); line-height: 1; }
  .nav-title span { color: var(--saffron); }
  .nav-sub { font-size: 0.55rem; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); margin-top: 2px; }
  .nav-tabs { display: flex; gap: 2px; }
  .nav-tab {
    padding: 7px 14px; border-radius: 8px; border: none; background: none;
    font-family: 'Outfit', sans-serif; font-size: 0.78rem; font-weight: 500;
    color: var(--muted); cursor: pointer; transition: all 0.18s; letter-spacing: 0.01em;
  }
  .nav-tab:hover { color: var(--ink); background: rgba(0,0,0,0.04); }
  .nav-tab.active { color: var(--saffron); background: var(--saffron-pale); font-weight: 600; }
  .nav-cta {
    padding: 8px 18px; border-radius: 8px; border: none;
    background: var(--saffron); color: #fff;
    font-family: 'Outfit', sans-serif; font-size: 0.78rem; font-weight: 600;
    cursor: pointer; transition: all 0.2s;
    box-shadow: 0 3px 12px rgba(232,98,26,0.28);
  }
  .nav-cta:hover { background: var(--saffron-d); transform: translateY(-1px); }

  /* PAGES */
  .page { animation: pageIn 0.32s ease; }
  @keyframes pageIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

  /* ── HOME PAGE ── */
  .hero {
    display: grid; grid-template-columns: 1fr 1fr;
    min-height: calc(100vh - 64px); padding: 0 32px;
    align-items: center; gap: 48px;
    background: var(--white);
    position: relative; overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse at 65% 50%, rgba(232,98,26,0.07) 0%, transparent 55%),
                radial-gradient(ellipse at 20% 80%, rgba(27,107,58,0.05) 0%, transparent 45%);
  }
  .hero-mandala {
    position: absolute; right: -80px; top: 50%; transform: translateY(-50%);
    width: 580px; height: 580px; opacity: 0.035; pointer-events: none;
  }
  .hero-left { position: relative; z-index: 1; padding: 60px 0; }
  .eyebrow {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 5px 14px 5px 8px; border-radius: 100px;
    background: var(--saffron-pale); border: 1px solid var(--saffron-border);
    margin-bottom: 28px;
  }
  .flag-mini { display: flex; width: 22px; height: 15px; border-radius: 2px; overflow: hidden; }
  .fs { flex: 1; background: #FF671F; }
  .fw { flex: 1; background: #fff; display: flex; align-items: center; justify-content: center; }
  .fg { flex: 1; background: #046A38; }
  .eyebrow-text { font-size: 0.68rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--saffron); }
  .hero-h1 {
    font-family: 'Space Grotesk', sans-serif;
    font-size: clamp(2.8rem, 5.5vw, 5rem);
    font-weight: 700; line-height: 1.03; color: var(--ink);
    margin-bottom: 20px; letter-spacing: -0.02em;
  }
  .hero-h1 em { font-style: italic; color: var(--saffron); }
  .hero-h1 .green-line {
    display: block;
    background: linear-gradient(135deg, var(--green), var(--ashoka));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .hero-sub { font-size: 1rem; color: var(--muted); line-height: 1.75; max-width: 460px; margin-bottom: 36px; font-weight: 300; }
  .hero-btns { display: flex; gap: 12px; margin-bottom: 48px; flex-wrap: wrap; }
  .btn-primary {
    padding: 12px 28px; border-radius: 10px; border: none;
    background: var(--ink); color: #fff;
    font-family: 'Outfit', sans-serif; font-size: 0.86rem; font-weight: 600;
    cursor: pointer; transition: all 0.2s;
    box-shadow: 0 4px 18px rgba(0,0,0,0.18);
  }
  .btn-primary:hover { background: var(--ink2); transform: translateY(-2px); box-shadow: 0 7px 24px rgba(0,0,0,0.22); }
  .btn-secondary {
    padding: 12px 28px; border-radius: 10px;
    border: 1.5px solid var(--border); background: transparent;
    font-family: 'Outfit', sans-serif; font-size: 0.86rem; font-weight: 500;
    color: var(--ink); cursor: pointer; transition: all 0.2s;
  }
  .btn-secondary:hover { border-color: var(--saffron); color: var(--saffron); background: var(--saffron-pale); }
  .hero-stats { display: flex; gap: 36px; padding-top: 28px; border-top: 1px solid var(--border); }
  .hstat-num { font-family: 'Space Grotesk', sans-serif; font-size: 2rem; font-weight: 700; color: var(--saffron); line-height: 1; }
  .hstat-lbl { font-size: 0.68rem; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); margin-top: 3px; }

  /* HERO RIGHT CARD */
  .hero-right { position: relative; z-index: 1; display: flex; align-items: center; justify-content: flex-end; padding: 60px 0; }
  .hero-card {
    width: 100%; max-width: 440px;
    background: var(--white); border: 1px solid var(--border);
    border-radius: 20px; overflow: hidden;
    box-shadow: var(--shadow-lg);
  }
  .hc-head {
    padding: 24px;
    background: linear-gradient(135deg, var(--saffron), #E8761A);
    position: relative; overflow: hidden;
  }
  .hc-head::after { content:''; position:absolute; right:-20px; bottom:-20px; width:90px; height:90px; border-radius:50%; border:16px solid rgba(255,255,255,0.1); }
  .hc-label { font-size: 0.65rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.75); margin-bottom: 4px; }
  .hc-title { font-family: 'Space Grotesk', sans-serif; font-size: 1.3rem; font-weight: 700; color: #fff; }
  .hc-body { padding: 16px; display: flex; flex-direction: column; gap: 8px; }
  .hc-phase {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 14px; border-radius: 12px;
    background: var(--cream); border: 1px solid var(--border);
    cursor: pointer; transition: all 0.2s;
  }
  .hc-phase:hover { border-color: var(--saffron); background: var(--saffron-pale); transform: translateX(3px); }
  .hc-dot { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; }
  .hc-info .hc-name { font-size: 0.82rem; font-weight: 600; color: var(--ink); }
  .hc-info .hc-detail { font-size: 0.7rem; color: var(--muted); margin-top: 1px; }
  .hc-arr { margin-left: auto; color: var(--muted2); font-size: 0.75rem; transition: all 0.2s; }
  .hc-phase:hover .hc-arr { color: var(--saffron); transform: translateX(3px); }

  /* HOME FEATURES */
  .features-strip {
    display: grid; grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
    background: var(--white);
  }
  .feat-item {
    padding: 28px 24px; border-right: 1px solid var(--border);
    cursor: pointer; transition: background 0.2s;
  }
  .feat-item:last-child { border-right: none; }
  .feat-item:hover { background: var(--saffron-pale); }
  .feat-icon { font-size: 1.6rem; margin-bottom: 10px; }
  .feat-name { font-size: 0.86rem; font-weight: 600; color: var(--ink); margin-bottom: 5px; }
  .feat-desc { font-size: 0.74rem; color: var(--muted); line-height: 1.55; }

  /* HOME DARK SECTION */
  .dark-section {
    background: var(--ink); padding: 80px 32px;
    position: relative; overflow: hidden;
  }
  .dark-section::before {
    content: ''; position: absolute; inset: 0;
    background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0);
    background-size: 32px 32px;
  }
  .dark-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; position: relative; z-index: 1; }
  .dark-pill {
    display: inline-flex; align-items: center; gap: 7px;
    padding: 4px 12px; border-radius: 100px;
    background: rgba(232,98,26,0.15); border: 1px solid rgba(232,98,26,0.25);
    font-size: 0.67rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--saffron); margin-bottom: 20px;
  }
  .dark-h { font-family: 'Space Grotesk', sans-serif; font-size: clamp(2rem,3.5vw,3rem); font-weight: 700; color: #fff; line-height: 1.1; margin-bottom: 16px; }
  .dark-p { font-size: 0.88rem; color: rgba(255,255,255,0.5); line-height: 1.8; margin-bottom: 28px; max-width: 400px; }
  .facts-list { display: flex; flex-direction: column; gap: 12px; }
  .fact-item {
    display: flex; align-items: center; gap: 14px;
    padding: 14px 16px; border-radius: 12px;
    background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07);
    transition: all 0.2s;
  }
  .fact-item:hover { background: rgba(232,98,26,0.08); border-color: rgba(232,98,26,0.2); }
  .fact-icon { font-size: 1.3rem; flex-shrink: 0; }
  .fact-val { font-family: 'Space Grotesk', sans-serif; font-size: 1.5rem; font-weight: 700; color: var(--saffron); line-height: 1; }
  .fact-desc { font-size: 0.72rem; color: rgba(255,255,255,0.45); margin-top: 2px; }
  .state-card {
    background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.09);
    border-radius: 18px; padding: 24px;
  }
  .sc-title { font-family: 'Space Grotesk', sans-serif; font-size: 1.15rem; color: #fff; font-weight: 600; margin-bottom: 4px; }
  .sc-sub { font-size: 0.67rem; color: rgba(255,255,255,0.35); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 16px; }
  .state-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 7px; }
  .sp {
    padding: 10px 6px; border-radius: 9px; text-align: center;
    font-size: 0.63rem; font-weight: 600; letter-spacing: 0.03em; cursor: default;
    line-height: 1.4;
  }
  .sp-o { background: rgba(232,98,26,0.15); color: #FF8C50; border: 1px solid rgba(232,98,26,0.18); }
  .sp-g { background: rgba(27,107,58,0.18); color: #5DCF8A; border: 1px solid rgba(27,107,58,0.2); }
  .sp-b { background: rgba(26,63,160,0.18); color: #7AABFF; border: 1px solid rgba(26,63,160,0.2); }
  .sp-t { background: rgba(0,160,255,0.12); color: #60D0FF; border: 1px solid rgba(0,160,255,0.15); }
  .sp-x { background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.35); border: 1px solid rgba(255,255,255,0.07); }
  .legend { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 14px; }
  .leg-item { display: flex; align-items: center; gap: 5px; font-size: 0.62rem; color: rgba(255,255,255,0.35); }
  .leg-dot { width: 7px; height: 7px; border-radius: 50%; }

  /* ── PROCESS PAGE ── */
  .page-hero { padding: 60px 32px 48px; background: var(--white); border-bottom: 1px solid var(--border); text-align: center; }
  .ph-pill {
    display: inline-flex; align-items: center; gap: 7px;
    padding: 4px 14px; border-radius: 100px;
    background: var(--saffron-pale); border: 1px solid var(--saffron-border);
    font-size: 0.67rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--saffron); margin-bottom: 16px;
  }
  .ph-h1 { font-family: 'Space Grotesk', sans-serif; font-size: clamp(2.2rem,4.5vw,3.5rem); font-weight: 700; color: var(--ink); margin-bottom: 12px; }
  .ph-sub { font-size: 0.9rem; color: var(--muted); line-height: 1.7; max-width: 540px; margin: 0 auto; }

  .phase-tabs-wrap { background: var(--white); border-bottom: 1px solid var(--border); position: sticky; top: 64px; z-index: 50; overflow-x: auto; }
  .phase-tabs { display: flex; padding: 0 32px; min-width: max-content; }
  .phase-tab {
    padding: 16px 20px; border: none; background: none;
    font-family: 'Outfit', sans-serif; font-size: 0.78rem; font-weight: 500;
    color: var(--muted); cursor: pointer; transition: all 0.18s; white-space: nowrap;
    border-bottom: 2px solid transparent; display: flex; align-items: center; gap: 8px;
  }
  .phase-tab:hover { color: var(--ink); }
  .phase-tab.active { color: var(--saffron); border-bottom-color: var(--saffron); font-weight: 600; }
  .phase-num {
    width: 20px; height: 20px; border-radius: 50%;
    background: var(--cream2); color: var(--muted);
    font-size: 0.62rem; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.18s;
  }
  .phase-tab.active .phase-num { background: var(--saffron); color: #fff; }

  .process-body { padding: 48px 32px; max-width: 1100px; margin: 0 auto; }
  .process-layout { display: grid; grid-template-columns: 1fr 380px; gap: 48px; align-items: start; }
  .proc-badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 4px 12px; border-radius: 6px;
    font-size: 0.65rem; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase;
    margin-bottom: 16px;
  }
  .pb1 { background: var(--saffron-pale); color: var(--saffron); }
  .pb2 { background: var(--green-pale); color: var(--green); }
  .pb3 { background: #EEF3FF; color: var(--ashoka); }
  .pb4 { background: #FFF8EC; color: #9A6800; }
  .pb5 { background: #F5EAFF; color: #7C3AED; }
  .pb6 { background: #ECFFF4; color: #059669; }
  .proc-h { font-family: 'Space Grotesk', sans-serif; font-size: clamp(1.7rem,3vw,2.5rem); font-weight: 700; color: var(--ink); line-height: 1.1; margin-bottom: 12px; }
  .proc-intro { font-size: 0.9rem; color: var(--muted); line-height: 1.78; margin-bottom: 28px; }
  .steps-list { display: flex; flex-direction: column; gap: 0; position: relative; }
  .steps-list::before { content:''; position:absolute; left:17px; top:36px; bottom:36px; width:1px; background: linear-gradient(to bottom, var(--saffron), var(--border)); }
  .step-row {
    display: flex; gap: 16px; padding: 16px 0;
    cursor: pointer; animation: stepUp 0.4s ease both;
  }
  @keyframes stepUp { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform:translateY(0); } }
  .step-row:nth-child(1){animation-delay:0.05s}.step-row:nth-child(2){animation-delay:0.1s}
  .step-row:nth-child(3){animation-delay:0.15s}.step-row:nth-child(4){animation-delay:0.2s}
  .step-row:nth-child(5){animation-delay:0.25s}.step-row:nth-child(6){animation-delay:0.3s}
  .step-n {
    width: 34px; height: 34px; flex-shrink: 0; border-radius: 50%;
    background: var(--white); border: 1.5px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.75rem; font-weight: 700; color: var(--muted);
    position: relative; z-index: 1; transition: all 0.2s;
  }
  .step-row:hover .step-n { background: var(--saffron); border-color: var(--saffron); color: #fff; }
  .step-body { flex: 1; padding-top: 6px; }
  .step-title { font-size: 0.88rem; font-weight: 600; color: var(--ink); margin-bottom: 4px; transition: color 0.18s; }
  .step-row:hover .step-title { color: var(--saffron); }
  .step-desc { font-size: 0.79rem; color: var(--muted); line-height: 1.65; }
  .step-tag {
    display: inline-block; margin-top: 7px; padding: 2px 8px; border-radius: 4px;
    font-size: 0.62rem; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase;
  }
  .tag-r { background: rgba(220,38,38,0.08); color: #DC2626; }
  .tag-o { background: var(--green-pale); color: var(--green); }
  .tag-d { background: var(--saffron-pale); color: var(--saffron); }

  /* PHASE SIDEBAR CARD */
  .side-card { background: var(--white); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; box-shadow: var(--shadow-sm); position: sticky; top: 130px; }
  .sc-head { padding: 22px; background: linear-gradient(135deg, var(--ink), var(--ink2)); position: relative; overflow: hidden; }
  .sc-head::after { content:''; position:absolute; right:-20px; bottom:-20px; width:80px; height:80px; border-radius:50%; border:14px solid rgba(255,255,255,0.05); }
  .sc-head-icon { font-size: 1.8rem; margin-bottom: 8px; }
  .sc-head-title { font-family: 'Space Grotesk', sans-serif; font-size: 1.2rem; color: #fff; font-weight: 700; margin-bottom: 3px; }
  .sc-head-sub { font-size: 0.68rem; color: rgba(255,255,255,0.45); letter-spacing: 0.07em; }
  .sc-body { padding: 16px; display: flex; flex-direction: column; gap: 10px; }
  .sc-fact { display: flex; align-items: flex-start; gap: 10px; padding: 11px; border-radius: 10px; background: var(--cream); border: 1px solid var(--border); }
  .sc-fact-icon { font-size: 0.95rem; flex-shrink: 0; margin-top: 1px; }
  .sc-fact-label { font-size: 0.78rem; font-weight: 600; color: var(--ink); margin-bottom: 2px; }
  .sc-fact-val { font-size: 0.73rem; color: var(--muted); line-height: 1.45; }
  .sc-cta {
    margin: 0 16px 16px; padding: 11px; border-radius: 10px;
    background: var(--saffron); color: #fff; border: none;
    font-family: 'Outfit', sans-serif; font-size: 0.8rem; font-weight: 600;
    cursor: pointer; width: calc(100% - 32px); transition: all 0.2s;
  }
  .sc-cta:hover { background: var(--saffron-d); }

  /* ── VOTER JOURNEY PAGE ── */
  .voter-hero { padding: 70px 32px; background: linear-gradient(135deg, var(--green) 0%, #155230 100%); position: relative; overflow: hidden; }
  .voter-hero::after { content: 'भारत'; position: absolute; right: 32px; top: 50%; transform: translateY(-50%); font-family: 'Space Grotesk', sans-serif; font-size: 12vw; font-weight: 900; color: rgba(255,255,255,0.04); pointer-events: none; line-height: 1; }
  .vh-pill { display: inline-flex; align-items: center; gap: 7px; padding: 4px 14px; border-radius: 100px; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); font-size: 0.67rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #fff; margin-bottom: 20px; }
  .vh-h1 { font-family: 'Space Grotesk', sans-serif; font-size: clamp(2.2rem,4.5vw,3.5rem); font-weight: 700; color: #fff; line-height: 1.05; margin-bottom: 12px; max-width: 600px; }
  .vh-sub { font-size: 0.9rem; color: rgba(255,255,255,0.65); line-height: 1.75; max-width: 500px; }

  .roles-wrap { padding: 40px 32px 0; }
  .roles-label { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); margin-bottom: 16px; }
  .roles-grid { display: grid; grid-template-columns: repeat(5,1fr); gap: 12px; }
  .role-btn {
    padding: 18px 12px; border-radius: 14px; border: 1.5px solid var(--border);
    background: var(--white); text-align: center; cursor: pointer; transition: all 0.2s;
  }
  .role-btn:hover, .role-btn.active { border-color: var(--saffron); background: var(--saffron-pale); }
  .role-icon { font-size: 1.7rem; display: block; margin-bottom: 8px; }
  .role-name { font-size: 0.79rem; font-weight: 600; color: var(--ink); }
  .role-sub { font-size: 0.66rem; color: var(--muted); margin-top: 2px; }

  .journey-content { padding: 36px 32px 60px; display: grid; grid-template-columns: 1fr 340px; gap: 40px; align-items: start; max-width: 1100px; margin: 0 auto; }
  .steps-timeline { position: relative; }
  .steps-timeline::before { content:''; position:absolute; left:21px; top:22px; bottom:22px; width:2px; background: linear-gradient(to bottom, var(--saffron), var(--green)); z-index: 0; }
  .jstep { display: flex; gap: 16px; margin-bottom: 0; }
  .jstep-inner { flex: 1; padding-bottom: 24px; }
  .jstep-dot {
    width: 44px; height: 44px; flex-shrink: 0; border-radius: 13px;
    background: var(--white); border: 2px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.05rem; position: relative; z-index: 1;
    transition: all 0.25s; box-shadow: var(--shadow-sm);
  }
  .jstep.act .jstep-dot { background: var(--saffron); border-color: var(--saffron); box-shadow: 0 0 0 5px rgba(232,98,26,0.12); }
  .jstep-card {
    background: var(--white); border: 1px solid var(--border);
    border-radius: 13px; padding: 18px; transition: all 0.2s; cursor: pointer;
  }
  .jstep-card:hover, .jstep.act .jstep-card { border-color: var(--saffron); box-shadow: 0 4px 20px rgba(232,98,26,0.1); }
  .jstep-meta { display: flex; align-items: center; gap: 7px; margin-bottom: 7px; }
  .jstep-num { font-size: 0.62rem; font-weight: 700; letter-spacing: 0.1em; color: var(--saffron); text-transform: uppercase; }
  .jstep-badge { font-size: 0.58rem; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; padding: 2px 7px; border-radius: 100px; }
  .sb-r { background: rgba(220,38,38,0.08); color: #DC2626; }
  .sb-o { background: var(--green-pale); color: var(--green); }
  .sb-d { background: var(--saffron-pale); color: var(--saffron); }
  .jstep-title { font-size: 0.88rem; font-weight: 600; color: var(--ink); margin-bottom: 5px; }
  .jstep-desc { font-size: 0.79rem; color: var(--muted); line-height: 1.65; }
  .jstep-tip { margin-top: 10px; padding: 9px 11px; border-radius: 8px; background: rgba(232,98,26,0.05); border-left: 3px solid var(--saffron); font-size: 0.73rem; color: var(--muted); line-height: 1.55; }

  /* JOURNEY SIDEBAR */
  .j-sidebar-card { background: var(--white); border: 1px solid var(--border); border-radius: 18px; padding: 22px; box-shadow: var(--shadow-sm); position: sticky; top: 130px; }
  .j-sidebar-title { font-family: 'Space Grotesk', sans-serif; font-size: 1.15rem; font-weight: 700; color: var(--ink); margin-bottom: 3px; }
  .j-sidebar-sub { font-size: 0.73rem; color: var(--muted); margin-bottom: 18px; }
  .ring-wrap { display: flex; justify-content: center; position: relative; margin: 8px 0 18px; }
  .ring-center { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); text-align: center; }
  .ring-pct { font-family: 'Space Grotesk', sans-serif; font-size: 2rem; font-weight: 700; color: var(--saffron); line-height: 1; }
  .ring-lbl { font-size: 0.6rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.1em; margin-top: 1px; }
  .checklist { display: flex; flex-direction: column; gap: 7px; }
  .check-item {
    display: flex; align-items: center; gap: 9px;
    padding: 9px 11px; border-radius: 9px;
    background: var(--cream); border: 1px solid var(--border);
    cursor: pointer; transition: all 0.18s;
  }
  .check-item.done { background: var(--green-pale); border-color: var(--green-border); }
  .check-box {
    width: 19px; height: 19px; flex-shrink: 0; border-radius: 5px;
    border: 1.5px solid var(--border); display: flex; align-items: center; justify-content: center;
    font-size: 0.62rem; color: transparent; transition: all 0.18s;
  }
  .check-item.done .check-box { background: var(--green); border-color: var(--green); color: #fff; }
  .check-text { font-size: 0.76rem; font-weight: 500; color: var(--ink); }
  .check-item.done .check-text { color: var(--muted); text-decoration: line-through; }

  /* ── AI ADVISOR PAGE ── */
  .advisor-wrap { display: grid; grid-template-columns: 260px 1fr; height: calc(100vh - 64px); overflow: hidden; }
  .advisor-left { background: var(--white); border-right: 1px solid var(--border); padding: 24px 18px; overflow-y: auto; }
  .al-title { font-family: 'Space Grotesk', sans-serif; font-size: 1.25rem; font-weight: 700; color: var(--ink); margin-bottom: 4px; }
  .al-sub { font-size: 0.73rem; color: var(--muted); margin-bottom: 22px; line-height: 1.5; }
  .al-section-label { font-size: 0.62rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted2); margin-bottom: 10px; }
  .topic-btn {
    display: flex; align-items: center; gap: 9px;
    width: 100%; padding: 9px 11px; border-radius: 9px;
    border: none; background: none; font-family: 'Outfit', sans-serif;
    cursor: pointer; transition: all 0.18s; text-align: left; margin-bottom: 3px;
  }
  .topic-btn:hover, .topic-btn.active { background: var(--saffron-pale); }
  .topic-icon { font-size: 0.95rem; width: 24px; text-align: center; flex-shrink: 0; }
  .topic-text { font-size: 0.79rem; color: var(--ink); }
  .al-disclaimer { margin-top: 20px; padding: 12px; border-radius: 10px; background: var(--saffron-pale); border: 1px solid var(--saffron-border); font-size: 0.7rem; color: var(--muted); line-height: 1.6; }
  .advisor-right { display: flex; flex-direction: column; background: var(--cream); height: 100%; overflow: hidden; }
  .chat-top { padding: 14px 24px; background: var(--white); border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 12px; }
  .chat-av { width: 40px; height: 40px; border-radius: 12px; background: linear-gradient(135deg, var(--saffron), #E8761A); display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; }
  .chat-av-name { font-size: 0.88rem; font-weight: 600; color: var(--ink); }
  .chat-av-status { font-size: 0.7rem; color: var(--green); display: flex; align-items: center; gap: 4px; }
  .live-dot { width: 6px; height: 6px; background: var(--green); border-radius: 50%; animation: livepulse 2s infinite; }
  @keyframes livepulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.4)} }
  .chat-msgs { flex: 1; padding: 24px; overflow-y: auto; display: flex; flex-direction: column; gap: 18px; scrollbar-width: thin; scrollbar-color: var(--border) transparent; }
  .chat-msgs::-webkit-scrollbar { width: 4px; }
  .chat-msgs::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
  .cmsg { display: flex; gap: 10px; animation: msgIn 0.28s ease; }
  @keyframes msgIn { from {opacity:0;transform:translateY(5px)} to {opacity:1;transform:translateY(0)} }
  .cmsg.user { flex-direction: row-reverse; }
  .cmsg-av { width: 34px; height: 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 0.82rem; flex-shrink: 0; }
  .cmsg.bot .cmsg-av { background: linear-gradient(135deg, var(--saffron), #E8761A); color: #fff; }
  .cmsg.user .cmsg-av { background: var(--ink); color: #fff; }
  .cmsg-bub { max-width: 72%; padding: 13px 16px; border-radius: 14px; font-size: 0.83rem; line-height: 1.7; }
  .cmsg.bot .cmsg-bub { background: var(--white); border: 1px solid var(--border); color: var(--ink); border-top-left-radius: 3px; box-shadow: var(--shadow-sm); }
  .cmsg.user .cmsg-bub { background: var(--saffron); color: #fff; border-top-right-radius: 3px; box-shadow: 0 3px 14px rgba(232,98,26,0.25); }
  .typing-bub { display: flex; gap: 3px; align-items: center; padding: 14px 16px; }
  .typing-bub span { width: 5px; height: 5px; background: var(--muted2); border-radius: 50%; animation: tdot 1.2s ease infinite; }
  .typing-bub span:nth-child(2){animation-delay:0.15s} .typing-bub span:nth-child(3){animation-delay:0.3s}
  @keyframes tdot { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
  .quick-qs { padding: 0 24px 12px; display: flex; gap: 7px; flex-wrap: wrap; }
  .qq {
    padding: 6px 13px; border-radius: 100px;
    background: var(--white); border: 1px solid var(--border);
    font-family: 'Outfit', sans-serif; font-size: 0.71rem; font-weight: 500;
    color: var(--muted); cursor: pointer; transition: all 0.18s;
  }
  .qq:hover { border-color: var(--saffron); color: var(--saffron); background: var(--saffron-pale); }
  .chat-inputrow { padding: 14px 24px; background: var(--white); border-top: 1px solid var(--border); display: flex; gap: 9px; align-items: center; }
  .chat-input-field {
    flex: 1; padding: 11px 16px; border-radius: 11px;
    background: var(--cream); border: 1.5px solid var(--border);
    font-family: 'Outfit', sans-serif; font-size: 0.84rem;
    color: var(--ink); outline: none; transition: border-color 0.2s;
  }
  .chat-input-field::placeholder { color: var(--muted2); }
  .chat-input-field:focus { border-color: var(--saffron); }
  .chat-send {
    width: 42px; height: 42px; border-radius: 11px;
    background: var(--saffron); border: none; color: #fff;
    font-size: 1rem; cursor: pointer; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center; transition: all 0.18s;
  }
  .chat-send:hover { background: var(--saffron-d); transform: scale(1.05); }

  /* ── GLOSSARY PAGE ── */
  .gloss-hero { padding: 68px 32px 52px; background: linear-gradient(135deg, var(--ashoka), #122870); text-align: center; position: relative; overflow: hidden; }
  .gloss-hero::before { content: 'अ आ इ'; position: absolute; bottom: -10px; right: 32px; font-family: 'Space Grotesk', sans-serif; font-size: 10vw; font-weight: 900; color: rgba(255,255,255,0.04); pointer-events: none; }
  .gh-pill { display: inline-flex; align-items: center; gap: 7px; padding: 4px 14px; border-radius: 100px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.18); font-size: 0.67rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #fff; margin-bottom: 16px; }
  .gh-h1 { font-family: 'Space Grotesk', sans-serif; font-size: clamp(2.2rem,4.5vw,3.5rem); font-weight: 700; color: #fff; margin-bottom: 12px; }
  .gh-sub { font-size: 0.9rem; color: rgba(255,255,255,0.6); line-height: 1.7; max-width: 500px; margin: 0 auto 28px; }
  .gloss-search-wrap { max-width: 520px; margin: 0 auto; position: relative; }
  .gloss-search { width: 100%; padding: 14px 50px 14px 18px; border-radius: 12px; border: none; background: #fff; font-family: 'Outfit', sans-serif; font-size: 0.88rem; color: var(--ink); outline: none; box-shadow: 0 6px 28px rgba(0,0,0,0.14); }
  .gloss-search::placeholder { color: var(--muted2); }
  .gs-icon { position: absolute; right: 16px; top: 50%; transform: translateY(-50%); font-size: 0.95rem; color: var(--muted2); pointer-events: none; }
  .gloss-cats { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; padding: 24px 32px 0; }
  .gcat-btn { padding: 6px 16px; border-radius: 100px; background: var(--white); border: 1px solid var(--border); font-family: 'Outfit', sans-serif; font-size: 0.74rem; font-weight: 500; color: var(--muted); cursor: pointer; transition: all 0.18s; }
  .gcat-btn:hover, .gcat-btn.active { background: var(--saffron); border-color: var(--saffron); color: #fff; }
  .gloss-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 14px; padding: 32px; max-width: 1200px; margin: 0 auto; }
  .gterm { background: var(--white); border: 1px solid var(--border); border-radius: 14px; padding: 18px; transition: all 0.2s; cursor: default; }
  .gterm:hover { border-color: var(--saffron); box-shadow: var(--shadow-sm); transform: translateY(-2px); }
  .gcat-label { font-size: 0.62rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 7px; }
  .gc-process { color: var(--saffron); } .gc-voter { color: var(--green); } .gc-legal { color: var(--ashoka); } .gc-party { color: #7C3AED; }
  .gt-term { font-family: 'Space Grotesk', sans-serif; font-size: 1.18rem; font-weight: 700; color: var(--ink); margin-bottom: 5px; }
  .gt-hindi { font-size: 0.76rem; color: var(--gold); margin-bottom: 8px; font-style: italic; }
  .gt-def { font-size: 0.79rem; color: var(--muted); line-height: 1.65; }

  /* ── TRACKER PAGE ── */
  .tracker-hero { padding: 72px 32px; background: var(--ink); text-align: center; position: relative; overflow: hidden; }
  .tracker-hero::before { content: '✓'; position: absolute; right: 8vw; top: 50%; transform: translateY(-50%); font-size: 18vw; color: rgba(255,255,255,0.02); pointer-events: none; font-family: 'Space Grotesk', sans-serif; }
  .th-pill { display: inline-flex; align-items: center; gap: 7px; padding: 4px 14px; border-radius: 100px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12); font-size: 0.67rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.65); margin-bottom: 16px; }
  .tracker-hero h1 { font-family: 'Space Grotesk', sans-serif; font-size: clamp(2.2rem,4.5vw,3.5rem); font-weight: 700; color: #fff; margin-bottom: 12px; }
  .tracker-hero p { font-size: 0.9rem; color: rgba(255,255,255,0.5); line-height: 1.7; max-width: 500px; margin: 0 auto; }
  .tracker-body { display: grid; grid-template-columns: 1fr 360px; gap: 44px; padding: 52px 32px; max-width: 1100px; margin: 0 auto; align-items: start; }
  .tracker-section-title { font-family: 'Space Grotesk', sans-serif; font-size: 1.4rem; font-weight: 700; color: var(--ink); margin-bottom: 20px; }
  .tracker-list { display: flex; flex-direction: column; gap: 10px; }
  .tc-item { display: flex; align-items: flex-start; gap: 12px; padding: 15px 16px; border-radius: 13px; background: var(--white); border: 1.5px solid var(--border); cursor: pointer; transition: all 0.22s; }
  .tc-item:hover { border-color: rgba(232,98,26,0.3); }
  .tc-item.done { background: var(--green-pale); border-color: var(--green-border); }
  .tc-check { width: 24px; height: 24px; flex-shrink: 0; border-radius: 7px; border: 2px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 0.78rem; color: transparent; margin-top: 1px; transition: all 0.22s; }
  .tc-item.done .tc-check { background: var(--green); border-color: var(--green); color: #fff; }
  .tc-content { flex: 1; }
  .tc-title { font-size: 0.87rem; font-weight: 600; color: var(--ink); margin-bottom: 4px; }
  .tc-item.done .tc-title { color: var(--muted); text-decoration: line-through; }
  .tc-detail { font-size: 0.75rem; color: var(--muted); line-height: 1.5; }
  .tc-prio { flex-shrink: 0; font-size: 0.6rem; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; padding: 3px 8px; border-radius: 100px; align-self: flex-start; }
  .ph { background: rgba(220,38,38,0.08); color: #DC2626; } .pm { background: var(--saffron-pale); color: var(--saffron); } .pl { background: var(--green-pale); color: var(--green); }
  .progress-card { background: var(--white); border: 1px solid var(--border); border-radius: 18px; padding: 26px; box-shadow: var(--shadow-sm); position: sticky; top: 90px; }
  .pc-title { font-family: 'Space Grotesk', sans-serif; font-size: 1.2rem; font-weight: 700; color: var(--ink); margin-bottom: 3px; }
  .pc-sub { font-size: 0.73rem; color: var(--muted); margin-bottom: 20px; }
  .big-ring { display: flex; justify-content: center; position: relative; margin-bottom: 20px; }
  .big-ring-center { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); text-align: center; }
  .br-pct { font-family: 'Space Grotesk', sans-serif; font-size: 2.4rem; font-weight: 700; color: var(--saffron); line-height: 1; }
  .br-lbl { font-size: 0.6rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.1em; }
  .pc-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; }
  .pc-stat { padding: 13px; border-radius: 11px; text-align: center; background: var(--cream); }
  .pc-stat-val { font-family: 'Space Grotesk', sans-serif; font-size: 1.5rem; font-weight: 700; color: var(--ink); }
  .pc-stat-lbl { font-size: 0.65rem; color: var(--muted); margin-top: 2px; }
  .pc-msg { padding: 13px; border-radius: 11px; background: var(--saffron-pale); border: 1px solid var(--saffron-border); font-size: 0.76rem; color: var(--muted); line-height: 1.6; text-align: center; }

  /* TOAST */
  .toast-wrap { position: fixed; bottom: 26px; left: 50%; transform: translateX(-50%); z-index: 9999; pointer-events: none; }
  .toast { background: var(--ink); color: #fff; padding: 9px 20px; border-radius: 100px; font-size: 0.79rem; font-weight: 500; white-space: nowrap; animation: toastIn 0.35s cubic-bezier(0.34,1.56,0.64,1); }
  @keyframes toastIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }

  @media (max-width: 900px) {
    .hero { grid-template-columns: 1fr; }
    .hero-right { display: none; }
    .features-strip { grid-template-columns: repeat(2,1fr); }
    .dark-inner { grid-template-columns: 1fr; }
    .process-layout { grid-template-columns: 1fr; }
    .side-card { display: none; }
    .roles-grid { grid-template-columns: repeat(3,1fr); }
    .journey-content { grid-template-columns: 1fr; }
    .advisor-wrap { grid-template-columns: 1fr; }
    .advisor-left { display: none; }
    .tracker-body { grid-template-columns: 1fr; }
    .nav-tabs { display: none; }
  }
`;

// ══════════════════════════════════════════════════
//  DATA
// ══════════════════════════════════════════════════
const PHASES = [
  {
    badge:"pb1", label:"Phase 1 · Announcement", icon:"📣",
    title:"Election Announcement & MCC", sideTitle:"Key Facts",
    intro:"The Election Commission of India (ECI) announces the election schedule, triggering the Model Code of Conduct (MCC) — binding guidelines governing parties and candidates until votes are counted.",
    steps:[
      {n:1,title:"ECI Issues Election Notification",desc:"The Chief Election Commissioner holds a press conference announcing dates, number of phases, and the complete schedule. The official gazette notification is published.",tag:"d",tagLabel:"Key Event"},
      {n:2,title:"Model Code of Conduct Activated",desc:"Immediately upon announcement, MCC takes force. Parties cannot announce new welfare schemes, use government resources for campaigning, or make communal/divisive appeals.",tag:"r",tagLabel:"Mandatory"},
      {n:3,title:"Electoral Roll Finalised",desc:"The final voter list is published. Citizens verify their name on the roll via NVSP, Voter Helpline App, or calling 1950.",tag:"r",tagLabel:"Critical"},
      {n:4,title:"Returning Officers Appointed",desc:"Returning Officers (RO) and Assistant Returning Officers (ARO) are designated for each constituency to oversee the entire election in their area.",tag:"r",tagLabel:"Administrative"},
      {n:5,title:"SVEEP Campaigns Launch",desc:"Systematic Voters' Education and Electoral Participation campaigns begin across media, schools, and colleges to increase awareness and turnout.",tag:"o",tagLabel:"Awareness"},
    ],
    facts:[
      {icon:"⏱️",label:"MCC Duration",val:"Announcement date until result declaration"},
      {icon:"🏛️",label:"Constitutional Basis",val:"Article 324 — ECI's superintendence over elections"},
      {icon:"📋",label:"MCC Prohibits",val:"Freebies, communal appeals, government machinery for campaigns"},
      {icon:"📱",label:"Voter Helpline",val:"1950 — National Voter Service helpline"},
    ]
  },
  {
    badge:"pb2", label:"Phase 2 · Nomination", icon:"📝",
    title:"Nomination, Scrutiny & Withdrawal", sideTitle:"Eligibility to Contest",
    intro:"Any eligible Indian citizen can contest by filing a nomination. The process involves filing Form 2A, scrutiny by the Returning Officer, and a withdrawal window — after which the final ballot is fixed.",
    steps:[
      {n:1,title:"Filing Nomination (Form 2A)",desc:"Candidates file Form 2A with the Returning Officer in person. Lok Sabha: security deposit ₹25,000 (₹12,500 for SC/ST). A proposer who is a registered voter of the constituency is required.",tag:"d",tagLabel:"Has Deadline"},
      {n:2,title:"Affidavit Submission",desc:"A sworn affidavit disclosing criminal antecedents, assets, liabilities, and educational qualifications must be submitted. Publicly available on the ECI website.",tag:"r",tagLabel:"Mandatory"},
      {n:3,title:"Scrutiny of Nominations",desc:"The Returning Officer scrutinises all nominations for validity. Defective nominations may be rejected. Candidates can be present with one agent during scrutiny.",tag:"r",tagLabel:"Legal Process"},
      {n:4,title:"Withdrawal of Candidature",desc:"After scrutiny, candidates have a specified window (typically 2 days) to withdraw. After this, their name appears on the final ballot permanently.",tag:"o",tagLabel:"Optional"},
      {n:5,title:"Symbol Allotment",desc:"Recognised national parties get reserved symbols. State parties get state symbols. Independents and new candidates get free symbols from the ECI's approved list.",tag:"r",tagLabel:"Administrative"},
    ],
    facts:[
      {icon:"🎂",label:"Minimum Age",val:"25 years (Lok Sabha & Vidhan Sabha), 30 years (Rajya Sabha)"},
      {icon:"🇮🇳",label:"Citizenship",val:"Must be a citizen of India"},
      {icon:"💰",label:"Security Deposit",val:"₹25,000 for general, ₹12,500 for SC/ST candidates"},
      {icon:"⚠️",label:"Disqualifications",val:"Unsound mind, undischarged insolvent, office of profit under Govt."},
    ]
  },
  {
    badge:"pb3", label:"Phase 3 · Campaigning", icon:"📢",
    title:"Election Campaign & Expenditure Rules", sideTitle:"Campaign Limits",
    intro:"After the final candidate list is published, the campaign period begins. Parties and candidates can actively seek votes, but within strict rules on expenditure, media, and conduct under MCC.",
    steps:[
      {n:1,title:"Campaign Activities Begin",desc:"Rallies, public meetings, door-to-door canvassing, and distribution of materials can begin. Permission from local authorities is required for public gatherings.",tag:"r",tagLabel:"Regulated"},
      {n:2,title:"Expenditure Limits Enforced",desc:"Lok Sabha candidates can spend up to ₹95 lakh (larger states). Expenditure observers appointed by ECI monitor all spending. Daily registers must be maintained.",tag:"r",tagLabel:"Mandatory"},
      {n:3,title:"Media & Advertising Rules",desc:"Political advertisements on TV and radio require pre-certification from Media Certification & Monitoring Committees (MCMCs). Paid news is strictly prohibited.",tag:"r",tagLabel:"Legal"},
      {n:4,title:"48-Hour Campaign Silence",desc:"All campaigning must stop 48 hours before polling begins (Section 126 of RPA 1951). This gives voters time for reflection free from campaign influence.",tag:"d",tagLabel:"Critical Deadline"},
      {n:5,title:"Exit Poll Restrictions",desc:"Publishing exit poll results is prohibited from the start of polling until 30 minutes after the last phase ends in a multi-phase election.",tag:"r",tagLabel:"Legal Restriction"},
    ],
    facts:[
      {icon:"💸",label:"LS Expense Limit",val:"₹95 lakh (larger states), ₹75 lakh (smaller states)"},
      {icon:"🚫",label:"Prohibited",val:"Vote buying, communal appeals, booth capturing, fake news"},
      {icon:"📺",label:"Media Oversight",val:"MCMC must pre-approve all political ads on broadcast media"},
      {icon:"⏰",label:"Silence Period",val:"48 hours before polling — no campaigning of any kind"},
    ]
  },
  {
    badge:"pb4", label:"Phase 4 · Polling", icon:"🗳️",
    title:"Election Day — Casting Your Vote", sideTitle:"Valid ID Documents",
    intro:"Polling day is the heart of democracy. Millions of voters across India cast their vote using Electronic Voting Machines (EVMs) and VVPAT systems at designated polling stations.",
    steps:[
      {n:1,title:"Voter Verification at Booth",desc:"Voters present EPIC (Voter ID) or any of 12 approved alternative photo IDs. Officers check the electoral roll and apply indelible ink to the left index finger.",tag:"r",tagLabel:"Mandatory"},
      {n:2,title:"EVM Ballot Unit",desc:"Voters enter a screened private area and press the button next to their chosen candidate's name and symbol. A beep confirms the vote has been recorded.",tag:"r",tagLabel:"Voting Process"},
      {n:3,title:"VVPAT Verification",desc:"The VVPAT machine displays a printed slip showing the voted candidate's symbol and name, visible for 7 seconds, then drops into a sealed box for audit trail.",tag:"r",tagLabel:"Transparency"},
      {n:4,title:"NOTA Option",desc:"Voters can press the NOTA (None of the Above) button — the last button on the ballot unit — if they wish to reject all candidates.",tag:"o",tagLabel:"Your Right"},
      {n:5,title:"Sealing of EVMs",desc:"At close of polling, EVMs are sealed in the presence of candidate agents, tallied, and transported under security to strong rooms until counting day.",tag:"r",tagLabel:"Post-Poll"},
    ],
    facts:[
      {icon:"🪪",label:"Primary ID",val:"EPIC (Election Photo Identity Card) — Voter ID"},
      {icon:"📔",label:"Alternatives",val:"Aadhaar, Passport, Driving License, PAN Card, MNREGA Job Card, and more"},
      {icon:"🖊️",label:"Indelible Ink",val:"Applied on left index finger — prevents double voting since 1962"},
      {icon:"♿",label:"Assistance",val:"Companion assistance allowed for voters with disabilities"},
    ]
  },
  {
    badge:"pb5", label:"Phase 5 · Counting", icon:"📊",
    title:"Counting Day — From EVM to Winner", sideTitle:"Counting Facts",
    intro:"Counting is conducted under strict supervision at designated counting centres. EVMs are opened in rounds, with Counting Agents from all candidates present throughout the process.",
    steps:[
      {n:1,title:"Opening of Strong Rooms",desc:"Strong rooms are opened in the presence of Returning Officers, observers, and authorised agents. Each opening is documented and CCTV-monitored.",tag:"r",tagLabel:"Secure Process"},
      {n:2,title:"Postal Ballots Counted First",desc:"Postal ballots from service voters, overseas voters, and those on election duty are counted before EVM results. Agents may be present at separate postal ballot tables.",tag:"r",tagLabel:"First Priority"},
      {n:3,title:"EVM Counting in Rounds",desc:"EVMs are counted table by table in rounds — each covering a set of booths. Counting Supervisors and Agents verify totals after each round and sign Form 17C.",tag:"r",tagLabel:"Systematic"},
      {n:4,title:"VVPAT Slip Verification",desc:"At least 5 VVPAT machines per constituency are randomly selected for paper slip verification. If tallies match, results are confirmed. If not, paper slips take precedence.",tag:"r",tagLabel:"Audit"},
      {n:5,title:"Result Declaration",desc:"The Returning Officer declares the final totals and announces the winner. Form 20 (final results) is signed. The winner receives a Certificate of Election.",tag:"d",tagLabel:"Final Step"},
    ],
    facts:[
      {icon:"⚡",label:"EVM Speed",val:"Full constituency results typically within 4–6 hours"},
      {icon:"👥",label:"Counting Agents",val:"Each candidate may appoint 1 counting agent per counting table"},
      {icon:"🔐",label:"Strong Room Security",val:"CCTV monitored, 3-tier security, candidate agents can observe 24/7"},
      {icon:"📝",label:"Recount",val:"Any candidate can request recount before Form 20 is signed"},
    ]
  },
  {
    badge:"pb6", label:"Phase 6 · Results & Oath", icon:"🏛️",
    title:"From Results to Government Formation", sideTitle:"Majority Requirements",
    intro:"After all counting is done and results declared, the constitutional process of government formation begins — from the President's invitation to the Prime Minister's oath of office.",
    steps:[
      {n:1,title:"Final Result Compilation",desc:"ECI compiles constituency-wise results. The winning party or coalition with clear majority (272+ seats in Lok Sabha) is identified and results published on ECI website.",tag:"d",tagLabel:"Official Declaration"},
      {n:2,title:"President Invites Majority Party",desc:"The President invites the leader of the party or pre-poll coalition with a clear majority to form the government. In hung parliament, the largest single party is invited first.",tag:"r",tagLabel:"Constitutional"},
      {n:3,title:"Swearing In of PM & Cabinet",desc:"The Prime Minister is sworn in at Rashtrapati Bhavan. The PM advises the President on the Council of Ministers, who are sworn in subsequently.",tag:"r",tagLabel:"Oath of Office"},
      {n:4,title:"Floor Test (if required)",desc:"If majority is not mathematically clear, the President may ask the PM to prove majority on the floor of the House within a specified time through a trust vote.",tag:"o",tagLabel:"If Required"},
      {n:5,title:"Election of Lok Sabha Speaker",desc:"In the first session, members elect a Speaker and Deputy Speaker. The Speaker presides over all subsequent sessions and is crucial for parliamentary functioning.",tag:"r",tagLabel:"First Session"},
    ],
    facts:[
      {icon:"🔢",label:"Simple Majority",val:"272 seats out of 543 in Lok Sabha for clear majority"},
      {icon:"🤝",label:"Coalition Government",val:"Multiple parties forming an alliance to reach 272 seats"},
      {icon:"📜",label:"Constitutional Basis",val:"Articles 74, 75 of the Constitution govern PM & Cabinet"},
      {icon:"⏳",label:"Caretaker Govt.",val:"Outgoing government continues as caretaker until new PM takes oath"},
    ]
  },
];

const JOURNEY_ROLES = [
  {
    icon:"🗳️", name:"First-Time Voter", sub:"Pehli Baar",
    checklist:["Register on NVSP/Voter Helpline App","Check name on electoral roll","Download Voter Helpline App","Find my polling booth address","Carry valid photo ID on polling day","Research candidates on myneta.info"],
    steps:[
      {icon:"📋",title:"Register on NVSP",desc:"Go to voters.eci.gov.in or use the Voter Helpline App. Fill Form 6 online. You need Aadhaar or address proof. Registration is free.",tag:"r",tagLabel:"Required",tip:"You can register up to 3 months before notification. Check your name on the rolls after 30 days."},
      {icon:"📍",title:"Find Your Booth",desc:"After registration, find your polling booth via the Voter Helpline App or SMS 'ECISUPPORT' to 1950. Note your booth number and address.",tag:"r",tagLabel:"Required",tip:"Polling booths are typically within 2km of your registered address."},
      {icon:"🪪",title:"Get Your Voter ID (EPIC)",desc:"Apply for EPIC card through NVSP. It typically takes 30–60 days. You can also use Aadhaar as an alternative on polling day.",tag:"d",tagLabel:"Deadline",tip:"Even without EPIC, 12 other photo ID documents are accepted on polling day."},
      {icon:"📰",title:"Research Candidates",desc:"Check candidate affidavits on myneta.info or the ECI website. They disclose criminal history, assets, and education — all publicly available.",tag:"o",tagLabel:"Optional",tip:"Use the KnowYourCandidate App by ECI to see full profiles in your constituency."},
      {icon:"🗳️",title:"Cast Your Vote",desc:"Arrive at your booth with your ID. An officer verifies your name and applies indelible ink. Enter the booth, press the button next to your candidate, hear the beep.",tag:"r",tagLabel:"Required",tip:"No phones inside the polling booth. The VVPAT shows a 7-second paper confirmation."},
    ]
  },
  {
    icon:"🙋",name:"Regular Voter",sub:"Anubhavi Matdata",
    checklist:["Verify voter roll listing","Check for booth address changes","Confirm ID is valid and not expired","Download sample ballot","Plan polling day commute"],
    steps:[
      {icon:"✅",title:"Verify Your Registration",desc:"Even if you voted before, confirm your name is on the current electoral roll using NVSP or calling 1950. Rolls are revised annually.",tag:"r",tagLabel:"Required",tip:"If you moved, update your address using Form 8A on NVSP before the election notification."},
      {icon:"📍",title:"Check for Booth Changes",desc:"Constituency delimitation or administrative changes can shift your booth. Always re-verify your polling station before election day.",tag:"r",tagLabel:"Required",tip:"Download the Voter Helpline App for real-time booth and constituency information."},
      {icon:"🪪",title:"Verify ID Validity",desc:"Ensure your EPIC has not been damaged. If issues, apply for replacement using Form 002 on NVSP.",tag:"o",tagLabel:"Optional",tip:"Aadhaar card is now accepted as an alternative ID at all polling stations."},
      {icon:"📊",title:"Study the Full Ballot",desc:"In some elections, you vote for multiple offices simultaneously. Study all positions on the ballot — not just the headline race.",tag:"o",tagLabel:"Optional",tip:"Request a sample ballot from your electoral office or check ECI's constituency-wise candidate list."},
      {icon:"🗳️",title:"Vote & Encourage Others",desc:"Cast your vote and encourage friends and family, especially first-time voters. Share official election resources, not unverified forwards.",tag:"r",tagLabel:"Required",tip:"Voter turnout strengthens democracy. Help arrange transport for elderly or differently-abled voters."},
    ]
  },
  {
    icon:"🏃",name:"Candidate",sub:"Pratiyogi",
    checklist:["Confirm eligibility checklist","File Form 2A with RO","Submit sworn affidavit","Open dedicated campaign account","Appoint polling/counting agents","File election expenditure account"],
    steps:[
      {icon:"⚖️",title:"Check Eligibility",desc:"Must be Indian citizen, 25+ years (LS/Vidhan Sabha), no disqualifications under RPA 1951 — criminal conviction (2+ year sentence), unsound mind, insolvency, or profit-of-office.",tag:"r",tagLabel:"Required",tip:"Consult a legal advisor to verify you're free of all disqualifications before filing."},
      {icon:"📝",title:"File Nomination (Form 2A)",desc:"File Form 2A with the Returning Officer before the nomination deadline. Bring your proposer, security deposit (₹25,000 for LS), and sworn affidavit.",tag:"d",tagLabel:"Deadline",tip:"Nominations must be filed within the specified window — typically 4–5 days only."},
      {icon:"📊",title:"Submit Affidavit",desc:"Disclose all criminal cases, assets, liabilities, and educational qualifications. False declarations are a criminal offence.",tag:"r",tagLabel:"Required",tip:"Your affidavit will be published on ECI and myneta.info websites — it's a public document."},
      {icon:"💰",title:"Campaign Account & Expenses",desc:"Open a separate bank account for campaign expenses. Maintain daily registers. Limit is ₹95 lakh for LS (larger states). Submit accounts to RO within 30 days of result.",tag:"r",tagLabel:"Required",tip:"Exceeding expenditure limits can lead to disqualification under Section 10A of RPA."},
      {icon:"📢",title:"Campaign Within MCC Rules",desc:"Obtain permissions for meetings. Avoid communal appeals. Do not bribe voters (Section 171B IPC). Follow the 48-hour silence rule before polling.",tag:"r",tagLabel:"Required",tip:"MCC violations are monitored by Flying Squads and cVIGIL App. Violations lead to FIR."},
    ]
  },
  {
    icon:"👁️",name:"Polling Agent",sub:"Matdan Abhikarta",
    checklist:["Receive Form 10 from candidate","Carry own EPIC card","Attend and sign mock poll","Document any voter challenges","Sign Form 17C at day end"],
    steps:[
      {icon:"📋",title:"Appointment by Candidate",desc:"A candidate must appoint you in writing via Form 10 (polling agents). You must be a registered voter. The form is submitted to the Presiding Officer on polling day.",tag:"r",tagLabel:"Required",tip:"Only 1 polling agent per candidate is allowed inside the polling station at a time."},
      {icon:"🏛️",title:"Report to Polling Station",desc:"Arrive before polling begins. Carry Form 10, your EPIC, and any instructions from your candidate or party.",tag:"r",tagLabel:"Required",tip:"Familiarise yourself with the polling station layout and mock poll procedure beforehand."},
      {icon:"👁️",title:"Observe Mock Poll",desc:"Before polling begins, a mock poll of at least 50 votes is conducted to demonstrate EVM functioning. You can observe and challenge mock poll results before actual polling begins.",tag:"r",tagLabel:"Required",tip:"You can request the presiding officer to conduct additional mock poll rounds if unsatisfied."},
      {icon:"📝",title:"Monitor Voter Verification",desc:"Observe voter check-in. Challenge any voter whose identity you doubt — the Presiding Officer will ask for additional verification. Document all formal challenges.",tag:"o",tagLabel:"Optional",tip:"A challenge must be formal — fill the challenge register. You cannot physically obstruct a voter."},
      {icon:"✅",title:"Witness EVM Sealing",desc:"At close of polling, you witness and sign the sealing of EVMs. Your signature confirms no post-polling tampering. Retain a copy of Form 17C.",tag:"r",tagLabel:"Required",tip:"Form 17C (votes recorded) is critical for counting day. Keep your copy secure."},
    ]
  },
  {
    icon:"📰",name:"Informed Citizen",sub:"Jagruk Nagarik",
    checklist:["Download cVIGIL app","Follow ECI on official channels","Read party manifestos","Report MCC violations if witnessed","Encourage 3+ people to vote"],
    steps:[
      {icon:"📰",title:"Follow Verified News Sources",desc:"During elections, misinformation spikes. Follow ECI official channels, PIB, and established media. Avoid forwarding unverified viral content.",tag:"o",tagLabel:"Optional",tip:"Use PIB Fact Check (pibfactcheck.com) or Boom Live to verify viral election claims before sharing."},
      {icon:"📱",title:"Use cVIGIL App",desc:"Download the cVIGIL app (ECI) to report MCC violations — cash distribution, freebies, liquor, and paid news. Reports are geotagged and acted upon within 100 minutes.",tag:"o",tagLabel:"Optional",tip:"cVIGIL reports have led to crore-worth seizures and hundreds of MCC violation FIRs."},
      {icon:"🤝",title:"Participate in SVEEP",desc:"Join Systematic Voters' Education and Electoral Participation drives in your college, workplace, or community to encourage voter registration and turnout.",tag:"o",tagLabel:"Optional",tip:"ECI partners with NGOs and institutions for voter awareness — contact your district election office."},
      {icon:"🏛️",title:"Attend Public Meetings Mindfully",desc:"Attending political rallies is your right. Form your own opinions. Compare party manifestos — all are available on official party and ECI websites.",tag:"o",tagLabel:"Optional",tip:"PRS Legislative Research tracks MP attendance, bills, and questions asked in Parliament."},
      {icon:"📊",title:"Hold Leaders Accountable",desc:"After elections, track your elected representative's performance using PRS Legislative Research, Lok Dhaba, or MyNeta.",tag:"o",tagLabel:"Optional",tip:"Every Indian has the right to petition their MP or MLA on public interest issues."},
    ]
  },
];

const GLOSSARY = [
  {cat:"process",term:"ECI",hindi:"भारत निर्वाचन आयोग",def:"Election Commission of India — the constitutional body under Article 324 responsible for administering all elections to Parliament, State Legislatures, and the offices of President and Vice-President."},
  {cat:"process",term:"MCC",hindi:"आदर्श आचार संहिता",def:"Model Code of Conduct — ECI guidelines regulating the conduct of political parties and candidates from announcement until result declaration. Violations can lead to FIR and disqualification."},
  {cat:"process",term:"EVM",hindi:"इलेक्ट्रॉनिक वोटिंग मशीन",def:"Electronic Voting Machine — a standalone, non-networked machine used to record votes. Used partially from 1998 and universally in all Indian elections since 2004."},
  {cat:"process",term:"VVPAT",hindi:"मतदाता सत्यापन पर्ची मशीन",def:"Voter Verifiable Paper Audit Trail — attached to the EVM, it prints a paper slip showing the voted candidate's symbol for 7 seconds, then drops it into a sealed compartment for audit purposes."},
  {cat:"process",term:"NOTA",hindi:"उपरोक्त में से कोई नहीं",def:"None of the Above — a ballot option introduced in 2013 per Supreme Court order, allowing voters to formally reject all candidates on the ballot."},
  {cat:"process",term:"Returning Officer",hindi:"निर्वाचन अधिकारी",def:"The designated District Collector or senior officer responsible for overseeing the entire election process in a specific constituency, from nomination to result declaration."},
  {cat:"process",term:"Delimitation",hindi:"परिसीमन",def:"The process of redrawing electoral constituency boundaries based on Census data, conducted by a Delimitation Commission. The last delimitation was completed in 2008."},
  {cat:"process",term:"Booth Capturing",hindi:"बूथ कब्जा",def:"A criminal offence under Section 135A of RPA 1951 — forcibly taking over a polling station to cast fraudulent votes. Punishable with up to 3 years imprisonment."},
  {cat:"voter",term:"EPIC",hindi:"मतदाता पहचान पत्र",def:"Elector Photo Identity Card — the official Voter ID issued by ECI. Not mandatory to vote (12 alternatives accepted), but essential for voter registration verification."},
  {cat:"voter",term:"NVSP",hindi:"राष्ट्रीय मतदाता सेवा पोर्टल",def:"National Voters' Service Portal (voters.eci.gov.in) — ECI's online portal for voter registration, roll search, Form 6/8A filing, and electoral roll downloads."},
  {cat:"voter",term:"Form 6",hindi:"फॉर्म 6",def:"Application form for new voter registration for those not yet on the electoral roll. Submitted online via NVSP or offline at Electoral Registration Officer's office."},
  {cat:"voter",term:"SVEEP",hindi:"व्यवस्थित मतदाता शिक्षा",def:"Systematic Voters' Education and Electoral Participation — ECI's flagship program to spread voter awareness and increase registration and turnout, especially among youth and first-time voters."},
  {cat:"voter",term:"Indelible Ink",hindi:"अमिट स्याही",def:"A dark violet ink applied on the left index finger of voters at polling stations to prevent double voting. Made exclusively by Mysore Paints and Varnish Limited since 1962."},
  {cat:"voter",term:"Postal Ballot",hindi:"डाक मत पत्र",def:"A facility allowing specific categories (armed forces, police on election duty, senior citizens 85+, PwD) to cast their vote by post without visiting a polling booth."},
  {cat:"voter",term:"cVIGIL",hindi:"सी-विजिल",def:"ECI's mobile app allowing citizens to report MCC violations with photo/video evidence. Reports are geotagged and must be addressed by election authorities within 100 minutes."},
  {cat:"legal",term:"RPA 1951",hindi:"जन प्रतिनिधित्व अधिनियम",def:"Representation of the People Act, 1951 — the primary law governing conduct of elections, qualifications and disqualifications of candidates, and electoral offences."},
  {cat:"legal",term:"Article 324",hindi:"अनुच्छेद 324",def:"Constitutional provision establishing the Election Commission of India and vesting it with superintendence, direction, and control of all elections to Parliament and State Legislatures."},
  {cat:"legal",term:"Section 126 RPA",hindi:"धारा 126",def:"Provision prohibiting any public meeting, procession, or campaign activity within 48 hours before the close of polling in any constituency — the mandatory campaign silence period."},
  {cat:"legal",term:"Anti-Defection Law",hindi:"दल-बदल विरोधी कानून",def:"10th Schedule of the Constitution — disqualifies an elected member if they voluntarily give up party membership or vote against the party whip without prior permission."},
  {cat:"legal",term:"Floor Test",hindi:"विश्वास मत",def:"A vote in the legislature to determine whether the ruling government commands majority support. Ordered by Governor or President when majority is in doubt after an election."},
  {cat:"party",term:"National Party",hindi:"राष्ट्रीय पार्टी",def:"A political party recognised by ECI as a national party based on vote share or seat criteria across multiple states. Benefits include reserved symbol across all states and free air time on Doordarshan."},
  {cat:"party",term:"Election Symbol",hindi:"चुनाव चिह्न",def:"A unique graphic symbol allotted to recognised parties (reserved) or independent candidates (free symbols from ECI's approved list) for identification on the EVM ballot unit."},
  {cat:"party",term:"Alliance / Gathbandhan",hindi:"गठबंधन",def:"A formal arrangement between two or more political parties to contest elections together, either as a pre-poll alliance with seat-sharing, or a post-poll coalition to form government."},
];

const TRACKER_ITEMS = [
  {title:"Check my name on Electoral Roll",detail:"Visit voters.eci.gov.in or call 1950 to verify your registration is active.",prio:"h"},
  {title:"Download the Voter Helpline App",detail:"Official ECI app for booth finder, roll search, and all voter services.",prio:"m"},
  {title:"Confirm my Polling Booth address",detail:"Booth addresses can change. Verify before Election Day, not on it.",prio:"h"},
  {title:"Ensure Voter ID (EPIC) is valid",detail:"If damaged, apply for replacement at NVSP. Aadhaar is also accepted.",prio:"m"},
  {title:"Research all candidates in my constituency",detail:"Check affidavits on myneta.info — criminal records, assets, education.",prio:"h"},
  {title:"Read party manifestos",detail:"All major party manifestos are on official party and ECI websites.",prio:"l"},
  {title:"Download cVIGIL App",detail:"To report any MCC violations I witness during the election period.",prio:"l"},
  {title:"Plan my Election Day commute",detail:"Know the route, timing, and transport to my polling booth in advance.",prio:"m"},
  {title:"Keep valid photo ID ready",detail:"Keep EPIC or Aadhaar accessible. No phones inside polling booth.",prio:"h"},
  {title:"Encourage family members to vote",detail:"Share official voter information — not unverified WhatsApp forwards.",prio:"l"},
  {title:"Learn how to use the EVM",detail:"ECI's YouTube channel shows exactly how to press the button and how VVPAT works.",prio:"l"},
  {title:"Cast my vote on Election Day",detail:"The final and most important step. Every vote strengthens democracy.",prio:"h"},
];

const QUICK_QS = [
  "How do I check my name on the voter list?",
  "What is NOTA in Indian elections?",
  "How are Rajya Sabha members elected?",
  "What is the role of the Election Commission?",
  "Explain State Assembly elections in India",
];

// ══════════════════════════════════════════════════
//  COMPONENTS
// ══════════════════════════════════════════════════

function AshokChakra({ size = 34 }) {
  const spokes = Array.from({ length: 24 }, (_, i) => {
    const angle = (i * 15 * Math.PI) / 180;
    const x1 = 17 + 6 * Math.cos(angle), y1 = 17 + 6 * Math.sin(angle);
    const x2 = 17 + 15 * Math.cos(angle), y2 = 17 + 15 * Math.sin(angle);
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#003580" strokeWidth="1" opacity="0.7" />;
  });
  return (
    <svg width={size} height={size} viewBox="0 0 34 34">
      <circle cx="17" cy="17" r="15" fill="none" stroke="#FF6B00" strokeWidth="1.2" opacity="0.35" />
      <circle cx="17" cy="17" r="10" fill="none" stroke="#003580" strokeWidth="0.8" opacity="0.4" />
      {spokes}
      <circle cx="17" cy="17" r="2.2" fill="#E8621A" />
    </svg>
  );
}

function ProgressRing({ pct, size = 130, stroke = 9 }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)" }}>
      <defs>
        <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E8621A" />
          <stop offset="100%" stopColor="#1B6B3A" />
        </linearGradient>
      </defs>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#EDE7DC" strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="url(#rg)" strokeWidth={stroke}
        strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
    </svg>
  );
}

function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div className="toast-wrap">
      <div className="toast">{msg}</div>
    </div>
  );
}

// ── HOME ──────────────────────────────────────────

const PartyLogo = ({ party, size = 24 }) => {
  if (party === "NDA" || party === "BJP") return <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 4px 6px rgba(232,98,26,0.4))' }}><circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#E8621A" strokeWidth="3"/><path d="M50 20 C70 20, 85 45, 85 65 C85 85, 15 85, 15 65 C15 45, 30 20, 50 20 Z" fill="#E8621A" /><path d="M50 30 C60 30, 75 50, 75 70 C75 80, 25 80, 25 70 C25 50, 40 30, 50 30 Z" fill="#C4511A" /><path d="M50 40 C55 40, 65 60, 65 75 C65 80, 35 80, 35 75 C35 60, 45 40, 50 40 Z" fill="#FFF3EB" /></svg>;
  if (party === "INDIA" || party === "INC") return <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 4px 6px rgba(27,107,58,0.4))' }}><circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#1B6B3A" strokeWidth="3"/><path d="M30 80 C20 60, 25 40, 35 40 C40 40, 45 50, 45 50 C45 30, 50 25, 55 25 C60 25, 65 30, 65 50 C65 50, 70 40, 75 40 C80 40, 85 60, 70 80 Z" fill="#1B6B3A" /></svg>;
  if (party === "TMC") return <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 4px 6px rgba(96,208,255,0.4))' }}><circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#60D0FF" strokeWidth="3"/><path d="M30 70 Q50 30, 70 70 M40 70 Q50 40, 60 70" stroke="#60D0FF" strokeWidth="8" fill="none" strokeLinecap="round" /><circle cx="50" cy="30" r="6" fill="#60D0FF" /></svg>;
  return <svg width={size} height={size} viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#E5DDD0" stroke="#5C5753" strokeWidth="3"/><text x="50" y="65" fontSize="36" textAnchor="middle" fill="#5C5753" fontWeight="bold">{party.slice(0,2)}</text></svg>;
};

function Home({ setPage }) {
  return (
    <div className="page">
      <div className="hero">
        <div className="hero-bg" />
        <svg className="hero-mandala" viewBox="0 0 400 400" fill="none" aria-hidden>
          {[180,140,100,60,24].map((r,i)=>(
            <circle key={i} cx="200" cy="200" r={r} stroke={i%2===0?"#E8621A":"#003580"} strokeWidth="0.8" opacity={0.6-i*0.1}/>
          ))}
          {[0,45,90,135].map(a=>{
            const rad=a*Math.PI/180;
            return <line key={a} x1={200+185*Math.cos(rad)} y1={200+185*Math.sin(rad)} x2={200-185*Math.cos(rad)} y2={200-185*Math.sin(rad)} stroke="#1B6B3A" strokeWidth="0.5" opacity="0.5"/>;
          })}
        </svg>
        <div className="hero-left">
          <div className="eyebrow">
            <div className="flag-mini"><div className="fs"/><div className="fw"><svg width="8" height="8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#003580" strokeWidth="2.5"/><circle cx="12" cy="12" r="1.8" fill="#003580"/></svg></div><div className="fg"/></div>
            <span className="eyebrow-text">भारत निर्वाचन आयोग · Civic Education</span>
          </div>
          <h1 className="hero-h1">
            Understanding<br/>
            <em>Indian Democracy</em><br/>
            <span className="green-line">Starts Here</span>
          </h1>
          <p className="hero-sub">The most comprehensive, interactive election education platform for India — covering every phase from Model Code of Conduct to government formation, powered by AI.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => setPage("process")}>Explore the Process →</button>
            <button className="btn-secondary" onClick={() => setPage("voter")}>Find Your Journey</button>
          </div>
          <div className="hero-stats">
            {[["96.8Cr","Registered Voters"],["543","Lok Sabha Seats"],["7","Election Phases"],["67.4%","2024 Turnout"]].map(([n,l])=>(
              <div key={l}><div className="hstat-num">{n}</div><div className="hstat-lbl">{l}</div></div>
            ))}
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-card">
            <div className="hc-head">
              <div className="hc-label">Lok Sabha 2024</div>
              <div className="hc-title">General Election Phases</div>
            </div>
            <div className="hc-body">
              {[["📣","Announcement & MCC","Model Code of Conduct enforced","s"],["📝","Nomination Filing","Candidates file Form 2A with RO","g"],["🗳️","Phased Polling","7 phases, 96.8 crore voters","b"],["📊","Vote Counting","EVM results after sealing","o"],["🏛️","Government Formation","PM sworn in at Rashtrapati Bhavan","p"]].map(([icon,name,detail,col],i)=>(
                <div key={i} className="hc-phase" onClick={()=>setPage("process")}>
                  <div className="hc-dot" style={{background:col==="s"?"#FFF0E5":col==="g"?"#EAF5EF":col==="b"?"#EEF3FF":col==="o"?"#FFF8EC":"#F5EAFF"}}>{icon}</div>
                  <div className="hc-info"><div className="hc-name">{name}</div><div className="hc-detail">{detail}</div></div>
                  <div className="hc-arr">→</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="features-strip">
        {[["🗺️","Election Timeline","All 6 phases with steps, law, and key facts","process"],["🙋","Voter Journey","Personalised guide for voters, candidates, agents","voter"],["🤖","AI Advisor","Ask anything about Indian elections — non-partisan","advisor"],["✅","Voter Tracker","Personal civic readiness checklist","tracker"]].map(([icon,name,desc,pg])=>(
          <div key={pg} className="feat-item" onClick={()=>setPage(pg)}>
            <div className="feat-icon">{icon}</div>
            <div className="feat-name">{name}</div>
            <div className="feat-desc">{desc}</div>
          </div>
        ))}
      </div>

      <div className="dark-section">
        <div className="dark-inner">
          <div>
            <div className="dark-pill">🇮🇳 World's Largest Democracy</div>
            <h2 className="dark-h">India's Electoral<br/>System at a Glance</h2>
            <p className="dark-p">From the snows of Kashmir to the beaches of Kanyakumari, India conducts the largest democratic exercise on Earth — spanning weeks, states, and hundreds of millions of voters.</p>
            <div className="facts-list">
              {[["🗳️","10.5L+","Polling Stations across India"],["👮","1.5Cr","Poll staff deployed each election"],["🏛️","28+8","States and Union Territories"],["⚡","EVM","Electronic Voting Machine since 2004"]].map(([icon,val,desc])=>(
                <div key={val} className="fact-item">
                  <div className="fact-icon">{icon}</div>
                  <div><div className="fact-val">{val}</div><div className="fact-desc">{desc}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div className="state-card">
            <div className="sc-title">State Party Map · 2024</div>
            <div className="sc-sub">Winning Alliance by State</div>
            <div className="state-grid">
              {[["Uttar Pradesh","NDA","o"],["Telangana","INDIA","g"],["Gujarat","NDA","o"],["West Bengal","TMC","t"],["Karnataka","INDIA","g"],["Rajasthan","NDA","o"],["Punjab","INDIA","b"],["Madhya Pradesh","NDA","o"],["Himachal","INDIA","g"],["Assam","NDA","o"],["Kerala","LDF","x"],["Tamil Nadu","INDIA","g"]].map(([s,p,c])=>(
                <div key={s} className={`sp sp-${c} glass-card hover-lift stagger-2`} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", padding: "16px", border: "1px solid rgba(255,255,255,0.1)" }}><PartyLogo party={p} size={42} /><div style={{fontWeight: 700, fontSize: "0.9rem", textAlign: "center", lineHeight: "1.2"}}>{s}</div><div className="sp-party-badge" style={{ background: c==="o"?"#FFF3EB":c==="g"?"#EAF5EF":c==="t"?"#EAF8FF":"#F2F2F2", color: c==="o"?"#E8621A":c==="g"?"#1B6B3A":c==="t"?"#1A90D9":"#5C5753", padding: "4px 12px", borderRadius: "100px", fontSize: "0.75rem", fontWeight: "bold" }}>{p}</div></div>
              ))}
            </div>
            <div className="legend">
              {[["#FF8C50","NDA"],["#5DCF8A","INDIA Alliance"],["#60D0FF","TMC"],["rgba(255,255,255,0.25)","Other"]].map(([col,lbl])=>(
                <div key={lbl} className="leg-item"><div className="leg-dot" style={{background:col}}/>{lbl}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── PROCESS ──────────────────────────────────────
function Process({ setPage }) {
  const [active, setActive] = useState(0);
  const ph = PHASES[active];
  const tagClass = { r:"tag-r", o:"tag-o", d:"tag-d" };
  return (
    <div className="page">
      <div className="page-hero">
        <div className="ph-pill">📋 How India Votes</div>
        <h1 className="ph-h1">The Complete Indian<br/>Election Process</h1>
        <p className="ph-sub">From the Election Commission's announcement to the oath of office — every step explained clearly with real laws and constitutional provisions.</p>
      </div>
      <div className="phase-tabs-wrap">
        <div className="phase-tabs">
          {PHASES.map((p, i) => (
            <button key={i} className={`phase-tab ${active === i ? "active" : ""}`} onClick={() => setActive(i)}>
              <span className="phase-num">{i + 1}</span>
              {p.title.split("—")[0].split("&")[0].trim()}
            </button>
          ))}
        </div>
      </div>
      <div className="process-body">
        <div className="process-layout" key={active}>
          <div>
            <div className={`proc-badge ${ph.badge}`}>{ph.label}</div>
            <h2 className="proc-h">{ph.title}</h2>
            <p className="proc-intro">{ph.intro}</p>
            <div className="steps-list">
              {ph.steps.map((s, i) => (
                <div key={i} className="step-row" style={{ animationDelay: `${i * 0.06}s` }}>
                  <div className="step-n">{s.n}</div>
                  <div className="step-body">
                    <div className="step-title">{s.title}</div>
                    <div className="step-desc">{s.desc}</div>
                    <span className={`step-tag ${tagClass[s.tag]}`}>{s.tagLabel}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="side-card">
            <div className="sc-head">
              <div className="sc-head-icon">{ph.icon}</div>
              <div className="sc-head-title">{ph.sideTitle}</div>
              <div className="sc-head-sub">{ph.label}</div>
            </div>
            <div className="sc-body">
              {ph.facts.map((f, i) => (
                <div key={i} className="sc-fact">
                  <div className="sc-fact-icon">{f.icon}</div>
                  <div><div className="sc-fact-label">{f.label}</div><div className="sc-fact-val">{f.val}</div></div>
                </div>
              ))}
            </div>
            <button className="sc-cta" onClick={() => setPage("advisor")}>Ask AI About This Phase →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── VOTER JOURNEY ─────────────────────────────────
function VoterJourney({ showToast }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [checked, setChecked] = useState({});
  const [activeStep, setActiveStep] = useState(0);
  const role = JOURNEY_ROLES[roleIdx];
  const checklist = role.checklist;
  const doneCount = checklist.filter((_, i) => checked[`${roleIdx}-${i}`]).length;
  const pct = checklist.length ? Math.round((doneCount / checklist.length) * 100) : 0;
  const badgeClass = { r:"sb-r", o:"sb-o", d:"sb-d" };

  const handleCheck = (i) => {
    const key = `${roleIdx}-${i}`;
    setChecked(prev => {
      const n = { ...prev };
      if (n[key]) delete n[key]; else { n[key] = true; showToast("✓ Step marked!"); }
      return n;
    });
  };

  return (
    <div className="page">
      <div className="voter-hero">
        <div className="vh-pill">🙋 Personalised Civic Guide</div>
        <h1 className="vh-h1">Your Civic Journey<br/>in Indian Democracy</h1>
        <p className="vh-sub">Select your role to get a personalised, step-by-step guide to participating in India's democratic process.</p>
      </div>
      <div className="roles-wrap">
        <div className="roles-label">Choose your role</div>
        <div className="roles-grid">
          {JOURNEY_ROLES.map((r, i) => (
            <div key={i} className={`role-btn ${roleIdx === i ? "active" : ""}`} onClick={() => { setRoleIdx(i); setActiveStep(0); }}>
              <span className="role-icon">{r.icon}</span>
              <div className="role-name">{r.name}</div>
              <div className="role-sub">{r.sub}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="journey-content" key={roleIdx}>
        <div className="steps-timeline">
          {role.steps.map((step, i) => (
            <div key={i} className={`jstep ${activeStep === i ? "act" : ""}`} onClick={() => setActiveStep(i)} style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="jstep-dot">{step.icon}</div>
              <div className="jstep-inner">
                <div className="jstep-card">
                  <div className="jstep-meta">
                    <span className="jstep-num">Step {i + 1}</span>
                    <span className={`jstep-badge ${badgeClass[step.tag]}`}>{step.tagLabel}</span>
                  </div>
                  <div className="jstep-title">{step.title}</div>
                  <div className="jstep-desc">{step.desc}</div>
                  {step.tip && <div className="jstep-tip">💡 {step.tip}</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="j-sidebar-card">
          <div className="j-sidebar-title">Civic Readiness</div>
          <div className="j-sidebar-sub">Track your preparation for {role.name}</div>
          <div className="ring-wrap">
            <ProgressRing pct={pct} size={130} stroke={9} />
            <div className="ring-center">
              <div className="ring-pct">{pct}%</div>
              <div className="ring-lbl">Ready</div>
            </div>
          </div>
          <div className="checklist">
            {checklist.map((item, i) => {
              const key = `${roleIdx}-${i}`;
              return (
                <div key={i} className={`check-item ${checked[key] ? "done" : ""}`} onClick={() => handleCheck(i)}>
                  <div className="check-box">✓</div>
                  <div className="check-text">{item}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── AI ADVISOR ────────────────────────────────────
function Advisor() {
  const [msgs, setMsgs] = useState([{ role: "bot", text: "नमस्ते! 🙏 I'm the Matdata AI Advisor — your non-partisan guide to Indian elections and democracy. I can explain the election process, voter registration (NVSP, Form 6), EVMs, VVPAT, NOTA, MCC, candidate eligibility, government formation, and much more.\n\nWhat would you like to know about Indian democracy?" }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [lang, setLang] = useState("English");
  const msgsRef = useRef(null);

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [msgs]);

  const send = async (text) => {
    if (busy || !text.trim()) return;
    const q = text.trim();
    setInput("");
    setMsgs(prev => [...prev, { role: "user", text: q }]);
    setBusy(true);
    setMsgs(prev => [...prev, { role: "typing" }]);
    const history = msgs.filter(m => m.role !== "typing").map(m => ({ role: m.role === "bot" ? "assistant" : "user", content: m.text }));
    const langPrompt = lang === "English" ? "" : `\n\n(IMPORTANT: You MUST provide your response entirely in ${lang})`;
    history.push({ role: "user", content: q + langPrompt });
    try {
      const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json();
      const reply = data.reply || "No response received. Please try again.";
      setMsgs(prev => [...prev.filter(m => m.role !== "typing"), { role: "bot", text: reply }]);
    } catch {
      setMsgs(prev => [...prev.filter(m => m.role !== "typing"), { role: "bot", text: "Connection error. For official election information, visit eci.gov.in or call the voter helpline 1950." }]);
    }
    setBusy(false);
  };

  const TOPICS = [
    ["🗺️","Full election process step by step","Explain the full Indian election process from announcement to government formation"],
    ["📋","Voter registration (NVSP, Form 6)","How do I register as a voter in India? What is NVSP and Form 6?"],
    ["📜","Model Code of Conduct","What is the Model Code of Conduct in Indian elections and what does it prohibit?"],
    ["🗳️","How EVM and VVPAT work","How does the EVM and VVPAT system work in India? Is it tamper-proof?"],
    ["💰","Campaign finance & limits","What are the election expenditure limits for candidates in India?"],
    ["🏛️","Government formation","How is a government formed after elections in India?"],
    ["🎖️","Candidate eligibility","What are the eligibility criteria to contest Lok Sabha elections?"],
    ["🗺️","Delimitation of constituencies","Explain the delimitation process for constituencies in India"],
  ];

  return (
    <div className="page">
      <div className="advisor-wrap">
        <div className="advisor-left">
          <div className="al-title">AI Civic Advisor</div>
          <div className="al-sub">Non-partisan election education. Ask anything about Indian democracy.</div>
          <div className="al-section-label">Browse Topics</div>
          {TOPICS.map(([icon, label, q], i) => (
            <button key={i} className="topic-btn" onClick={() => send(q)}>
              <span className="topic-icon">{icon}</span>
              <span className="topic-text">{label}</span>
            </button>
          ))}
          <div className="al-disclaimer">ℹ️ Civic education only. For official matters verify with <strong>eci.gov.in</strong> or call <strong>1950</strong>.</div>
        </div>
        <div className="advisor-right">
          <div className="chat-top">
            <div className="chat-av">🏛️</div>
            <div style={{ flex: 1 }}>
              <div className="chat-av-name">Matdata AI — Civic Intelligence Advisor</div>
              <div className="chat-av-status"><div className="live-dot" /> Active · Non-partisan · Powered by Gemini</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--cream2)', padding: '6px 12px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: '600' }}>
              🌐 
              <select value={lang} onChange={e => setLang(e.target.value)} style={{ background: 'transparent', border: 'none', outline: 'none', fontWeight: 'bold', cursor: 'pointer', color: 'var(--ink)' }}>
                <option value="English">English</option>
                <option value="Hindi">हिंदी (Hindi)</option>
                <option value="Bengali">বাংলা (Bengali)</option>
                <option value="Telugu">తెలుగు (Telugu)</option>
                <option value="Marathi">मराठी (Marathi)</option>
                <option value="Tamil">தமிழ் (Tamil)</option>
              </select>
            </div>
          </div>
          <div className="chat-msgs" ref={msgsRef}>
            {msgs.map((m, i) => (
              m.role === "typing" ? (
                <div key={i} className="cmsg bot">
                  <div className="cmsg-av">🏛️</div>
                  <div className="cmsg-bub"><div className="typing-bub"><span/><span/><span/></div></div>
                </div>
              ) : (
                <div key={i} className={`cmsg ${m.role}`}>
                  <div className="cmsg-av">{m.role === "bot" ? "🏛️" : "👤"}</div>
                  <div className="cmsg-bub" style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>
                </div>
              )
            ))}
          </div>
          <div className="quick-qs">
            {QUICK_QS.map((q, i) => (
              <button key={i} className="qq" onClick={() => send(q)}>{q}</button>
            ))}
          </div>
          <div className="chat-inputrow">
            <input className="chat-input-field" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send(input)} placeholder="Ask anything about Indian elections, voting rights, EVM, MCC..." />
            <button className="chat-send" onClick={() => send(input)}>➤</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── GLOSSARY ──────────────────────────────────────
function Glossary() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("all");
  const filtered = GLOSSARY.filter(t => {
    const catOk = cat === "all" || t.cat === cat;
    const q = search.toLowerCase();
    const searchOk = !q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q) || t.hindi.includes(q);
    return catOk && searchOk;
  });
  const catLabel = { process: "Election Process", voter: "Voter Rights", legal: "Legal & Constitutional", party: "Parties & Symbols" };
  const CATS = ["all","process","voter","legal","party"];
  const CLABELS = ["All Terms","Election Process","Voter Rights","Legal & Constitutional","Parties & Symbols"];
  return (
    <div className="page">
      <div className="gloss-hero">
        <div className="gh-pill">📚 शब्दकोश · Dictionary</div>
        <h1 className="gh-h1">Indian Election Glossary</h1>
        <p className="gh-sub">Master every term, acronym, and concept in Indian electoral democracy — from EVM to NOTA, MCC to RPA 1951.</p>
        <div className="gloss-search-wrap">
          <input className="gloss-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search in English or Hindi..." />
          <span className="gs-icon">🔍</span>
        </div>
      </div>
      <div className="gloss-cats">
        {CATS.map((c, i) => (
          <button key={c} className={`gcat-btn ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{CLABELS[i]}</button>
        ))}
      </div>
      <div className="gloss-grid">
        {filtered.length ? filtered.map((t, i) => (
          <div key={i} className="gterm">
            <div className={`gcat-label gc-${t.cat}`}>{catLabel[t.cat]}</div>
            <div className="gt-term">{t.term}</div>
            <div className="gt-hindi">{t.hindi}</div>
            <div className="gt-def">{t.def}</div>
          </div>
        )) : <div style={{ gridColumn: "1/-1", color: "var(--muted)", padding: "24px 0" }}>No terms found. Try a different search.</div>}
      </div>
    </div>
  );
}

// ── TRACKER ───────────────────────────────────────
function Tracker({ showToast }) {
  const [checked, setChecked] = useState(new Set());
  const toggle = (i) => {
    setChecked(prev => {
      const n = new Set(prev);
      if (n.has(i)) n.delete(i); else { n.add(i); showToast("✓ Item completed!"); }
      return n;
    });
  };
  const total = TRACKER_ITEMS.length;
  const done = checked.size;
  const pct = Math.round((done / total) * 100);
  const msgs = ["Start ticking off items to track your civic readiness 🇮🇳","Great start! Keep going, every step matters.","Halfway there! You're becoming election-ready.","Almost fully prepared! Just a few more steps.","🎉 Fully prepared! Go vote and make India proud!"];
  const mi = pct === 0 ? 0 : pct <= 25 ? 1 : pct <= 60 ? 2 : pct < 100 ? 3 : 4;
  const pc = { h:"ph", m:"pm", l:"pl" };
  const pl = { h:"High", m:"Medium", l:"Low" };
  return (
    <div className="page">
      <div className="tracker-hero">
        <div className="th-pill">✅ Voter Readiness</div>
        <h1>Voter Readiness Tracker</h1>
        <p>Your personal civic checklist — complete every step to be fully prepared for India's next election.</p>
      </div>
      <div className="tracker-body">
        <div>
          <div className="tracker-section-title">Your Election Preparation Checklist</div>
          <div className="tracker-list">
            {TRACKER_ITEMS.map((item, i) => (
              <div key={i} className={`tc-item ${checked.has(i) ? "done" : ""}`} onClick={() => toggle(i)}>
                <div className="tc-check">✓</div>
                <div className="tc-content">
                  <div className="tc-title">{item.title}</div>
                  <div className="tc-detail">{item.detail}</div>
                </div>
                <div className={`tc-prio ${pc[item.prio]}`}>{pl[item.prio]}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="progress-card">
          <div className="pc-title">Civic Readiness Score</div>
          <div className="pc-sub">Complete items to improve your score</div>
          <div className="big-ring">
            <ProgressRing pct={pct} size={160} stroke={11} />
            <div className="big-ring-center">
              <div className="br-pct">{pct}%</div>
              <div className="br-lbl">Ready</div>
            </div>
          </div>
          <div className="pc-stats">
            <div className="pc-stat"><div className="pc-stat-val">{done}</div><div className="pc-stat-lbl">Completed</div></div>
            <div className="pc-stat"><div className="pc-stat-val">{total - done}</div><div className="pc-stat-lbl">Remaining</div></div>
          </div>
          <div className="pc-msg">{msgs[mi]}</div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════
//  ROOT APP
// ══════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  };

  const goPage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const TABS = [
    { id: "home", label: "होम" },
    { id: "process", label: "Election Process" },
    { id: "voter", label: "Voter Journey" },
    { id: "advisor", label: "AI Advisor" },
    { id: "glossary", label: "Glossary" },
    { id: "tracker", label: "Tracker" },
  ];

  return (
    <>
      <style>{STYLES}</style>
      <div className="app-root">
        <nav className="nav">
          <div className="nav-brand" onClick={() => goPage("home")}>
            <div className="nav-chakra-wrap"><AshokChakra size={34} /></div>
            <div>
              <div className="nav-title">मत<span>दाता</span></div>
              <div className="nav-sub">India Election Intelligence</div>
            </div>
          </div>
          <div className="nav-tabs">
            {TABS.map(t => (
              <button key={t.id} className={`nav-tab ${page === t.id ? "active" : ""}`} onClick={() => goPage(t.id)}>{t.label}</button>
            ))}
          </div>
          <button className="nav-cta hover-lift" onClick={() => goPage("advisor")}>Ask AI Advisor</button>
        </nav>
        <div className="stagger-1"><LiveData /></div>

        {page === "home" && <Home setPage={goPage} />}
        {page === "process" && <Process setPage={goPage} />}
        {page === "voter" && <VoterJourney showToast={showToast} />}
        {page === "advisor" && <Advisor />}
        {page === "glossary" && <Glossary />}
        {page === "tracker" && <Tracker showToast={showToast} />}

        {toast && <Toast msg={toast} />}
      </div>
    </>
  );
}
