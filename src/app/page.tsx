"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// ==================== TYPES ====================
type SectionKey = "top" | "modules" | "business" | "demos" | "community" | "contact";

type EcoModule = {
  acronym: string;
  fullName: string;
  badge: string;
  color: string;
  imgSrc: string;
  desc: string;
  definition: string;
  createdFor: string;
  independentUse: string;
  ecosystemUse: string;
  sectors: string[];
  signals: string[];
  outputs: string[];
  evidence: string[];
};

// ==================== NAV — IDs match section ids exactly ====================
// Architecture dropdown — scroll targets vs modal targets
// action "scroll" → smooth-scroll to that section id on the page
// action "modal"  → open CNL/CES in a modal (not in the page scroll)
const ARCH_ITEMS = [
  { label: "NINURTA", action: "scroll", target: "ninurta" },
  { label: "UCAE",    action: "scroll", target: "ucae" },
  { label: "AETRA",   action: "scroll", target: "aetra" },
];



const ECO_MODULES: EcoModule[] = [
  {
    acronym: "K24.1-RS",
    fullName: "Runtime Sovereign Authority",
    badge: "Authority",
    color: "#8BA0C0",
    imgSrc: "/06-K24_1-RS.png",
    desc: "Command authority for the CNS ecosystem. Integrates module evidence and emits the final deterministic causal decision.",
    definition: "K24.1-RS is the authority layer that consolidates module-level evidence, resolves decision pressure, and produces the final system posture under a bounded runtime contract.",
    createdFor: "Created to prevent fragmented module outputs from becoming uncontrolled operational decisions. It centralizes authority without exposing the underlying kernel.",
    independentUse: "As an independent module, K24.1-RS applies where a mission system needs a deterministic authority layer to classify, approve, reject, or escalate operational states.",
    ecosystemUse: "Inside CNS, K24.1-RS is the final authority that receives evidence from NCM, MDFE, ACDK, KECS, ADIK, Iron Guardian, and SQS/DEEL before a runtime posture is emitted.",
    sectors: ["Defense operations", "Critical infrastructure", "Mission governance", "Sovereign systems"],
    signals: ["Module verdicts", "Runtime status", "Policy boundaries", "Evidence hashes"],
    outputs: ["Final decision posture", "Authority trace", "Escalation status", "Rejected-action accounting"],
    evidence: ["Decision ledger", "Run manifest", "Merkle root", "Authority chain"],
  },
  {
    acronym: "ACDK v4.1",
    fullName: "Adaptive Causal Decision Kernel",
    badge: "Decision",
    color: "#B83232",
    imgSrc: "/04-ACDK.png",
    desc: "Strategic causal decision governance for complex operating conditions, mission planning, and adaptive risk posture.",
    definition: "ACDK is the decision kernel for strategic causal interpretation. It converts multi-condition operational context into bounded decision options.",
    createdFor: "Created for environments where risk changes across time, domain, and mission priority, and where decision posture must remain explainable.",
    independentUse: "As an independent module, ACDK applies to mission planning, scenario evaluation, infrastructure prioritization, and risk-aware operational governance.",
    ecosystemUse: "Inside CNS, ACDK contributes strategic decision pressure and scenario interpretation to the sovereign authority layer.",
    sectors: ["Mission planning", "Defense analysis", "Infrastructure risk", "Emergency operations"],
    signals: ["Scenario context", "Risk indicators", "Priority rules", "Operational constraints"],
    outputs: ["Decision posture", "Risk class", "Scenario ranking", "Escalation recommendation"],
    evidence: ["Decision trace", "Criteria map", "Policy context", "Scenario audit frame"],
  },
  {
    acronym: "NCM v2.1",
    fullName: "Nexus Causal Module",
    badge: "Edge",
    color: "#00A85E",
    imgSrc: "/09-NCM.png",
    desc: "Compact deterministic causal operation for edge devices, robotics, drones, and autonomous platforms.",
    definition: "NCM is the edge causal module. It evaluates local operational state close to the physical system without relying on cloud availability.",
    createdFor: "Created for local, embedded, or constrained environments where latency, connectivity, and autonomy are operational constraints.",
    independentUse: "As an independent module, NCM applies to drones, robotics, sensors, industrial controllers, and autonomous systems that need local bounded decisions.",
    ecosystemUse: "Inside CNS, NCM provides edge-level causal pressure and local state evidence to the full ecosystem authority chain.",
    sectors: ["Drones", "Robotics", "Embedded platforms", "Autonomous systems", "Industrial edge"],
    signals: ["Local telemetry", "Sensor state", "Edge constraints", "Latency-sensitive events"],
    outputs: ["Local verdict", "Edge risk class", "Containment hint", "State transition"],
    evidence: ["Edge event record", "Module contribution row", "Replay input", "Hash-linked output"],
  },
  {
    acronym: "MDFE v3.1",
    fullName: "Multi-Domain Fusion Engine",
    badge: "Fusion",
    color: "#6C32D4",
    imgSrc: "/08-MDFE.png",
    desc: "Transforms fragmented operational streams into one coherent multi-domain causal context.",
    definition: "MDFE is the fusion layer that aligns heterogeneous telemetry into a coherent causal context before downstream decisions are made.",
    createdFor: "Created because critical systems rarely operate in one domain. It reduces fragmented interpretation across sensors, sectors, and operational layers.",
    independentUse: "As an independent module, MDFE applies to sensor fusion, situational awareness, infrastructure monitoring, aerospace streams, and cyber-physical correlation.",
    ecosystemUse: "Inside CNS, MDFE feeds unified cross-domain context to ACDK, KECS, K24.1-RS, and evidence packaging layers.",
    sectors: ["Sensor fusion", "Aerospace", "Energy systems", "Cyber-physical systems", "Situational awareness"],
    signals: ["Multi-domain feeds", "Sensor streams", "Temporal context", "Operational metadata"],
    outputs: ["Fused causal context", "Domain alignment", "Signal conflict flags", "Cross-domain contribution"],
    evidence: ["Fusion matrix", "Contribution rows", "Source mapping", "Hash-linked manifest"],
  },
  {
    acronym: "KECS",
    fullName: "Kinetic Entropy Coherence System",
    badge: "Coherence",
    color: "#4D94FF",
    imgSrc: "/07-KECS.png",
    desc: "Causal coherence evaluation, kinetic entropy analysis, cascade stability, fault detection, and safe-state containment.",
    definition: "KECS is the coherence and entropy module. It evaluates whether system behavior remains structurally coherent or is drifting toward instability.",
    createdFor: "Created to identify instability before it appears as an uncontrolled effect, especially in systems where small deviations can cascade.",
    independentUse: "As an independent module, KECS applies to energy grids, industrial process control, aerospace systems, logistics networks, financial infrastructure, and safety monitoring.",
    ecosystemUse: "Inside CNS, KECS contributes coherence pressure, cascade risk, fault detection, and containment evidence to the final authority layer.",
    sectors: ["Energy grid", "Industrial control", "Aerospace systems", "Critical infrastructure", "Safety operations"],
    signals: ["Entropy drift", "Coherence loss", "Cascade indicators", "Fault signatures"],
    outputs: ["Coherence verdict", "Cascade risk", "Safe-state signal", "Containment trigger"],
    evidence: ["Entropy frame", "Coherence score", "Fault trace", "Replayable event record"],
  },
  {
    acronym: "ADIK / AetherCore",
    fullName: "Deterministic Integrity Kernel",
    badge: "Integrity",
    color: "#C85A18",
    imgSrc: "/05-ADIK.png",
    desc: "Preserves trust between physical operational state and evidence-supported deterministic output.",
    definition: "ADIK is the integrity kernel that protects consistency between input state, timing, computation path, and repeatable output.",
    createdFor: "Created to reduce ambiguity between what the physical system produced, what the runtime processed, and what evidence later proves.",
    independentUse: "As an independent module, ADIK applies to physical control systems, industrial automation, robotics, aerospace instrumentation, and evidence-sensitive execution.",
    ecosystemUse: "Inside CNS, ADIK reinforces state integrity and repeatability for module outputs before they are integrated into final decisions.",
    sectors: ["Physical control", "Aerospace", "Energy infrastructure", "Robotics", "Industrial automation"],
    signals: ["Timing state", "Input consistency", "Execution path", "Output determinism"],
    outputs: ["Integrity verdict", "Repeatability status", "Timing consistency", "State validation"],
    evidence: ["Integrity seal", "Timing trace", "Input-output hash", "Deterministic proof frame"],
  },
  {
    acronym: "Iron Guardian V3",
    fullName: "Runtime Enforcement and Protection Shield",
    badge: "Protection",
    color: "#C8A84B",
    imgSrc: "/02-IRON_GUARDIAN.png",
    desc: "Runtime enforcement, containment, integrity monitoring, autonomous response logic, and bounded execution protection.",
    definition: "Iron Guardian is the runtime shield. It enforces bounded execution and protects the environment where deterministic CNS decisions operate.",
    createdFor: "Created to keep causal decisions from becoming exposed, unbounded, or unsafe at runtime when operational pressure changes.",
    independentUse: "As an independent module, Iron Guardian applies to secure compute environments, embedded protection, mission systems, industrial control, and sovereign infrastructure.",
    ecosystemUse: "Inside CNS, Iron Guardian acts as runtime executor and protection layer after authority decisions are emitted.",
    sectors: ["Secure compute", "Mission systems", "Industrial control", "Embedded protection", "Sovereign infrastructure"],
    signals: ["Runtime integrity", "Threat status", "Execution boundary", "Containment rules"],
    outputs: ["Runtime enforcement", "Containment action", "Protection status", "Escalation block"],
    evidence: ["Runtime log", "Containment trace", "Executor field", "Protection seal"],
  },
  {
    acronym: "SQS / DEEL",
    fullName: "Sealed Quality System / Deterministic Evidence and Execution Ledger",
    badge: "Evidence",
    color: "#007A6E",
    imgSrc: "/03-SQS_-_DEEL.png",
    desc: "Sealed evidence boundaries, deterministic evidence packaging, traceability, auditability, and external review support.",
    definition: "SQS/DEEL is the evidence and ledger layer that packages CNS outputs into reviewable, sealed, and hash-verifiable records.",
    createdFor: "Created so outputs are not only operationally useful, but also inspectable after the fact by reviewers, partners, or institutional evaluators.",
    independentUse: "As an independent module, SQS/DEEL applies to audit systems, compliance workflows, evidence packaging, quality systems, and external attestation.",
    ecosystemUse: "Inside CNS, SQS/DEEL preserves the evidence chain across module outputs, final authority decisions, manifests, hashes, and audit packages.",
    sectors: ["Audit systems", "Compliance", "Institutional review", "Quality systems", "Evidence packaging"],
    signals: ["Module output", "Manifest data", "Hash records", "Disclosure boundaries"],
    outputs: ["Sealed package", "Evidence ledger", "Review packet", "Audit trace"],
    evidence: ["SHA-256", "Merkle root", "Run seal", "External audit package"],
  },
];

// ==================== UTILS ====================
function safeSrc(src?: string, fallback = "/brand/cns_logo.png") {
  if (!src) return fallback;
  const s = String(src).trim();
  return s || fallback;
}

function scrollToId(id: SectionKey | string) {
  if (id === "top") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ==================== STYLES (exact from original) ====================
function GlobalStyles() {
  return (
    <style jsx global>{`
      :root {
        --cns-blue: rgba(56, 189, 248, 1);
        --cns-blue-soft: rgba(56, 189, 248, 0.22);
        --cns-purple-soft: rgba(168, 85, 247, 0.18);
        --glass: rgba(255, 255, 255, 0.06);
        --ring: rgba(255, 255, 255, 0.12);
      }

      html { scroll-behavior: smooth; }

      @keyframes logoPulse {
        0% { transform: scale(1); filter: drop-shadow(0 0 0 rgba(56, 189, 248, 0)); }
        55% { transform: scale(1.03); filter: drop-shadow(0 0 22px rgba(56, 189, 248, 0.28)); }
        100% { transform: scale(1); filter: drop-shadow(0 0 0 rgba(56, 189, 248, 0)); }
      }
      @keyframes netFloat {
        0% { transform: translate3d(0, 0, 0); opacity: 0.75; }
        50% { transform: translate3d(0, -10px, 0); opacity: 0.95; }
        100% { transform: translate3d(0, 0, 0); opacity: 0.8; }
      }
      @keyframes scanSweep {
        0% { transform: translateY(-40%); opacity: 0; }
        20% { opacity: 0.65; }
        100% { transform: translateY(140%); opacity: 0; }
      }
      @keyframes anticipGlow {
        0% { opacity: 0.25; }
        50% { opacity: 0.65; }
        100% { opacity: 0.25; }
      }
      @keyframes rocketBob {
        0% { transform: translateY(0); }
        50% { transform: translateY(-6px); }
        100% { transform: translateY(0); }
      }
      @keyframes rocketLaunch {
        0% { transform: translateY(0) scale(1); filter: drop-shadow(0 0 22px rgba(56, 189, 248, 0.25)); }
        35% { transform: translateY(-14px) scale(1.01); }
        100% { transform: translateY(-190px) scale(1.02); filter: drop-shadow(0 0 36px rgba(56, 189, 248, 0.35)); }
      }
      @keyframes flameFlicker {
        0% { transform: translateY(0) scaleY(0.9); opacity: 0.65; }
        50% { transform: translateY(2px) scaleY(1.08); opacity: 0.95; }
        100% { transform: translateY(0) scaleY(0.92); opacity: 0.7; }
      }
      @keyframes metricFadeUp {
        0% { opacity: 0; transform: translateY(8px); filter: blur(2px); }
        100% { opacity: 1; transform: translateY(0); filter: blur(0); }
      }
      @keyframes panelGlow {
        0% { opacity: 0.35; }
        50% { opacity: 0.65; }
        100% { opacity: 0.35; }
      }
      @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.22; }
      }
      @keyframes scan {
        0% { transform: translateY(-100%); opacity: 0; }
        20% { opacity: 0.55; }
        100% { transform: translateY(320%); opacity: 0; }
      }

      .glass {
        background: var(--glass);
        border: 1px solid var(--ring);
        backdrop-filter: blur(10px);
      }
      .btnPrimary {
        display: inline-flex; align-items: center; justify-content: center; gap: 10px;
        padding: 10px 14px; border-radius: 999px;
        background: rgba(56, 189, 248, 0.18); border: 1px solid rgba(56, 189, 248, 0.35);
        color: white; transition: transform 180ms ease, background 180ms ease, border 180ms ease;
        cursor: pointer;
      }
      .btnPrimary:hover { transform: translateY(-1px); background: rgba(56, 189, 248, 0.24); border-color: rgba(56, 189, 248, 0.55); }
      .btnGhost {
        display: inline-flex; align-items: center; justify-content: center; gap: 10px;
        padding: 10px 14px; border-radius: 999px;
        background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.12);
        color: rgba(255, 255, 255, 0.9); transition: transform 180ms ease, background 180ms ease, border 180ms ease;
        cursor: pointer;
      }
      .btnGhost:hover { transform: translateY(-1px); background: rgba(255, 255, 255, 0.07); border-color: rgba(255, 255, 255, 0.2); }
      /* FIX 1: sectionTitle — blue, bigger, consistent with eyebrow-inj */
      .sectionTitle { font-size: 13px; letter-spacing: 0.22em; color: #38bdf8; font-weight: 600; }

      /* NAV always horizontal */
      .top-nav { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 18px; }
      .top-nav button {
        font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.75);
        white-space: nowrap; background: none; border: none; cursor: pointer;
        padding: 4px 0; transition: color 180ms ease;
      }
      .top-nav button:hover { color: #fff; }
      @media (max-width: 640px) {
        .top-nav { gap: 3px 10px; }
        .top-nav button { font-size: 11px; }
      }

      /* ── Architecture dropdown ── */
      .nav-dropdown { position: relative; }
      .nav-dropdown-btn {
        display: inline-flex; align-items: center; gap: 6px;
        font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.75);
        white-space: nowrap; background: none; border: none; cursor: pointer;
        padding: 4px 0; transition: color 180ms ease;
      }
      .nav-dropdown-btn:hover { color: #fff; }
      .nav-caret { font-size: 9px; transition: transform 200ms ease; display: inline-block; }
      .nav-caret.open { transform: rotate(180deg); }
      .nav-dropdown-menu {
        position: absolute; top: calc(100% + 4px); left: 50%;
        transform: translateX(-50%);
        min-width: 190px;
        background: rgba(6,8,18,0.98);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 14px;
        padding: 8px;
        display: flex; flex-direction: column; gap: 2px;
        box-shadow: 0 16px 48px rgba(0,0,0,0.6);
        backdrop-filter: blur(20px);
        z-index: 300;
        animation: ddFade 180ms ease both;
      }
      @keyframes ddFade {
        from { opacity: 0; transform: translateX(-50%) translateY(-6px); }
        to   { opacity: 1; transform: translateX(-50%) translateY(0); }
      }
      .nav-dropdown-item {
        display: flex; align-items: center; justify-content: space-between;
        width: 100%;
        font-size: 13px; font-weight: 600; letter-spacing: 0.04em;
        color: rgba(255,255,255,0.8);
        background: none; border: none; cursor: pointer;
        padding: 10px 14px; border-radius: 9px; text-align: left;
        transition: background 160ms ease, color 160ms ease;
      }
      .nav-dropdown-item:hover { background: rgba(56,189,248,0.12); color: #fff; }
      .nav-dropdown-tag {
        font-family: "Space Mono", monospace;
        font-size: 8px; letter-spacing: 0.1em; text-transform: uppercase;
        color: #38bdf8; opacity: 0.7;
      }
      @media (max-width: 640px) {
        .nav-dropdown-btn { font-size: 11px; }
        .nav-dropdown-menu { right: 0; left: auto; transform: none; }
        @keyframes ddFade {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      }

      /* ── Injected sections styles ── */
      @keyframes tick {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }

      .injected-section {
        position: relative; z-index: 10;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
        background: transparent;
      }
      .injected-section.alt { background: transparent; }
      .injected-section.dim { background: transparent; }
      .injected-inner { max-width: 1280px; margin: 0 auto; padding: 96px 48px; }

      .eyebrow-inj {
        font-family: "Space Mono", monospace; font-size: 13px;
        letter-spacing: 0.22em; text-transform: uppercase; color: #38bdf8; font-weight: 600; margin-bottom: 14px;
      }
      .h2-inj {
        font-size: clamp(30px, 4vw, 48px); font-weight: 700; line-height: 1.1;
        margin-bottom: 18px;
      }
      .copy-inj { font-size: 15px; line-height: 1.75; color: rgba(255, 255, 255, 0.6); }

      /* runs */
      .metrics-panel-inj { background: rgba(0,0,0,0.76); border: 1px solid rgba(255,255,255,0.08); backdrop-filter: blur(20px); padding: 34px; border-radius: 16px; }
      .metrics-title-inj { margin-bottom: 24px; font-family: "Space Mono", monospace; font-size: 9px; letter-spacing: 0.16em; text-transform: uppercase; color: #1a6fff; }
      .metrics-row-inj { display: grid; grid-template-columns: repeat(5, 1fr); border-top: 1px solid rgba(255,255,255,0.06); margin-bottom: 26px; }
      .metric-inj { padding: 18px 10px; text-align: center; border-right: 1px solid rgba(255,255,255,0.06); }
      .metric-inj:last-child { border-right: none; }
      .metric-v { display: block; font-family: "Space Mono", monospace; font-size: 20px; font-weight: 700; color: white; }
      .metric-v.cyan { color: #00c8ff; }
      .metric-l { margin-top: 4px; font-family: "Space Mono", monospace; font-size: 8px; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.35); }
      .detail-list-inj { display: grid; gap: 0; }
      .detail-row-inj { display: flex; justify-content: space-between; gap: 16px; padding: 9px 0; border-bottom: 1px solid rgba(255,255,255,0.04); }
      .detail-row-inj span:first-child { flex: 0 0 auto; font-family: "Space Mono", monospace; font-size: 10px; color: rgba(255,255,255,0.42); text-transform: uppercase; letter-spacing: 0.06em; }
      .detail-row-inj span:last-child { min-width: 0; text-align: right; font-family: "Space Mono", monospace; font-size: 10px; color: rgba(255,255,255,0.82); font-weight: 700; overflow-wrap: anywhere; }
      .status-pill-inj { margin-top: 18px; padding: 10px 14px; background: rgba(0,168,94,0.08); border: 1px solid rgba(0,168,94,0.25); display: flex; align-items: center; gap: 10px; border-radius: 10px; }
      .status-dot-inj { width: 6px; height: 6px; border-radius: 50%; background: #00a85e; box-shadow: 0 0 6px #00a85e; animation: blink 1.5s infinite; flex-shrink: 0; }
      .status-pill-inj span { font-family: "Space Mono", monospace; font-size: 10px; color: #00a85e; letter-spacing: 0.1em; text-transform: uppercase; }
      .live-panel-inj { overflow: hidden; background: rgba(0,0,0,0.76); border: 1px solid rgba(255,255,255,0.08); backdrop-filter: blur(20px); margin-top: 14px; border-radius: 16px; }
      .live-video-inj { position: relative; background: #000000; overflow: hidden; aspect-ratio: 16/9; border-radius: 16px 16px 0 0; }
      .live-video-inj video { width: 100%; height: 100%; object-fit: cover; display: block; }
      .live-overlay-inj { position: absolute; left: 18px; right: 18px; bottom: 16px; z-index: 3; display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; }
      .live-copy-inj div:first-child { font-family: "Space Mono", monospace; font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase; color: #00c8ff; margin-bottom: 6px; }
      .live-copy-inj div:last-child { font-family: "Space Grotesk", sans-serif; font-size: 17px; font-weight: 700; line-height: 1.15; color: white; }
      .feed-stack-inj { display: grid; gap: 5px; min-width: 166px; }
      .feed-row-inj { display: flex; justify-content: space-between; gap: 14px; padding: 5px 8px; background: rgba(0,0,0,0.72); border: 1px solid rgba(255,255,255,0.08); border-radius: 4px; font-family: "Space Mono", monospace; font-size: 8px; letter-spacing: 0.08em; text-transform: uppercase; }
      .live-caption-inj { padding: 16px 24px 18px; display: flex; justify-content: center; align-items: center; border-top: 1px solid rgba(255,255,255,0.06); text-align: center; }
      .live-caption-inj p { color: rgba(255,255,255,0.5); font-size: 12px; line-height: 1.5; font-family: "Space Mono", monospace; letter-spacing: 0.06em; text-transform: uppercase; margin: 0; }

      /* ecosystem */
      .eco-grid-inj { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
      .qa-list-inj { border-top: 1px solid rgba(255,255,255,0.06); margin-top: 36px; }
      .qa-row-inj { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; padding: 16px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
      .qa-row-inj div:first-child { font-size: 13px; font-weight: 600; color: white; }
      .qa-row-inj div:last-child { font-size: 13px; color: rgba(255,255,255,0.55); line-height: 1.55; }
      /* ── WHAT IS CNS (consolidated) ── */
      .whatis-head { max-width: 820px; margin: 0 auto 48px; text-align: center; }
      .whatis-head .eyebrow-inj, .whatis-head .h2-inj { text-align: center; }
      .whatis-lead { font-size: 16px !important; line-height: 1.75 !important; color: rgba(255,255,255,0.72) !important; }
      .whatis-label {
        font-family: "Space Mono", monospace;
        font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
        color: #38bdf8; margin-bottom: 18px;
      }
      .whatis-block { margin-bottom: 48px; }
      .whatis-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
      .whatis-card {
        background: rgba(0,0,0,0.78); border: 1px solid rgba(255,255,255,0.08);
        border-radius: 16px; padding: 24px 22px; backdrop-filter: blur(10px);
        transition: border-color 220ms ease, transform 220ms ease;
      }
      .whatis-card:hover { border-color: rgba(56,189,248,0.35); transform: translateY(-3px); }
      .whatis-card-t { font-size: 15px; font-weight: 700; color: white; line-height: 1.3; margin-bottom: 10px; }
      .whatis-card-d { font-size: 13px; line-height: 1.65; color: rgba(255,255,255,0.6); }
      .whatis-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
      .whatis-sub { font-size: 14px; line-height: 1.7; color: rgba(255,255,255,0.62); margin-bottom: 20px; }
      .whatis-pills { display: flex; flex-wrap: wrap; gap: 7px; }
      .whatis-pill {
        font-family: "Space Mono", monospace;
        font-size: 10px; letter-spacing: 0.04em; text-transform: uppercase;
        color: rgba(255,255,255,0.72);
        background: rgba(56,189,248,0.07); border: 1px solid rgba(56,189,248,0.28);
        padding: 6px 11px; border-radius: 6px;
      }
      .whatis-prop { padding: 16px 0; border-bottom: 1px solid rgba(255,255,255,0.07); }
      .whatis-prop:last-child { border-bottom: none; }
      .whatis-prop-t { font-size: 14px; font-weight: 700; color: #38bdf8; margin-bottom: 5px; }
      .whatis-prop-d { font-size: 13px; line-height: 1.6; color: rgba(255,255,255,0.6); }
      @media (max-width: 900px) {
        .whatis-cards { grid-template-columns: 1fr; }
        .whatis-grid2 { grid-template-columns: 1fr; gap: 32px; }
      }

      .principles-grid-inj { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
      .principle-inj { background: rgba(0,0,0,0.78); border: 1px solid rgba(255,255,255,0.08); padding: 22px; border-radius: 16px; }
      .principle-inj div:first-child { font-family: "Space Mono", monospace; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: #1a6fff; margin-bottom: 8px; }
      .principle-inj div:last-child { font-size: 13px; color: rgba(255,255,255,0.55); line-height: 1.5; }

      /* cnl */
      .cnl-grid-inj { display: grid; grid-template-columns: 0.78fr 1.22fr; gap: 74px; align-items: start; }
      .cnl-image-inj { border: 1px solid rgba(255,255,255,0.08); overflow: hidden; background: rgba(0,0,0,0.8); border-radius: 16px; }
      .cnl-image-inj img { width: 100%; display: block; object-fit: cover; filter: brightness(0.94); }
      .cnl-status-inj { display: inline-flex; align-items: center; gap: 8px; background: rgba(0,168,94,0.08); border: 1px solid rgba(0,168,94,0.25); padding: 6px 14px; margin-bottom: 22px; font-family: "Space Mono", monospace; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: #00a85e; border-radius: 8px; }
      .cnl-status-inj::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #00a85e; animation: blink 1.5s infinite; }
      .cnl-metrics-inj { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 28px 0 10px; }
      .cnl-metric-inj { background: rgba(0,0,0,0.8); border: 1px solid rgba(255,255,255,0.06); padding: 16px 10px; text-align: center; border-radius: 12px; }
      .cnl-metric-inj div:first-child { font-family: "Space Mono", monospace; font-size: 18px; font-weight: 700; color: #00a85e; margin-bottom: 3px; }
      .cnl-metric-inj div:last-child { font-family: "Space Mono", monospace; font-size: 8px; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(255,255,255,0.35); }
      .cnl-feature-inj { margin-top: 10px; padding: 14px 16px; background: rgba(0,0,0,0.62); border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; }
      .cnl-feature-inj div:first-child { font-size: 13px; font-weight: 700; color: white; margin-bottom: 3px; }
      .cnl-feature-inj div:last-child { font-size: 12px; line-height: 1.5; color: rgba(255,255,255,0.52); }

      /* ces */
      .ces-grid-inj { display: grid; grid-template-columns: 1.22fr 0.78fr; gap: 74px; align-items: start; }
      .ces-image-inj { border: 1px solid rgba(200,168,75,0.25); overflow: hidden; background: rgba(0,0,0,0.8); border-radius: 16px; }
      .ces-image-inj img { width: 100%; display: block; object-fit: cover; }
      .ces-badge-inj { display: inline-flex; align-items: center; gap: 8px; background: rgba(200,168,75,0.08); border: 1px solid rgba(200,168,75,0.3); padding: 6px 14px; margin-bottom: 18px; font-family: "Space Mono", monospace; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: #c8a84b; border-radius: 8px; }
      .ces-badge-inj::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #c8a84b; box-shadow: 0 0 6px #c8a84b; animation: blink 2s infinite; }
      .ces-body-inj p { font-size: 14px; line-height: 1.75; color: rgba(255,255,255,0.68); margin-bottom: 14px; }
      .ces-body-inj p strong { color: #c8a84b; font-weight: 600; }
      .ces-pills-inj { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
      .ces-pill-inj { font-family: "Space Mono", monospace; font-size: 9px; letter-spacing: 0.08em; text-transform: uppercase; padding: 5px 12px; border: 1px solid rgba(200,168,75,0.35); color: #c8a84b; background: rgba(200,168,75,0.06); border-radius: 8px; }
      .ces-rule-inj { margin-top: 22px; padding: 16px 18px; background: rgba(200,168,75,0.05); border: 1px solid rgba(200,168,75,0.2); border-left: 3px solid #c8a84b; border-radius: 0 12px 12px 0; font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.9); font-style: italic; line-height: 1.5; }

      @media (max-width: 900px) {
        .eco-grid-inj, .cnl-grid-inj, .ces-grid-inj { grid-template-columns: 1fr; gap: 32px; }
        .principles-grid-inj, .qa-row-inj, .cnl-metrics-inj { grid-template-columns: 1fr 1fr; }
        .metrics-row-inj { grid-template-columns: repeat(2, 1fr); }
        .live-overlay-inj { flex-direction: column; align-items: flex-start; }
        .injected-inner { padding: 60px 20px; }
      }
      @media (max-width: 560px) {
        .principles-grid-inj, .qa-row-inj, .cnl-metrics-inj { grid-template-columns: 1fr; }
        /* Mobile: center titles */
        .eyebrow-inj, .h2-inj { text-align: center; }
        .copy-inj { text-align: center; }
        .ces-pills-inj { justify-content: center; }
      }

      /* ── TICKER SCROLL BAR ── */
      .ticker-wrap { position: relative; z-index: 11; overflow: hidden; border-bottom: 1px solid rgba(200,168,75,0.18); background: rgba(0,0,0,0.25); backdrop-filter: blur(8px); height: 40px; display: flex; align-items: center; }
      .ticker-track { display: flex; align-items: center; white-space: nowrap; animation: tickerScroll 28s linear infinite; }
      .ticker-track:hover { animation-play-state: paused; }
      @keyframes tickerScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      .ticker-item { display: inline-flex; align-items: center; gap: 10px; padding: 0 36px; font-family: "Space Mono", monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #c8a84b; }
      .ticker-dot { width: 4px; height: 4px; border-radius: 50%; background: #c8a84b; opacity: 0.6; flex-shrink: 0; }

      /* ── LICENSING SECTION ── */
      .lic-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; }
      .lic-card { background: rgba(0,0,0,0.55); border: 1px solid rgba(255,255,255,0.08); padding: 34px 26px; position: relative; backdrop-filter: blur(10px); border-radius: 16px; transition: border-color 220ms ease, background 220ms ease; }
      .lic-card:hover { background: rgba(0,0,0,0.7); border-color: rgba(255,255,255,0.16); }
      .lic-card.featured { background: rgba(26,111,255,0.06); border-color: rgba(26,111,255,0.45); }
      .lic-card.featured:hover { background: rgba(26,111,255,0.10); border-color: rgba(26,111,255,0.65); }
      .lic-flag { position: absolute; top: -1px; right: 18px; background: #1a6fff; color: #fff; font-family: "Space Mono", monospace; font-size: 9px; font-weight: 700; letter-spacing: 0.1em; padding: 4px 10px; border-radius: 0 0 8px 8px; }
      .lic-eye { font-family: "Space Mono", monospace; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: #38bdf8; margin-bottom: 10px; font-weight: 600; }
      .lic-title { font-size: 22px; font-weight: 700; line-height: 1.2; margin-bottom: 12px; white-space: pre-line; }
      .lic-desc { font-size: 13px; color: rgba(255,255,255,0.55); line-height: 1.65; margin-bottom: 20px; }
      .lic-list { list-style: none; display: flex; flex-direction: column; gap: 9px; }
      .lic-list li { font-size: 13px; color: rgba(237,241,255,0.68); display: flex; align-items: flex-start; gap: 9px; }
      .lic-list li span { color: #38bdf8; flex-shrink: 0; font-family: "Space Mono", monospace; font-size: 11px; }
      .lic-nda { margin-top: 16px; padding: 20px 26px; background: rgba(0,0,0,0.55); border: 1px solid rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; backdrop-filter: blur(10px); border-radius: 16px; }
      .lic-nda strong { display: block; font-size: 15px; font-weight: 700; margin-bottom: 4px; }
      .lic-nda p { font-size: 12px; color: rgba(255,255,255,0.5); }
      @media (max-width: 900px) { .lic-grid { grid-template-columns: 1fr; gap: 12px; } }

      /* ── MOBILE GLOBAL FIXES ── */
      @media (max-width: 768px) {
        /* Header — reduce height, allow nav to wrap */
        header { height: auto !important; padding: 8px 12px !important; }
        .top-nav { gap: 2px 8px; }
        .top-nav button { font-size: 10px; }
        /* Ticker flush under header */
        .ticker-wrap { margin-top: 0 !important; }
        /* injected padding */
        .injected-inner { padding: 48px 16px !important; }
        /* all 2-col injected grids → 1 col */
        .eco-grid-inj, .cnl-grid-inj, .ces-grid-inj { grid-template-columns: 1fr !important; gap: 24px !important; }
        /* licensing 1 col */
        .lic-grid { grid-template-columns: 1fr !important; }
        /* contact entity 2 col on mobile */
        .contact-entity-row { grid-template-columns: 1fr 1fr !important; gap: 20px !important; }
      }
      @media (max-width: 480px) {
        .top-nav button { font-size: 9px; }
        .metrics-row-inj { grid-template-columns: repeat(2,1fr) !important; }
      }

      /* ── NEW CONTACT SECTION ── */
      .contact-new { position: relative; z-index: 10; border-top: 1px solid rgba(255,255,255,0.06); }
      .contact-new-inner { max-width: 860px; margin: 0 auto; padding: 100px 48px 80px; text-align: center; }
      .contact-eyebrow { font-family: "Space Mono", monospace; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: #38bdf8; font-weight: 600; margin-bottom: 28px; }
      .contact-desc { font-size: 16px; color: rgba(255,255,255,0.62); line-height: 1.75; max-width: 680px; margin: 0 auto 36px; }
      .contact-warning { display: inline-flex; align-items: center; justify-content: center; gap: 10px; background: rgba(200,168,75,0.07); border: 1px solid rgba(200,168,75,0.35); padding: 12px 24px; margin-bottom: 36px; font-family: "Space Mono", monospace; font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #c8a84b; font-weight: 700; flex-wrap: wrap; text-align: center; }
      .contact-email-link { display: block; font-size: clamp(16px,3vw,22px); font-weight: 700; color: white; text-decoration: none; margin-bottom: 28px; letter-spacing: 0.02em; transition: color 180ms ease; }
      .contact-email-link:hover { color: #38bdf8; }
      .contact-cta { display: inline-flex; align-items: center; justify-content: center; padding: 14px 44px; background: #1a6fff; color: white; font-family: "Space Mono", monospace; font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; cursor: pointer; border: none; transition: background 180ms ease, transform 180ms ease; }
      .contact-cta:hover { background: #4d94ff; transform: translateY(-1px); }
      .contact-entity-row { display: grid; grid-template-columns: repeat(4,1fr); gap: 32px; margin-top: 64px; padding-top: 48px; border-top: 1px solid rgba(255,255,255,0.07); }
      .contact-entity-label { font-family: "Space Mono", monospace; font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.35); margin-bottom: 7px; }
      .contact-entity-value { font-size: 14px; font-weight: 600; color: white; line-height: 1.4; }
      /* ══════════════════════════════════════════════
         ADVANCED MICRO-INTERACTIONS
      ══════════════════════════════════════════════ */

      /* Staggered reveal for grid children */
      .arch-grid .arch-card:nth-child(1) { transition-delay: 0ms; }
      .arch-grid .arch-card:nth-child(2) { transition-delay: 60ms; }
      .arch-grid .arch-card:nth-child(3) { transition-delay: 120ms; }
      .arch-grid .arch-card:nth-child(4) { transition-delay: 180ms; }
      .arch-grid .arch-card:nth-child(5) { transition-delay: 240ms; }
      .arch-grid .arch-card:nth-child(6) { transition-delay: 300ms; }
      .arch-grid .arch-card:nth-child(7) { transition-delay: 360ms; }
      .arch-grid .arch-card:nth-child(8) { transition-delay: 420ms; }

      /* Glass cards in injected sections — darker + hover lift */
      .principle-inj {
        transition: transform 220ms ease, background 220ms ease, border-color 220ms ease;
      }
      .principle-inj:hover {
        transform: translateY(-3px);
        background: rgba(0,0,0,0.88);
        border-color: rgba(56,189,248,0.25);
      }

      /* CNL feature rows — hover highlight */
      .cnl-feature-inj {
        transition: background 200ms ease, border-color 200ms ease, transform 200ms ease;
      }
      .cnl-feature-inj:hover {
        background: rgba(0,0,0,0.85);
        border-color: rgba(0,168,94,0.3);
        transform: translateX(4px);
      }

      /* CES pills — hover bounce */
      .ces-pill-inj {
        transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
      }
      .ces-pill-inj:hover {
        transform: translateY(-2px);
        background: rgba(200,168,75,0.14);
        border-color: rgba(200,168,75,0.6);
      }

      /* Licensing cards — scale + glow on hover */
      .lic-card {
        transition: transform 240ms cubic-bezier(.22,.7,.25,1),
                    background 240ms ease, border-color 240ms ease,
                    box-shadow 240ms ease;
      }
      .lic-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 40px rgba(0,0,0,0.35);
      }
      .lic-card.featured:hover {
        box-shadow: 0 12px 40px rgba(26,111,255,0.2);
      }

      /* Injected sections keep original transparency */

      /* Scroll indicator animation */
      @keyframes scrollBounce {
        0%,100% { transform: translateY(0); opacity: 0.5; }
        50% { transform: translateY(6px); opacity: 1; }
      }

      /* ══════════════════════════════════════════════
         FOOTER — full nav + info upgrade
      ══════════════════════════════════════════════ */
      .footer-full {
        position: relative; z-index: 10;
        background: rgba(0,0,0,0.96);
        border-top: 1px solid rgba(255,255,255,0.07);
        backdrop-filter: blur(20px);
      }
      .footer-nav-row {
        max-width: 1280px; margin: 0 auto;
        padding: 48px 48px 32px;
        display: grid;
        grid-template-columns: 1.4fr repeat(3, 1fr);
        gap: 40px;
      }
      .footer-brand-name {
        font-size: 16px; font-weight: 700; color: white;
        letter-spacing: 0.03em; margin-bottom: 8px;
      }
      .footer-brand-sub {
        font-family: "Space Mono", monospace;
        font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase;
        color: rgba(255,255,255,0.35); line-height: 1.7;
      }
      .footer-brand-badge {
        display: inline-flex; margin-top: 14px;
        font-family: "Space Mono", monospace;
        font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase;
        padding: 5px 12px; border-radius: 6px;
        border: 1px solid rgba(56,189,248,0.3);
        color: #38bdf8; background: rgba(56,189,248,0.06);
      }
      .footer-col-title {
        font-family: "Space Mono", monospace;
        font-size: 9px; font-weight: 700; letter-spacing: 0.16em;
        text-transform: uppercase; color: rgba(255,255,255,0.4);
        margin-bottom: 16px;
      }
      .footer-links { display: flex; flex-direction: column; gap: 10px; }
      .footer-link {
        font-size: 13px; color: rgba(255,255,255,0.55);
        text-decoration: none; background: none; border: none;
        cursor: pointer; text-align: left; padding: 0;
        transition: color 160ms ease;
      }
      .footer-link:hover { color: #38bdf8; }
      .footer-bottom {
        max-width: 1280px; margin: 0 auto;
        padding: 20px 48px;
        border-top: 1px solid rgba(255,255,255,0.05);
        display: flex; align-items: center; justify-content: space-between;
        flex-wrap: wrap; gap: 10px;
        font-family: "Space Mono", monospace;
        font-size: 9px; letter-spacing: 0.07em; text-transform: uppercase;
        color: rgba(255,255,255,0.25);
      }
      @media (max-width: 900px) {
        .footer-nav-row { grid-template-columns: 1fr 1fr; gap: 28px; padding: 36px 20px 24px; }
        .footer-bottom { padding: 16px 20px; flex-direction: column; align-items: flex-start; gap: 6px; }
      }
      @media (max-width: 480px) {
        .footer-nav-row { grid-template-columns: 1fr; }
      }

      /* ══════════════════════════════════════════════
         MODAL — always fixed, always on top, scrollable
      ══════════════════════════════════════════════ */
      /* ── INFO MODAL (CNL / CES) ── */
      .info-modal-outer {
        position: fixed; inset: 0; z-index: 9999;
        display: flex; align-items: flex-start; justify-content: center;
        background: rgba(0,0,0,0.9);
        backdrop-filter: blur(14px);
        padding: 40px 20px;
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
      }
      .info-modal-inner {
        position: relative;
        width: 100%; max-width: 860px;
        margin: auto;
        background: rgba(6,8,18,0.98);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 20px;
        padding: 44px 40px;
        box-shadow: 0 24px 80px rgba(0,0,0,0.6);
      }
      .info-modal-close {
        position: absolute; top: 18px; right: 20px;
        width: 40px; height: 40px;
        font-size: 24px; line-height: 1;
        color: rgba(255,255,255,0.5);
        background: rgba(255,255,255,0.05);
        border: 1px solid rgba(255,255,255,0.15);
        border-radius: 10px; cursor: pointer;
        transition: color 160ms ease, background 160ms ease;
      }
      .info-modal-close:hover { color: #fff; background: rgba(255,255,255,0.1); }
      .info-modal-body .cnl-image-inj img,
      .info-modal-body .ces-image-inj img { width: 100%; display: block; }
      @media (max-width: 640px) {
        .info-modal-outer { padding: 20px 12px; }
        .info-modal-inner { padding: 36px 20px 28px; }
      }

      .modal-outer {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0,0,0,0.88);
        backdrop-filter: blur(12px);
        padding: 20px;
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
      }
      .modal-inner {
        position: relative;
        background: rgba(0,0,0,0.98);
        border: 1px solid rgba(255,255,255,0.14);
        border-radius: 20px;
        overflow: hidden;
        width: 100%;
        max-width: 920px;
        display: grid;
        grid-template-columns: 1fr 1.4fr;
        max-height: calc(100vh - 40px);
        margin: auto;
      }
      .modal-img-col {
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 28px;
      }
      .modal-img-col img {
        width: 100%;
        max-height: 460px;
        object-fit: contain;
        display: block;
      }
      .modal-text-col {
        padding: 32px 28px;
        overflow-y: auto;
        max-height: calc(100vh - 40px);
        -webkit-overflow-scrolling: touch;
      }
      /* Mobile: bottom sheet */
      @media (max-width: 700px) {
        .modal-outer {
          padding: 0;
          align-items: flex-end;
          justify-content: stretch;
        }
        .modal-inner {
          grid-template-columns: 1fr;
          border-radius: 20px 20px 0 0;
          max-height: 93vh;
          max-width: 100%;
          border-left: none;
          border-right: none;
          border-bottom: none;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }
        .modal-img-col {
          padding: 16px 20px 0;
          min-height: 0;
        }
        .modal-img-col img {
          max-height: 200px;
          width: auto;
          max-width: 100%;
          margin: 0 auto;
          display: block;
        }
        .modal-text-col {
          padding: 16px 16px 40px;
          overflow-y: visible;
          max-height: none;
        }
      }

      /* ══════════════════════════════════════════════
         MODULE CARDS — square on mobile
      ══════════════════════════════════════════════ */
      @media (max-width: 640px) {
        /* Force 1-column and square cards */
        .modules-grid { grid-template-columns: 1fr !important; }
        .module-card-sq {
          display: grid !important;
          grid-template-columns: auto 1fr !important;
          align-items: center !important;
          gap: 12px !important;
          padding: 14px !important;
        }
        .module-card-sq .mod-thumb {
          width: 64px !important;
          height: 64px !important;
          flex-shrink: 0;
        }
        .module-card-sq .mod-desc { display: none !important; }
        .module-card-sq .mod-cta { display: none !important; }
      }

      /* ══════════════════════════════════════════════
         HERO MOBILE — enough padding for dynamic header
      ══════════════════════════════════════════════ */
      @media (max-width: 768px) {
        .hero-pt-mobile { padding-top: 12px !important; }
        .hero-new { padding: 24px 16px 28px !important; }
        .hero-title-new { font-size: clamp(22px, 6vw, 32px) !important; line-height: 1.25 !important; margin-bottom: 16px !important; }
        .hero-subtitle-new { font-size: 14px !important; margin-bottom: 24px !important; }
        .hero-actions-new { gap: 10px; margin-bottom: 28px !important; }
        .hero-actions-new button { width: 100%; }
        .mods-grid-resp { grid-template-columns: 1fr !important; }
        .injected-inner .eyebrow-inj,
        .injected-inner .h2-inj,
        .injected-inner .copy-inj { text-align: center; }
        .ces-body-inj p,
        .detail-row-inj,
        .qa-row-inj div { text-align: left !important; }
        .ces-pills-inj { justify-content: center; }
        /* Header slimmer on mobile */
        header { padding: 6px 14px !important; }
        header div:first-child > div:first-child { font-size: 13px !important; }
        /* Eyebrow/sectionTitle visible and readable */
        .sectionTitle { font-size: 11px !important; letter-spacing: 0.16em !important; }
      }

      /* ══════════════════════════════════════════════
         CREDIBILITY STRIP
      ══════════════════════════════════════════════ */
      .cred-strip {
        position: relative; z-index: 10;
        border-top: 1px solid rgba(255,255,255,0.06);
        border-bottom: 1px solid rgba(255,255,255,0.06);
        background: rgba(255,255,255,0.025);
        backdrop-filter: blur(8px);
        padding: 13px 24px;
      }
      .cred-inner {
        max-width: 1280px; margin: 0 auto;
        display: flex; align-items: center; justify-content: center;
        flex-wrap: wrap; gap: 0;
      }
      .cred-item {
        display: inline-flex; align-items: center; gap: 7px;
        padding: 4px 18px;
        font-family: "Space Mono", monospace;
        font-size: 10px; font-weight: 600;
        letter-spacing: 0.1em; text-transform: uppercase;
        color: rgba(255,255,255,0.6);
        white-space: nowrap;
      }
      .cred-item.hi { color: #38bdf8; }
      .cred-item.gold { color: #c8a84b; }
      .cred-dot { width: 4px; height: 4px; border-radius: 50%; background: currentColor; opacity: 0.5; }
      .cred-sep { width: 1px; height: 16px; background: rgba(255,255,255,0.12); flex-shrink: 0; }
      @media (max-width: 700px) {
        .cred-item { font-size: 9px; padding: 3px 10px; }
        .cred-hide { display: none; }
      }

      /* ══════════════════════════════════════════════
         ARCHITECTURE — 4×2 grid
      ══════════════════════════════════════════════ */
      .arch-section {
        position: relative; z-index: 10;
        border-top: 1px solid rgba(255,255,255,0.06);
      }
      .arch-inner {
        max-width: 1280px; margin: 0 auto; padding: 80px 48px;
      }
      .arch-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 16px;
        margin-top: 44px;
      }
      .arch-card {
        --mod-color: #38bdf8;
        position: relative;
        background: rgba(0,0,0,0.92);
        border: 1px solid rgba(255,255,255,0.10);
        border-radius: 18px;
        padding: 26px 20px 20px;
        cursor: pointer;
        text-align: left;
        transition: transform 240ms cubic-bezier(.22,.7,.25,1),
                    background 240ms ease,
                    border-color 240ms ease,
                    box-shadow 240ms ease;
        overflow: hidden;
        display: flex; flex-direction: column;
        backdrop-filter: blur(14px);
        min-height: 180px;
      }
      .arch-card:hover {
        transform: translateY(-5px) scale(1.01);
        background: rgba(0,0,0,0.96);
        border-color: var(--mod-color);
        box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px var(--mod-color), inset 0 0 40px rgba(0,0,0,0.3);
      }
      /* inner glow on hover */
      .arch-card::after {
        content: "";
        position: absolute; inset: 0;
        border-radius: 18px;
        background: radial-gradient(circle at 30% 30%, var(--mod-color), transparent 65%);
        opacity: 0;
        transition: opacity 300ms ease;
        pointer-events: none;
      }
      .arch-card:hover::after { opacity: 0.06; }
      .arch-top-bar {
        position: absolute; top: 0; left: 0; right: 0; height: 3px;
        border-radius: 18px 18px 0 0;
        background: var(--mod-color);
        opacity: 0.9;
      }
      .arch-num {
        font-family: "Space Mono", monospace;
        font-size: 9px; font-weight: 700; letter-spacing: 0.14em;
        color: var(--mod-color); opacity: 0.6;
        margin-bottom: 12px;
      }
      .arch-name {
        font-size: 16px; font-weight: 700; line-height: 1.2;
        color: var(--mod-color); margin-bottom: 4px;
      }
      .arch-full {
        font-size: 11px; color: rgba(255,255,255,0.48);
        line-height: 1.5; margin-bottom: 14px; flex: 1;
      }
      .arch-badge {
        display: inline-flex; align-self: flex-start;
        font-family: "Space Mono", monospace;
        font-size: 8px; font-weight: 700;
        letter-spacing: 0.1em; text-transform: uppercase;
        padding: 4px 10px; border-radius: 5px;
        border: 1px solid var(--mod-color);
        color: var(--mod-color); opacity: 0.75;
        margin-bottom: 12px;
        transition: opacity 200ms ease, background 200ms ease;
      }
      .arch-card:hover .arch-badge { opacity: 1; background: rgba(255,255,255,0.06); }
      .arch-cta {
        font-family: "Space Mono", monospace;
        font-size: 9px; letter-spacing: 0.08em; text-transform: uppercase;
        color: rgba(255,255,255,0.3);
        transition: color 180ms ease; margin-top: auto;
      }
      .arch-card:hover .arch-cta { color: var(--mod-color); }
      @media (max-width: 900px) {
        .arch-grid { grid-template-columns: repeat(2, 1fr); }
        .arch-inner { padding: 60px 20px; }
      }
      @media (max-width: 480px) {
        .arch-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .arch-card { padding: 18px 14px 14px; min-height: 150px; }
        .arch-full { display: none; }
      }

      /* ══════════════════════════════════════════════
         ARCHITECTURE BANNER
      ══════════════════════════════════════════════ */
      .arch-banner {
        position: relative; z-index: 10;
        text-align: center;
        padding: 40px 24px 8px;
        max-width: 1280px;
        margin: 0 auto;
      }
      .arch-banner-eyebrow {
        font-family: "Space Mono", monospace;
        font-size: 12px; font-weight: 600;
        letter-spacing: 0.28em; text-transform: uppercase;
        color: #38bdf8;
        margin-bottom: 10px;
      }
      .arch-banner-title {
        font-size: clamp(24px, 3.4vw, 40px);
        font-weight: 700;
        letter-spacing: -0.01em;
        color: white;
        line-height: 1.2;
      }
      @media (max-width: 640px) {
        .arch-banner { padding: 28px 16px 4px; }
      }

      /* ══════════════════════════════════════════════
         OMEGA — video box + description
      ══════════════════════════════════════════════ */
      .omega-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;   /* balanced 50/50 */
        gap: 56px;
        align-items: center;   /* box centered vertically against text */
      }
      .omega-box-wrap { display: flex; flex-direction: column; align-items: center; }
      .omega-box {
        position: relative;
        width: 100%;
        max-width: 480px;      /* image no longer oversized */
        aspect-ratio: 1 / 1;
        border-radius: 20px;
        overflow: hidden;
        border: 1px solid rgba(255,255,255,0.12);
        box-shadow: 0 12px 48px rgba(0,0,0,0.5);
      }
      .omega-box-video {
        position: absolute; inset: 0;
        width: 100%; height: 100%;
        object-fit: cover;
        display: block;
      }
      .omega-tagline {
        margin-top: 24px;
        text-align: center;
        font-size: 15px; font-weight: 600;
        color: rgba(255,255,255,0.85);
        line-height: 1.6;
        max-width: 560px;
      }
      .omega-tagline span {
        color: #38bdf8;
        font-weight: 500;
        font-size: 14px;
      }

      /* description right */
      .omega-lead {
        font-size: 16px; font-weight: 600;
        color: #38bdf8;
        margin-bottom: 28px;
        line-height: 1.5;
      }
      .omega-desc { max-width: 560px; }
      .omega-block { margin-bottom: 18px; }
      .omega-block h3 {
        font-family: "Space Mono", monospace;
        font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase;
        color: rgba(255,255,255,0.9);
        margin-bottom: 7px;
      }
      .omega-block p {
        font-size: 14px; line-height: 1.65;
        color: rgba(255,255,255,0.62);
      }
      .omega-triad-list {
        list-style: none;
        display: flex; flex-direction: column; gap: 8px;
        margin: 0; padding: 0;
      }
      .omega-triad-list li {
        font-size: 14px; line-height: 1.5;
        color: rgba(255,255,255,0.62);
        padding-left: 14px;
        position: relative;
      }
      .omega-triad-list li::before {
        content: "—";
        position: absolute; left: 0;
        color: #38bdf8;
      }
      .omega-triad-list strong { color: rgba(255,255,255,0.92); font-weight: 600; }

      /* Public Proof-of-Containment card */
      .omega-proof {
        display: block;
        margin-top: 24px;
        padding: 18px 20px;
        border-radius: 14px;
        background: rgba(56,189,248,0.06);
        border: 1px solid rgba(56,189,248,0.3);
        text-decoration: none;
        transition: background 200ms ease, border-color 200ms ease, transform 200ms ease;
      }
      .omega-proof:hover {
        background: rgba(56,189,248,0.1);
        border-color: rgba(56,189,248,0.6);
        transform: translateY(-2px);
      }
      .omega-proof-head {
        display: flex; align-items: center; gap: 9px;
        color: #38bdf8;
        font-family: "Space Mono", monospace;
        font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
        margin-bottom: 10px;
      }
      .omega-proof p {
        font-size: 13px; line-height: 1.6;
        color: rgba(255,255,255,0.68);
        margin-bottom: 10px;
      }
      .omega-proof-link {
        display: inline-block;
        font-size: 12px; font-weight: 600;
        color: #38bdf8;
      }

      .omega-triad-grid {
        grid-template-columns: repeat(3, 1fr) !important;
        max-width: 960px;
        margin-left: auto; margin-right: auto;
      }

      @media (max-width: 1000px) {
        .omega-grid { grid-template-columns: 1fr; gap: 40px; justify-items: center; }
        .omega-box { max-width: 440px; }
        .omega-desc { max-width: 620px; }
      }
      @media (max-width: 760px) {
        .omega-triad-grid { grid-template-columns: 1fr !important; }
      }

      /* ══════════════════════════════════════════════
         AXIOM — text left, image right (cyan accent)
      ══════════════════════════════════════════════ */
      .axiom-section {
        position: relative; z-index: 10;
        border-top: 1px solid rgba(255,255,255,0.06);
      }
      .axiom-inner {
        max-width: 1280px; margin: 0 auto; padding: 80px 48px;
      }
      .axiom-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;   /* balanced 50/50 */
        gap: 56px;
        align-items: center;              /* image centered vertically vs text */
      }
      .axiom-desc { max-width: 580px; }
      .axiom-eyebrow {
        font-family: "Space Mono", monospace;
        font-size: 12px; font-weight: 700;
        letter-spacing: 0.22em; text-transform: uppercase;
        color: #4fd2ff;   /* AXIOM cyan accent (matches the image) */
        margin-bottom: 12px;
      }
      .axiom-title {
        font-size: clamp(40px, 6vw, 72px);
        font-weight: 800;
        letter-spacing: 0.06em;
        color: white;
        line-height: 1;
        margin-bottom: 10px;
      }
      .axiom-lead {
        font-size: clamp(15px, 1.8vw, 19px);
        color: rgba(255,255,255,0.72);
        font-weight: 500;
        margin-bottom: 26px;
      }
      .axiom-block { margin-bottom: 18px; }
      .axiom-block p {
        font-size: 14px; line-height: 1.7;
        color: rgba(255,255,255,0.66);
      }
      .axiom-block strong { color: #4fd2ff; font-weight: 600; }
      .axiom-block h3 {
        font-family: "Space Mono", monospace;
        font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase;
        color: #4fd2ff;
        margin-bottom: 10px;
      }

      /* Result stat band */
      .axiom-stats {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 1px;
        background: rgba(255,255,255,0.08);
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 14px;
        overflow: hidden;
        margin: 22px 0;
      }
      .axiom-stat {
        background: rgba(0,0,0,0.85);
        padding: 18px 8px;
        text-align: center;
      }
      .axiom-stat-num {
        font-family: "Space Mono", monospace;
        font-size: clamp(18px, 2.4vw, 26px);
        font-weight: 700;
        color: white;
        line-height: 1;
        margin-bottom: 6px;
      }
      .axiom-stat.ok .axiom-stat-num { color: #00c87a; }
      .axiom-stat-label {
        font-family: "Space Mono", monospace;
        font-size: 8px; letter-spacing: 0.06em; text-transform: uppercase;
        color: rgba(255,255,255,0.5);
        line-height: 1.3;
      }

      .axiom-fit {
        list-style: none; margin: 0; padding: 0;
        display: flex; flex-wrap: wrap; gap: 6px;
      }
      .axiom-fit li {
        font-family: "Space Mono", monospace;
        font-size: 10px; letter-spacing: 0.04em; text-transform: uppercase;
        color: rgba(255,255,255,0.7);
        background: rgba(79,210,255,0.08);
        border: 1px solid rgba(79,210,255,0.3);
        padding: 5px 10px; border-radius: 6px;
      }
      .axiom-closer {
        margin: 22px 0;
        padding: 16px 18px;
        background: rgba(79,210,255,0.06);
        border: 1px solid rgba(79,210,255,0.25);
        border-left: 3px solid #4fd2ff;
        border-radius: 0 12px 12px 0;
        font-size: 14px; font-weight: 600; font-style: italic;
        color: rgba(255,255,255,0.88);
        line-height: 1.55;
      }

      /* Repo card — cyan variant */
      .axiom-proof {
        display: block;
        padding: 18px 20px;
        border-radius: 14px;
        background: rgba(79,210,255,0.06);
        border: 1px solid rgba(79,210,255,0.3);
        text-decoration: none;
        transition: background 200ms ease, border-color 200ms ease, transform 200ms ease;
      }
      .axiom-proof:hover {
        background: rgba(79,210,255,0.1);
        border-color: rgba(79,210,255,0.6);
        transform: translateY(-2px);
      }
      .axiom-proof-head {
        display: flex; align-items: center; gap: 9px;
        color: #4fd2ff;
        font-family: "Space Mono", monospace;
        font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
        margin-bottom: 10px;
      }
      .axiom-proof p {
        font-size: 13px; line-height: 1.6;
        color: rgba(255,255,255,0.68);
        margin-bottom: 10px;
      }
      .axiom-proof-link {
        font-size: 12px; font-weight: 600; color: #4fd2ff;
      }

      /* Image right — slightly larger than OMEGA box */
      .axiom-img-wrap { display: flex; justify-content: center; align-items: center; }
      .axiom-img {
        width: 100%;
        max-width: 540px;
        aspect-ratio: 1 / 1;
        border-radius: 20px;
        overflow: hidden;
        border: 1px solid rgba(79,210,255,0.25);
        box-shadow: 0 12px 48px rgba(0,0,0,0.5), 0 0 60px rgba(79,210,255,0.08);
      }
      .axiom-img video { width: 100%; height: 100%; object-fit: cover; display: block; }

      @media (max-width: 1000px) {
        .axiom-inner { padding: 60px 20px; }
        .axiom-grid { grid-template-columns: 1fr; gap: 40px; justify-items: center; }
        .axiom-desc { max-width: 620px; order: 2; }
        .axiom-img-wrap { order: 1; }
        .axiom-img { max-width: 460px; }
      }
      @media (max-width: 560px) {
        .axiom-stats { grid-template-columns: repeat(5, 1fr); }
        .axiom-stat { padding: 12px 4px; }
      }

      /* ══════════════════════════════════════════════
         CRATOS — image left, text right (crimson accent)
      ══════════════════════════════════════════════ */
      .cratos-section {
        position: relative; z-index: 10;
        border-top: 1px solid rgba(255,255,255,0.06);
      }
      .cratos-inner { max-width: 1280px; margin: 0 auto; padding: 80px 48px; }
      .cratos-grid {
        display: grid; grid-template-columns: 1fr 1fr;
        gap: 56px; align-items: center;
      }
      .cratos-img-wrap { display: flex; justify-content: center; align-items: center; }
      .cratos-img {
        width: 100%; max-width: 540px; aspect-ratio: 1 / 1;
        border-radius: 20px; overflow: hidden;
        border: 1px solid rgba(0,200,122,0.3);
        box-shadow: 0 12px 48px rgba(0,0,0,0.5), 0 0 60px rgba(0,200,122,0.08);
      }
      .cratos-img video { width: 100%; height: 100%; object-fit: cover; display: block; }
      .cratos-desc { max-width: 580px; }
      .cratos-eyebrow {
        font-family: "Space Mono", monospace;
        font-size: 12px; font-weight: 700;
        letter-spacing: 0.22em; text-transform: uppercase;
        color: #00c87a; margin-bottom: 12px;
      }
      .cratos-title {
        font-size: clamp(40px, 6vw, 72px); font-weight: 800;
        letter-spacing: 0.06em; color: white; line-height: 1; margin-bottom: 10px;
      }
      .cratos-lead {
        font-size: clamp(15px, 1.8vw, 19px);
        color: rgba(255,255,255,0.72); font-weight: 500; margin-bottom: 26px;
      }
      .cratos-block { margin-bottom: 18px; }
      .cratos-block p { font-size: 14px; line-height: 1.7; color: rgba(255,255,255,0.66); }
      .cratos-block strong { color: #00c87a; font-weight: 600; }
      .cratos-block h3 {
        font-family: "Space Mono", monospace;
        font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase;
        color: #00c87a; margin-bottom: 10px;
      }
      .cratos-pills { display: flex; flex-wrap: wrap; gap: 6px; }
      .cratos-pill {
        font-family: "Space Mono", monospace;
        font-size: 10px; letter-spacing: 0.04em; text-transform: uppercase;
        color: rgba(255,255,255,0.7);
        background: rgba(0,200,122,0.08); border: 1px solid rgba(0,200,122,0.3);
        padding: 5px 10px; border-radius: 6px;
      }
      .cratos-closer {
        margin: 22px 0;
        padding: 16px 18px;
        background: rgba(0,200,122,0.06);
        border: 1px solid rgba(0,200,122,0.25);
        border-left: 3px solid #00c87a;
        border-radius: 0 12px 12px 0;
        font-size: 14px; font-weight: 600; font-style: italic;
        color: rgba(255,255,255,0.88); line-height: 1.55;
      }
      .cratos-proof {
        display: block; padding: 18px 20px; border-radius: 14px;
        background: rgba(0,200,122,0.06); border: 1px solid rgba(0,200,122,0.3);
        text-decoration: none;
        transition: background 200ms ease, border-color 200ms ease, transform 200ms ease;
      }
      .cratos-proof:hover {
        background: rgba(0,200,122,0.1); border-color: rgba(0,200,122,0.6);
        transform: translateY(-2px);
      }
      .cratos-proof-head {
        display: flex; align-items: center; gap: 9px; color: #00c87a;
        font-family: "Space Mono", monospace;
        font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
        margin-bottom: 8px;
      }
      .cratos-proof-link { font-size: 12px; font-weight: 600; color: #00c87a; }
      @media (max-width: 1000px) {
        .cratos-inner { padding: 60px 20px; }
        .cratos-grid { grid-template-columns: 1fr; gap: 40px; justify-items: center; }
        .cratos-desc { max-width: 620px; }
        .cratos-img { max-width: 460px; }
      }

      /* ══════════════════════════════════════════════
         AETRA — text left, image right (amber accent)
      ══════════════════════════════════════════════ */
      .aetra-section {
        position: relative; z-index: 10;
        border-top: 1px solid rgba(255,255,255,0.06);
      }
      .aetra-inner { max-width: 1280px; margin: 0 auto; padding: 80px 48px; }
      .aetra-grid {
        display: grid; grid-template-columns: 1.1fr 0.9fr;
        gap: 56px; align-items: start;
      }
      .aetra-desc { max-width: 640px; }
      .aetra-eyebrow {
        font-family: "Space Mono", monospace;
        font-size: 12px; font-weight: 700;
        letter-spacing: 0.22em; text-transform: uppercase;
        color: #5a9fe8; margin-bottom: 12px;
      }
      .aetra-title {
        font-size: clamp(40px, 6vw, 72px); font-weight: 800;
        letter-spacing: 0.06em; color: white; line-height: 1; margin-bottom: 10px;
      }
      .aetra-lead {
        font-size: clamp(15px, 1.8vw, 19px);
        color: rgba(255,255,255,0.72); font-weight: 500; margin-bottom: 10px;
      }
      .aetra-motto {
        display: inline-block;
        font-family: "Space Mono", monospace;
        font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase;
        color: #5a9fe8;
        background: rgba(90,159,232,0.08); border: 1px solid rgba(90,159,232,0.3);
        padding: 6px 14px; border-radius: 8px; margin-bottom: 26px;
      }
      .aetra-block { margin-bottom: 22px; }
      .aetra-block h3 {
        font-family: "Space Mono", monospace;
        font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase;
        color: #5a9fe8; margin-bottom: 10px;
      }
      .aetra-block p { font-size: 14px; line-height: 1.7; color: rgba(255,255,255,0.66); }
      .aetra-block strong { color: rgba(255,255,255,0.92); font-weight: 600; }
      .aetra-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
      .aetra-list li {
        font-size: 13.5px; line-height: 1.6; color: rgba(255,255,255,0.62);
        padding-left: 16px; position: relative;
      }
      .aetra-list li::before {
        content: "—"; position: absolute; left: 0; color: #5a9fe8;
      }
      .aetra-list strong { color: #5a9fe8; font-weight: 600; }
      .aetra-demo {
        margin: 24px 0;
        padding: 18px 20px;
        background: rgba(90,159,232,0.06);
        border: 1px solid rgba(90,159,232,0.25);
        border-radius: 12px;
      }
      .aetra-demo-label {
        font-family: "Space Mono", monospace;
        font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase;
        color: #5a9fe8; margin-bottom: 8px;
      }
      .aetra-demo p { font-size: 13px; line-height: 1.6; color: rgba(255,255,255,0.68); }
      .aetra-closer {
        margin: 22px 0;
        padding: 16px 18px;
        background: rgba(90,159,232,0.06);
        border: 1px solid rgba(90,159,232,0.25);
        border-left: 3px solid #5a9fe8;
        border-radius: 0 12px 12px 0;
        font-size: 14px; font-weight: 600; font-style: italic;
        color: rgba(255,255,255,0.88); line-height: 1.55;
      }
      .aetra-patent {
        font-family: "Space Mono", monospace;
        font-size: 10px; letter-spacing: 0.06em;
        color: rgba(255,255,255,0.4); line-height: 1.6;
      }
      /* image right — sticky so it follows the long text */
      .aetra-img-wrap { position: sticky; top: 100px; display: flex; justify-content: center; }
      .aetra-img {
        width: 100%; max-width: 480px; aspect-ratio: 1 / 1;
        border-radius: 20px; overflow: hidden;
        border: 1px solid rgba(90,159,232,0.3);
        box-shadow: 0 12px 48px rgba(0,0,0,0.5), 0 0 60px rgba(90,159,232,0.08);
      }
      .aetra-img video { width: 100%; height: 100%; object-fit: cover; display: block; }
      @media (max-width: 1000px) {
        .aetra-inner { padding: 60px 20px; }
        .aetra-grid { grid-template-columns: 1fr; gap: 40px; }
        .aetra-img-wrap { position: static; order: -1; }
        .aetra-img { max-width: 440px; }
        .aetra-desc { max-width: 100%; }
      }

      /* ══════════════════════════════════════════════
         CUSTOM CURSOR — blue dot with trailing glow
      ══════════════════════════════════════════════ */
      * { cursor: none !important; }
      .cns-cursor {
        position: fixed; z-index: 99999;
        pointer-events: none;
        width: 10px; height: 10px;
        border-radius: 50%;
        background: #38bdf8;
        box-shadow: 0 0 12px rgba(56,189,248,0.8), 0 0 24px rgba(56,189,248,0.4);
        transform: translate(-50%, -50%);
        transition: transform 0.08s ease, width 0.2s ease, height 0.2s ease, opacity 0.2s ease;
        mix-blend-mode: screen;
      }
      .cns-cursor-trail {
        position: fixed; z-index: 99998;
        pointer-events: none;
        width: 28px; height: 28px;
        border-radius: 50%;
        border: 1px solid rgba(56,189,248,0.35);
        transform: translate(-50%, -50%);
        transition: left 0.12s ease, top 0.12s ease, width 0.2s ease, height 0.2s ease, opacity 0.2s ease;
      }
      /* Bigger cursor on interactive elements */
      a:hover ~ .cns-cursor, button:hover ~ .cns-cursor { width: 16px; height: 16px; }
      @media (max-width: 768px) {
        * { cursor: auto !important; }
        .cns-cursor, .cns-cursor-trail { display: none; }
      }

      /* ══════════════════════════════════════════════
         SCROLL-TRIGGERED FADE IN
      ══════════════════════════════════════════════ */
      .reveal {
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 0.65s ease, transform 0.65s ease;
      }
      .reveal.visible {
        opacity: 1;
        transform: translateY(0);
      }
      .reveal-delay-1 { transition-delay: 0.1s; }
      .reveal-delay-2 { transition-delay: 0.2s; }
      .reveal-delay-3 { transition-delay: 0.3s; }
      .reveal-delay-4 { transition-delay: 0.4s; }

      /* ══════════════════════════════════════════════
         SECTION SEPARATORS — animated CNS signal lines
      ══════════════════════════════════════════════ */
      .section-sep {
        position: relative; z-index: 10;
        height: 48px;
        overflow: visible;
        display: flex; align-items: center; justify-content: center;
      }
      .section-sep svg { width: 100%; height: 48px; overflow: visible; }

      /* Line draw animation */
      @keyframes lineDraw {
        0%   { stroke-dashoffset: 800; opacity: 0; }
        15%  { opacity: 0.9; }
        85%  { opacity: 0.9; }
        100% { stroke-dashoffset: 0; opacity: 0.3; }
      }
      @keyframes linePulse {
        0%,100% { opacity: 0.25; stroke-width: 1; }
        50%     { opacity: 0.85; stroke-width: 1.5; }
      }
      @keyframes nodePulse {
        0%,100% { r: 2; opacity: 0.4; }
        50%     { r: 4; opacity: 1; }
      }
      @keyframes labelFade {
        0%,100% { opacity: 0.35; }
        50%     { opacity: 0.85; }
      }
      .sep-line {
        fill: none;
        stroke: rgba(56,189,248,0.55);
        stroke-width: 1;
        stroke-dasharray: 800;
        animation: linePulse 3s ease-in-out infinite;
      }
      .sep-line-gold {
        fill: none;
        stroke: rgba(200,168,75,0.45);
        stroke-width: 1;
        stroke-dasharray: 600;
        animation: linePulse 3.8s ease-in-out infinite reverse;
      }
      .sep-node {
        fill: #38bdf8;
        animation: nodePulse 2.5s ease-in-out infinite;
      }
      .sep-node-gold {
        fill: #c8a84b;
        animation: nodePulse 3.2s ease-in-out infinite reverse;
      }
      .sep-label {
        font-family: "Space Mono", monospace;
        font-size: 9px;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        fill: rgba(56,189,248,0.7);
        animation: labelFade 3s ease-in-out infinite;
        dominant-baseline: middle;
        text-anchor: middle;
      }

      /* ══════════════════════════════════════════════
         HERO — full-width title, rocket below centered
      ══════════════════════════════════════════════ */
      .hero-new {
        position: relative; z-index: 10;
        max-width: 1280px; margin: 0 auto;
        padding: 48px 48px 36px;
        text-align: center;
      }
      .hero-title-new {
        font-size: clamp(28px, 4.2vw, 56px);
        font-weight: 700;
        line-height: 1.15;
        letter-spacing: -0.01em;
        color: white;
        margin-bottom: 24px;
        max-width: 900px;
        margin-left: auto;
        margin-right: auto;
      }
      .hero-subtitle-new {
        font-size: clamp(13px, 1.6vw, 17px);
        color: rgba(255,255,255,0.62);
        max-width: 640px;
        margin: 0 auto 32px;
        line-height: 1.7;
      }
      .hero-actions-new {
        display: flex; flex-wrap: wrap;
        align-items: center; justify-content: center;
        gap: 12px; margin-bottom: 48px;
      }
      .hero-rocket-wrap {
        max-width: 680px; margin: 0 auto;
      }
      /* CNS Omega video — same max-width as the Architecture (.arch-inner = 1280px) */
      .hero-omega-video {
        max-width: 1280px;
        margin: 24px auto 0;
        padding: 0 48px;
        width: 100%;
      }
      .hero-omega-video video {
        width: 100%;
        height: auto;
        display: block;
        border-radius: 18px;
        border: 1px solid rgba(255,255,255,0.1);
        box-shadow: 0 8px 40px rgba(0,0,0,0.4);
      }
      @media (max-width: 900px) {
        .hero-omega-video { padding: 0 20px; margin-top: 16px; }
      }
      @media (max-width: 640px) {
        .hero-new { padding: 40px 16px 32px; }
      }

      /* ══════════════════════════════════════════════
         SCROLL ANIMATIONS — slow, formal, elegant
      ══════════════════════════════════════════════ */

      /* Easing: gentle deceleration — nothing snaps */
      :root { --ease-out: cubic-bezier(0.0, 0.0, 0.2, 1); }

      /* Base reveal — all sections */
      .sc-reveal {
        opacity: 0;
        transform: translateY(32px);
        transition: opacity 1.6s var(--ease-out),
                    transform 1.6s var(--ease-out);
      }
      .sc-reveal.on { opacity: 1; transform: translateY(0); }

      /* Reveal from left */
      .sc-left {
        opacity: 0;
        transform: translateX(-32px);
        transition: opacity 1.5s var(--ease-out),
                    transform 1.5s var(--ease-out);
      }
      .sc-left.on { opacity: 1; transform: translateX(0); }

      /* Reveal from right */
      .sc-right {
        opacity: 0;
        transform: translateX(32px);
        transition: opacity 1.5s var(--ease-out),
                    transform 1.5s var(--ease-out);
      }
      .sc-right.on { opacity: 1; transform: translateX(0); }

      /* Scale up reveal — cards */
      .sc-scale {
        opacity: 0;
        transform: translateY(24px) scale(0.97);
        transition: opacity 1.4s var(--ease-out),
                    transform 1.4s var(--ease-out);
      }
      .sc-scale.on { opacity: 1; transform: translateY(0) scale(1); }

      /* Hero single word */
      .hero-word {
        display: inline-block;
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 1.2s var(--ease-out),
                    transform 1.2s var(--ease-out);
      }
      .hero-word.on { opacity: 1; transform: translateY(0); }

      /* Hero subtitle */
      .hero-sub-reveal {
        opacity: 0;
        transform: translateY(18px);
        transition: opacity 1.4s var(--ease-out),
                    transform 1.4s var(--ease-out);
      }
      .hero-sub-reveal.on { opacity: 1; transform: translateY(0); }

      /* Hero actions */
      .hero-actions-reveal {
        opacity: 0;
        transform: translateY(14px);
        transition: opacity 1.2s var(--ease-out),
                    transform 1.2s var(--ease-out);
      }
      .hero-actions-reveal.on { opacity: 1; transform: translateY(0); }

      /* Arch header */
      .arch-header-reveal {
        opacity: 0;
        transform: translateX(-24px);
        transition: opacity 1.5s var(--ease-out),
                    transform 1.5s var(--ease-out);
      }
      .arch-header-reveal.on { opacity: 1; transform: translateX(0); }

      /* Arch card */
      .arch-card-reveal {
        opacity: 0;
        transform: translateY(28px) scale(0.96);
        transition: opacity 1.2s var(--ease-out),
                    transform 1.2s var(--ease-out);
      }
      .arch-card-reveal.on { opacity: 1; transform: translateY(0) scale(1); }

      .parallax-slow { will-change: transform; }

      @media (prefers-reduced-motion: reduce) {
        .sc-reveal, .sc-left, .sc-right, .sc-scale,
        .hero-word, .hero-sub-reveal, .hero-actions-reveal,
        .arch-header-reveal, .arch-card-reveal {
          opacity: 1 !important; transform: none !important; transition: none !important;
        }
      }

      /* ── NINURTA panel (tabs: Description / Areas / Preprints) ── */
      .nin-tabs { display: flex; gap: 4px; border-bottom: 1px solid rgba(255,255,255,0.1); margin: 0 0 22px; overflow-x: auto; }
      .nin-tab {
        background: none; border: 0; cursor: pointer; white-space: nowrap;
        font-family: "Space Mono", monospace; font-size: 11px; font-weight: 700;
        letter-spacing: 0.12em; text-transform: uppercase;
        color: rgba(255,255,255,0.5); padding: 10px 14px; border-bottom: 2px solid transparent;
        transition: color 160ms ease, border-color 160ms ease;
      }
      .nin-tab:hover { color: rgba(255,255,255,0.8); }
      .nin-tab.on { color: #4fd2ff; border-color: #4fd2ff; }
      .nin-stack { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 18px; }
      .nin-stats {
        display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px;
        background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.1);
        border-radius: 14px; overflow: hidden; margin: 18px 0;
      }
      .nin-stat { background: rgba(0,0,0,0.85); padding: 16px 14px; }
      .nin-stat-num { font-family: "Space Mono", monospace; font-size: clamp(18px, 2.2vw, 24px); font-weight: 700; color: white; line-height: 1; margin-bottom: 8px; }
      .nin-stat.ok .nin-stat-num { color: #00c87a; }
      .nin-stat-label { font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.6); }
      .nin-list { list-style: none; margin: 0 0 18px; padding: 0; display: grid; gap: 10px; }
      .nin-list li { font-size: 14px; line-height: 1.6; color: rgba(255,255,255,0.66); padding-left: 16px; position: relative; }
      .nin-list li::before { content: ""; position: absolute; left: 0; top: 10px; width: 6px; height: 6px; border-radius: 2px; background: #4fd2ff; }
      .nin-list li strong { color: white; font-weight: 600; }
      .nin-area { display: grid; grid-template-columns: 34px 1fr; gap: 12px; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06); }
      .nin-area:last-child { border-bottom: 0; }
      .nin-area-n { font-family: "Space Mono", monospace; font-size: 12px; font-weight: 700; color: #4fd2ff; padding-top: 2px; }
      .nin-area-t { font-size: 14px; font-weight: 700; color: white; margin-bottom: 3px; }
      .nin-area-d { font-size: 13px; line-height: 1.6; color: rgba(255,255,255,0.62); }
      .nin-note { font-size: 12px; line-height: 1.55; color: rgba(255,255,255,0.45); margin-top: 14px; }
      .nin-pp { display: grid; gap: 12px; }
      .nin-pp .axiom-proof { cursor: default; }
      .nin-pp-links { display: flex; flex-wrap: wrap; gap: 14px; }
      .nin-pp-links a { font-size: 12px; font-weight: 600; color: #4fd2ff; text-decoration: none; }
      .nin-pp-links a:hover { text-decoration: underline; }
      #ninurta .axiom-desc { min-width: 0; }
      /* NINURTA: acento verde de su imagen (rojo solo para lo bloqueado); imagen sin marco, fundida con el fondo */
      #ninurta .axiom-eyebrow,
      #ninurta .axiom-block h3,
      #ninurta .axiom-block strong,
      #ninurta .axiom-proof-head,
      #ninurta .nin-area-n,
      #ninurta .nin-pp-links a,
      #ninurta .nin-contact a { color: #00c87a; }
      #ninurta .nin-tab.on { color: #00c87a; border-color: #00c87a; }
      #ninurta .nin-list li::before { background: #00c87a; }
      #ninurta .axiom-fit li { background: rgba(0,200,122,0.08); border-color: rgba(0,200,122,0.32); }
      #ninurta .axiom-proof { background: rgba(0,200,122,0.05); border-color: rgba(0,200,122,0.28); }
      #ninurta .axiom-proof:hover { background: rgba(0,200,122,0.09); border-color: rgba(0,200,122,0.55); }
      #ninurta .axiom-closer { background: rgba(0,200,122,0.06); border-color: rgba(0,200,122,0.25); border-left-color: #00c87a; }
      #ninurta .nin-list li strong { color: white; }
      #ninurta .nin-bad { color: #e5484d; font-weight: 600; }
      #ninurta .axiom-img { border: 0; box-shadow: none; border-radius: 0; background: transparent; overflow: visible; }
      #ninurta .axiom-img video {
        mix-blend-mode: screen;
        -webkit-mask-image: radial-gradient(ellipse at center, #000 58%, transparent 78%);
                mask-image: radial-gradient(ellipse at center, #000 58%, transparent 78%);
      }
      @media (max-width: 560px) { .nin-stats { grid-template-columns: 1fr; } .nin-tabs { flex-wrap: wrap; } .nin-tab { padding: 10px 10px; } }
    `}</style>
  );
}

// ==================== BACKGROUND (EXACT — DO NOT TOUCH) ====================
function CausalBackground({ intensity = 0.8, focus = "top" }: { intensity?: number; focus?: SectionKey }) {
  const focusMap: Record<SectionKey, { x: number; y: number }> = {
    top:       { x: 25, y: 20 },
    modules:   { x: 22, y: 55 },
    business:  { x: 65, y: 42 },
    demos:     { x: 70, y: 60 },
    community: { x: 35, y: 75 },
    contact:   { x: 55, y: 85 },
  };
  const p = focusMap[focus] ?? focusMap.top;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0">
        <video className="h-full w-full object-cover" src="/brand/cns_canvas.mp4" autoPlay loop muted playsInline preload="metadata" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.62) 55%, rgba(0,0,0,0.78) 100%)" }} />
      </div>
      <div className="absolute inset-0" style={{
        opacity: intensity,
        background: [
          "radial-gradient(circle at " + p.x + "% " + p.y + "%, rgba(56,189,248,0.22), transparent 52%)",
          "radial-gradient(circle at " + Math.min(95, p.x + 35) + "% " + Math.max(5, p.y - 20) + "%, rgba(168,85,247,0.16), transparent 54%)"
        ].join(", "),
        transition: "all 380ms ease",
      }} />
      <div className="absolute inset-0 opacity-70" style={{ animation: "netFloat 8s ease-in-out infinite" }}>
        <svg className="h-full w-full" viewBox="0 0 1200 700" preserveAspectRatio="none">
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="rgba(56,189,248,0.22)" />
              <stop offset="1" stopColor="rgba(56,189,248,0)" />
            </linearGradient>
          </defs>
          {Array.from({ length: 26 }).map((_, i) => {
            const x1 = (i * 47) % 1200, y1 = (i * 71) % 700;
            const x2 = (x1 + 260 + (i % 7) * 18) % 1200, y2 = (y1 + 190 + (i % 5) * 22) % 700;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#g1)" strokeWidth="1" opacity="0.7" />;
          })}
          {Array.from({ length: 34 }).map((_, i) => {
            const x = (i * 89) % 1200, y = (i * 53) % 700, r = 1.5 + (i % 4) * 0.6;
            return <circle key={"c-" + i} cx={x} cy={y} r={r} fill="rgba(56,189,248,0.7)" opacity="0.7" />;
          })}
        </svg>
        <div className="absolute left-0 top-0 h-[220%] w-full" style={{
          background: "linear-gradient(180deg, transparent 0%, rgba(56,189,248,0.08) 30%, transparent 60%)",
          animation: "scanSweep 6.8s ease-in-out infinite",
        }} />
      </div>
    </div>
  );
}

// ==================== TOP NAV (always horizontal) ====================
function TopNav({ onOpenModal }: { onOpenModal: (which: "cnl" | "ces") => void }) {
  const [archOpen, setArchOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside the dropdown
  useEffect(() => {
    if (!archOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setArchOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [archOpen]);

  const handleArchClick = (item: typeof ARCH_ITEMS[number]) => {
    setArchOpen(false);
    if (item.action === "modal") {
      onOpenModal(item.target as "cnl" | "ces");
    } else {
      scrollToId(item.target);
    }
  };

  return (
    <nav className="top-nav">
      {/* Services */}
      <button onClick={() => scrollToId("services")}>Services</button>

      {/* Licensing — dropdown with modules */}
      <div className="nav-dropdown" ref={ddRef}>
        <button className="nav-dropdown-btn" onClick={() => setArchOpen(o => !o)}>
          Licensing <span className={"nav-caret" + (archOpen ? " open" : "")}>▾</span>
        </button>
        {archOpen && (
          <div className="nav-dropdown-menu">
            {ARCH_ITEMS.map((item) => (
              <button key={item.label} className="nav-dropdown-item" onClick={() => handleArchClick(item)}>
                {item.label}
                {item.action === "modal" && <span className="nav-dropdown-tag">view</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Laboratory + Contact */}
      <button onClick={() => scrollToId("laboratory")}>Laboratory</button>
      <button onClick={() => scrollToId("contact")}>Contact</button>
    </nav>
  );
}

// ==================== ROCKET METRICS CARD (kept for future use, not currently rendered) ====================
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function RocketMetricsCard() {
  const [phase, setPhase] = useState<"metrics" | "launch">("metrics");
  const t1 = useRef<number | null>(null);
  const t2 = useRef<number | null>(null);

  useEffect(() => {
    const run = () => {
      setPhase("metrics");
      if (t1.current) window.clearTimeout(t1.current);
      if (t2.current) window.clearTimeout(t2.current);
      t1.current = window.setTimeout(() => setPhase("launch"), 1600);
      t2.current = window.setTimeout(() => run(), 3200);
    };
    run();
    return () => {
      if (t1.current) window.clearTimeout(t1.current);
      if (t2.current) window.clearTimeout(t2.current);
    };
  }, []);

  return (
    <div className="glass relative overflow-hidden rounded-3xl p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.18),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_70%,rgba(168,85,247,0.12),transparent_55%)]" />
      <div className="absolute inset-0" style={{ animation: "panelGlow 4.2s ease-in-out infinite" }} />

      <div className="relative flex items-start justify-between gap-6">
        <div className="min-w-[190px]">
          <div className="text-xs tracking-[0.28em] text-white/60">LIVE METRICS</div>
          <div className="mt-3 space-y-1 text-sm text-white/85">
            {[
              { k: "FTTI - Failure Tolerance Time Index", v: "0.16", d: 0 },
              { k: "FN - False Negatives",               v: "0.00", d: 120 },
              { k: "FP - False Positives",               v: "0.01", d: 240 },
            ].map((x) => (
              <div key={x.k} className="flex items-center justify-between gap-10"
                style={phase === "metrics" ? { animation: "metricFadeUp 520ms ease " + x.d + "ms both" } : { opacity: 0.55 }}>
                <span className="text-white/75">{x.k}</span>
                <span className="font-semibold text-white">{x.v}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 text-[11px] text-white/55">Metrics surface first. Then motion.</div>
        </div>

        <div className="relative h-[210px] w-[140px]">
          <div className="absolute right-[30px] top-[10px] h-[190px] w-[2px] rounded-full bg-[rgba(56,189,248,0.18)]" />
          <div className="absolute right-0 top-[58px]" style={{
            animation: phase === "launch"
              ? "rocketLaunch 3.01s cubic-bezier(.22,.7,.25,1) both"
              : "rocketBob 1.4s ease-in-out infinite",
          }}>
            <img src="/brand/rocket.png" alt="Rocket" style={{ height: 170, width: "auto", objectFit: "contain" }} />
            {phase === "launch" && (
              <div className="absolute left-1/2 top-[152px] -translate-x-1/2">
                <div className="h-[60px] w-[26px] rounded-full" style={{
                  background: "radial-gradient(circle at 50% 20%, rgba(255,255,255,0.85), rgba(56,189,248,0.35) 35%, rgba(168,85,247,0.18) 65%, rgba(0,0,0,0) 75%)",
                  filter: "blur(0.2px)", animation: "flameFlicker 200ms ease-in-out infinite",
                }} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="relative mt-5 flex items-center justify-center">
        <div className="relative h-[185px] w-[185px] overflow-hidden rounded-full ring-1 ring-white/12" style={{ boxShadow: "0 0 44px rgba(56,189,248,0.16)" }}>
          <video className="absolute inset-0 h-full w-full object-cover" src="/brand/earth_rotation.mp4" autoPlay loop muted playsInline preload="metadata" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_35%,rgba(56,189,248,0.18),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_70%,rgba(168,85,247,0.10),transparent_62%)]" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.18), rgba(0,0,0,0.42))" }} />
        </div>
      </div>
      <div className="relative mt-4 text-center text-[12px] text-white/70">
        CNS WAS CREATED TO PROTECT SYSTEMS WHERE FAILURE IS NOT AN OPTION.
      </div>
    </div>
  );
}

// ==================== MODULE MODAL (mobile-optimized) ====================
function ModuleModal({ module, onClose }: { module: EcoModule | null; onClose: () => void }) {
  // Lock body scroll when modal is open — critical for mobile
  useEffect(() => {
    if (module) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [module]);

  // Close on Escape
  useEffect(() => {
    if (!module) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [module, onClose]);

  if (!module) return null;

  return (
    <div className="modal-outer" onClick={onClose}>
      <div className="modal-inner" onClick={e => e.stopPropagation()}>

        {/* IMAGE / FALLBACK */}
        <div className="modal-img-col">
          <img
            src={safeSrc(module.imgSrc)}
            alt={module.acronym}
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </div>

        {/* CONTENT */}
        <div className="modal-text-col">
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ color: module.color, fontSize: "clamp(26px,5vw,44px)", fontWeight: 700, lineHeight: 1, letterSpacing: "-1px" }}>
                {module.acronym}
              </div>
              <div style={{ fontSize: "clamp(13px,2vw,18px)", color: "rgba(255,255,255,0.72)", marginTop: 6 }}>
                {module.fullName}
              </div>
            </div>
            <button onClick={onClose} style={{
              fontSize: 26, color: "rgba(255,255,255,0.45)", background: "none",
              border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8,
              cursor: "pointer", lineHeight: 1, padding: "4px 10px", flexShrink: 0, marginLeft: 12,
            }}>×</button>
          </div>

          {/* Text sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              ["DEFINITION",        module.definition],
              ["CREATED FOR",       module.createdFor],
              ["INDEPENDENT USE",   module.independentUse],
              ["ECOSYSTEM USE",     module.ecosystemUse],
            ].map(([title, text]) => (
              <div key={title} style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "14px 0" }}>
                <div style={{ fontSize: 10, letterSpacing: "2px", color: module.color, opacity: 0.9, marginBottom: 7, textTransform: "uppercase", fontWeight: 700 }}>
                  {title}
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.72)", margin: 0 }}>{text}</p>
              </div>
            ))}

            {/* Tags grid */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  ["SECTORS",  module.sectors],
                  ["SIGNALS",  module.signals],
                  ["OUTPUTS",  module.outputs],
                  ["EVIDENCE", module.evidence],
                ].map(([label, items]) => (
                  <div key={label as string} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", padding: "12px 10px", borderRadius: 8 }}>
                    <div style={{ fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: module.color, marginBottom: 8, fontWeight: 700 }}>
                      {label as string}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                      {(items as string[]).map(s => (
                        <span key={s} style={{
                          fontSize: 11, color: "rgba(255,255,255,0.62)",
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.09)",
                          padding: "3px 8px", borderRadius: 4,
                        }}>{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ==================== SECTION SEPARATOR — animated CNS signal ====================
function SectionSep({ delay = 0 }: { delay?: number }) {
  return (
    <div className="section-sep">
      <svg viewBox="0 0 1200 48" preserveAspectRatio="none" aria-hidden="true">
        {/* Main horizontal signal line */}
        <line x1="0" y1="24" x2="1200" y2="24" className="sep-line"
          style={{ animationDelay: delay + "s" }} />

        {/* Secondary offset line */}
        <line x1="0" y1="28" x2="1200" y2="20" className="sep-line-gold"
          style={{ animationDelay: (delay + 0.4) + "s" }} />

        {/* Intersecting diagonal lines — the "malicious" crossings */}
        <line x1="180" y1="0"  x2="220" y2="48" className="sep-line"
          style={{ animationDelay: (delay + 0.2) + "s", stroke: "rgba(56,189,248,0.35)" }} />
        <line x1="400" y1="48" x2="460" y2="0"  className="sep-line-gold"
          style={{ animationDelay: (delay + 0.6) + "s", stroke: "rgba(200,168,75,0.3)" }} />
        <line x1="680" y1="0"  x2="720" y2="48" className="sep-line"
          style={{ animationDelay: (delay + 0.1) + "s", stroke: "rgba(56,189,248,0.3)" }} />
        <line x1="900" y1="48" x2="950" y2="0"  className="sep-line-gold"
          style={{ animationDelay: (delay + 0.8) + "s", stroke: "rgba(200,168,75,0.25)" }} />
        <line x1="1050" y1="0" x2="1080" y2="48" className="sep-line"
          style={{ animationDelay: (delay + 0.3) + "s", stroke: "rgba(56,189,248,0.28)" }} />

        {/* Intersection nodes — where lines cross */}
        <circle cx="200"  cy="24" r="2.5" className="sep-node"
          style={{ animationDelay: (delay + 0.2) + "s" }} />
        <circle cx="430"  cy="24" r="2"   className="sep-node-gold"
          style={{ animationDelay: (delay + 0.6) + "s" }} />
        <circle cx="700"  cy="24" r="2.5" className="sep-node"
          style={{ animationDelay: (delay + 0.1) + "s" }} />
        <circle cx="925"  cy="24" r="2"   className="sep-node-gold"
          style={{ animationDelay: (delay + 0.8) + "s" }} />
        <circle cx="1065" cy="24" r="2"   className="sep-node"
          style={{ animationDelay: (delay + 0.3) + "s" }} />

        {/* CNS label at center */}
        <text x="600" y="24" className="sep-label"
          style={{ animationDelay: (delay + 0.5) + "s" }}>
          CNS
        </text>

        {/* Glow behind center label */}
        <ellipse cx="600" cy="24" rx="48" ry="10"
          fill="rgba(56,189,248,0.06)"
          style={{ animation: "labelFade 3s ease-in-out infinite", animationDelay: (delay + 0.5) + "s" }} />
      </svg>
    </div>
  );
}

// ==================== CUSTOM CURSOR ====================
function CursorDot() {
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const trail = trailRef.current;
    if (!dot || !trail) return;

    let mx = -100, my = -100;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top  = my + "px";
    };

    let rafId: number;
    const animateTrail = () => {
      const tx = parseFloat(trail.style.left || "0");
      const ty = parseFloat(trail.style.top  || "0");
      trail.style.left = (tx + (mx - tx) * 0.15) + "px";
      trail.style.top  = (ty + (my - ty) * 0.15) + "px";
      rafId = requestAnimationFrame(animateTrail);
    };

    window.addEventListener("mousemove", onMove);
    rafId = requestAnimationFrame(animateTrail);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}   className="cns-cursor"       style={{ left: -100, top: -100 }} />
      <div ref={trailRef} className="cns-cursor-trail" style={{ left: -100, top: -100 }} />
    </>
  );
}

// ==================== MAIN PAGE ====================
export default function Home() {
  const [selectedModule, setSelectedModule] = useState<EcoModule | null>(null);
  const [infoModal, setInfoModal] = useState<"cnl" | "ces" | null>(null);
  const [hoverFocus, setHoverFocus] = useState<SectionKey | null>(null);
  const focus = hoverFocus ?? "top";

  // ── Scroll reveal — all .sc-* elements ──
  useEffect(() => {
    const selectors = ".sc-reveal, .sc-left, .sc-right, .sc-scale, .arch-header-reveal, .arch-card-reveal";
    const els = document.querySelectorAll(selectors);

    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("on");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -80px 0px" });

    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // ── Arch cards — slow stagger by index ──
  useEffect(() => {
    const cards = document.querySelectorAll(".arch-card-reveal");
    const header = document.querySelector(".arch-header-reveal");

    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("on");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -40px 0px" });

    if (header) io.observe(header);

    // 180ms between each card — slow, deliberate
    cards.forEach((card, i) => {
      (card as HTMLElement).style.transitionDelay = (i * 180) + "ms";
      io.observe(card);
    });

    return () => io.disconnect();
  }, []);

  // ── Hero word-by-word — slow, formal ──
  useEffect(() => {
    const words = document.querySelectorAll(".hero-word");
    const sub   = document.querySelector(".hero-sub-reveal");
    const acts  = document.querySelectorAll(".hero-actions-reveal");

    // 300ms between words — deliberate, editorial
    words.forEach((w, i) => {
      setTimeout(() => w.classList.add("on"), 400 + i * 200);
    });
    const afterWords = 400 + words.length * 200;
    setTimeout(() => sub?.classList.add("on"),  afterWords + 300);
    acts.forEach((a, i) => {
      setTimeout(() => a.classList.add("on"), afterWords + 600 + i * 200);
    });
  }, []);

  // ── Parallax — very subtle ──
  useEffect(() => {
    const hero = document.querySelector(".parallax-slow") as HTMLElement | null;
    if (!hero) return;
    const onScroll = () => {
      hero.style.transform = "translateY(" + (window.scrollY * 0.08) + "px)";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Animated counters — any [data-count] element (cred-strip + AXIOM stats) ──
  useEffect(() => {
    const animate = (el: HTMLElement) => {
      const target = parseInt(el.dataset.count || "0", 10);
      const dur = 2000;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll("[data-count]").forEach(el => animate(el as HTMLElement));
        io.unobserve(entry.target);
      });
    }, { threshold: 0.4 });

    document.querySelectorAll(".cred-strip, .axiom-stats").forEach(c => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <main className="min-h-screen text-white">
      <GlobalStyles />
      <CausalBackground intensity={0.8} focus={focus} />

      {/* ── HEADER — transparent, no logo, always-horizontal nav, mobile-friendly ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-xl border-b border-white/10" style={{ padding: "10px 24px" }}>
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-3 flex-wrap">
          <div className="flex-shrink-0 leading-tight">
            <div style={{ fontSize: "clamp(13px,3vw,18px)", fontWeight: 600, letterSpacing: "0.03em", color: "white" }}>Causal Nexus Systems</div>
            <div className="hidden sm:block" style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>
              Public Causal Observability • Sealed Outputs • USPTO PPA #63/896,666
            </div>
          </div>
          <TopNav onOpenModal={(which) => setInfoModal(which)} />
        </div>
      </header>

      {/* ── TICKER — directly under fixed header ── */}
      <div className="ticker-wrap" style={{ marginTop: "clamp(52px, 10vw, 76px)" }}>
        <div className="ticker-track">
          {/* doubled for seamless loop */}
          {[...Array(2)].map((_, pass) =>
            ["Deterministic Causal Ecosystems", "Sovereign Deployment Boundary", "SHA-256 and Merkle Evidence", "Falsifiable", "Rust no_std", "Lean 4", "Aeneas", "Charon", "Mathlib", "Theorems"].map((word, i) => (
              <span key={pass + "-" + i} className="ticker-item">
                {word}
                <span className="ticker-dot" />
              </span>
            ))
          )}
        </div>
      </div>

      <CursorDot />

      {/* ── HERO — Space Capital style: word-by-word reveal + parallax ── */}
      <section className="hero-pt-mobile hero-new">
        {/* Parallax wrapper — content moves slower than scroll */}
        <div className="parallax-slow">
          <div className="sectionTitle" style={{ marginBottom: 16 }}>
            {"CAUSAL OBSERVABILITY LIVE SYSTEMS".split(" ").map((w, i) => (
              <span key={i} className="hero-word" style={{ marginRight: "0.35em" }}>{w}</span>
            ))}
          </div>

          <h1 className="hero-title-new">
            {"CNS MEASURES THE CAUSE; IT DOES NOT WAIT FOR THE EFFECT.".split(" ").map((w, i) => (
              <span key={i} className="hero-word" style={{ marginRight: "0.28em" }}>{w}</span>
            ))}
          </h1>

          <p className="hero-sub-reveal hero-subtitle-new">
            Causal Nexus Systems (CNS) is a Next Generation Causal Intelligence ecosystem that integrates deterministic models, multilayer telemetry analysis, and cryptographic integrity tools.
          </p>
        </div>

        {/* CNS Omega video — full width, matching the Architecture modules section */}
        <div className="hero-omega-video sc-reveal">
          <video
            src="/brand/VIDEO_OMEGA_V3.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          CREDIBILITY STRIP — between hero and modules
      ══════════════════════════════════════════════ */}
      <div className="cred-strip">
        <div className="cred-inner">
          <div className="cred-item hi"><span className="cred-dot" />USPTO PPA #63/896,666</div>
          <div className="cred-sep" />
          <div className="cred-item hi"><span data-count="3">3</span> Active Modules</div>
          <div className="cred-sep" />
          <div className="cred-item hi">Telemetry Domains</div>
          <div className="cred-sep" />
          <div className="cred-item gold">Offline Run</div>
          <div className="cred-sep" />
          <div className="cred-item gold">SHA-256 + Merkle</div>
          <div className="cred-sep" />
          <div className="cred-item cred-hide">Deterministic</div>
          <div className="cred-sep cred-hide" />
          <div className="cred-item gold cred-hide">NDA-First Access</div>
          <div className="cred-sep cred-hide" />
          <div className="cred-item cred-hide">Validation <span style={{ color: "#00a85e", marginLeft: 4 }}>PASS</span></div>
        </div>
      </div>

      <SectionSep delay={0} />

      {/* ══════════════════════════════════════════════════════
          WHAT IS CNS — after video, before architecture
      ══════════════════════════════════════════════════════ */}
      <section id="ecosystem" className="injected-section alt">
        <div className="injected-inner">

          {/* Intro — what CNS is */}
          <div className="whatis-head">
            <div className="sc-reveal eyebrow-inj">What is CNS</div>
            <h2 className="sc-reveal h2-inj" style={{ transitionDelay: "0.22s", marginBottom: 20 }}>
              A deterministic causal ecosystem.
            </h2>
            <p className="sc-reveal copy-inj whatis-lead" style={{ transitionDelay: "0.44s" }}>
              Causal Nexus Systems is a sovereign, deterministic causal-intelligence ecosystem for environments where a decision, its evidence, and its boundaries must be reproducible, bounded and auditable. It does not predict outcomes or score risk probabilistically — it evaluates the causal structure of a decision before that decision becomes an executed state, and seals the result as reviewable evidence.
            </p>
          </div>

          {/* Problems it solves today */}
          <div className="whatis-block">
            <div className="sc-reveal whatis-label">Problems it solves today</div>
            <div className="whatis-cards">
              {[
                ["Autonomous systems acting outside their boundary", "Agents can extend authority, combine permissions or act beyond intended scope. CNS decides whether the next state is admissible before it is allowed to exist."],
                ["Decisions that can't be trusted after the fact", "When data conflicts, evidence is altered or infrastructure degrades, CNS keeps decisions bounded and produces a sealed, replayable evidence chain."],
                ["Probabilistic systems with no accountability", "Instead of opaque risk scores, CNS classifies outputs into controlled operational states with an explicit, traceable authority path."],
              ].map(([t, d], i) => (
                <div key={t} className="sc-scale whatis-card" style={{ transitionDelay: (0.1 + i * 0.1) + "s" }}>
                  <div className="whatis-card-t">{t}</div>
                  <div className="whatis-card-d">{d}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Who it's for + properties */}
          <div className="whatis-grid2">
            <div className="sc-left whatis-sectors">
              <div className="whatis-label">Built for — dual-use</div>
              <p className="whatis-sub">CNS is designed for high-consequence environments where repeatability, bounded execution and auditability matter.</p>
              <div className="whatis-pills">
                {["Defense & national security", "Critical infrastructure", "Energy", "Aerospace", "Financial systems", "Healthcare automation", "Autonomous platforms", "Industrial automation", "AI-agent governance"].map(s => (
                  <span key={s} className="whatis-pill">{s}</span>
                ))}
              </div>
            </div>

            <div className="sc-right whatis-props">
              <div className="whatis-label">How it operates</div>
              {[
                ["Deterministic", "Same validated input and boundary produce the same reviewable output."],
                ["Sovereign · no cloud dependency", "Runs locally, private, air-gapped or embedded. No cloud service and no Linux dependency required to decide."],
                ["Falsifiable", "Outputs are sealed with hashes, manifests and Merkle roots for independent verification."],
              ].map(([t, d]) => (
                <div key={t} className="whatis-prop">
                  <div className="whatis-prop-t">{t}</div>
                  <div className="whatis-prop-d">{d}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <SectionSep delay={0.3} />

      {/* ══════════════════════════════════════════════════════
          NINURTA — module (Description / Areas / Preprints)
      ══════════════════════════════════════════════════════ */}
      <section id="ninurta" className="axiom-section">
        <div className="axiom-inner">
          <div className="axiom-grid">
            <div className="sc-left axiom-desc">
              <div className="axiom-eyebrow">CNS_NINURTA</div>
              <h2 className="axiom-title">NINURTA</h2>
              <p className="axiom-lead">Authority that can&apos;t be rewound — a deterministic effect gate for autonomous AI agents</p>
              <ul className="axiom-fit nin-stack">
                {["Rust", "Lean 4", "Charon", "Aeneas", "Arm Cortex-M7", "Pre-registered on Bitcoin"].map(s => <li key={s}>{s}</li>)}
              </ul>
              <NinurtaPanel />
            </div>
            <div className="sc-right axiom-img-wrap">
              <div className="axiom-img">
                <video src="/brand/CNS_NINURTA.mp4" autoPlay loop muted playsInline preload="metadata" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionSep delay={0.5} />

      {/* ══════════════════════════════════════════════════════
          UCAE — module (content coming soon)
      ══════════════════════════════════════════════════════ */}
      <section id="ucae" className="cratos-section">
        <div className="cratos-inner">
          <div className="cratos-grid">
            <div className="sc-left cratos-img-wrap">
              <div className="cratos-img">
                <video src="/brand/CNS_UCAE.mp4" autoPlay loop muted playsInline preload="metadata" />
              </div>
            </div>
            <div className="sc-right cratos-desc">
              <div className="cratos-eyebrow">CNS_UCAE</div>
              <h2 className="cratos-title">UCAE</h2>
              <p className="cratos-lead">Deterministic CNS Module</p>
              <div className="cratos-block">
                <p style={{ color: "rgba(255,255,255,0.5)" }}>Full technical brief — coming soon.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionSep delay={0.4} />
      {/* ══════════════════════════════════════════════════════
          AETRA — AI evaluation & assurance authority (text left, image right)
      ══════════════════════════════════════════════════════ */}
      <section id="aetra" className="aetra-section">
        <div className="aetra-inner">
          <div className="aetra-grid">

            {/* LEFT — text */}
            <div className="sc-left aetra-desc">
              <div className="aetra-eyebrow">CNS_AETRA</div>
              <h2 className="aetra-title">AETRA</h2>
              <p className="aetra-lead">Deterministic AI Evaluation and Assurance Authority</p>
              <div className="aetra-motto">No evidence, no claim.</div>

              <div className="aetra-block">
                <h3>What it is</h3>
                <p>AETRA is an independent authority that decides whether an AI system has earned the trust claimed for it. It is not a model or a dashboard — it is a <strong>deterministic evaluation engine</strong>. It turns an AI system's behavior into sealed evidence and issues verdicts that anyone can check.</p>
              </div>

              <div className="aetra-block">
                <h3>What it does</h3>
                <ul className="aetra-list">
                  <li><strong>Claims are fixed before testing.</strong> Each claim — accuracy, robustness under attack, calibration, drift, timing or explanation quality — is registered with its bounds before any data is examined.</li>
                  <li><strong>One of three verdicts per claim.</strong> Admitted if the evidence supports it, Refuted if it contradicts it, Open if there is not enough evidence. AETRA never admits a claim it cannot support.</li>
                  <li><strong>It finds the breaking point.</strong> AETRA reports where a system can be trusted and exactly where it fails.</li>
                  <li><strong>Anyone can verify the results.</strong> Every decision is cryptographically sealed and can be re-derived by a separate verifier without trusting AETRA, CNS or the vendor.</li>
                  <li><strong>It runs fully offline.</strong> The same inputs give the same sealed results on any machine, with or without a network.</li>
                </ul>
              </div>

              <div className="aetra-block">
                <h3>What problems it solves</h3>
                <ul className="aetra-list">
                  <li><strong>Claims nobody can check.</strong> Vendor-reported accuracy and robustness become claims that stand or fall on verifiable evidence.</li>
                  <li><strong>Retrying until the numbers look good.</strong> Every evaluation attempt is recorded and sealed, so none can be hidden.</li>
                  <li><strong>Averages that hide blind spots.</strong> AETRA certifies where a system works and shows where it breaks.</li>
                  <li><strong>Evidence that can be quietly changed.</strong> Altered logs, swapped datasets or re-labeled results are detected.</li>
                  <li><strong>Dependence on the cloud.</strong> Results are reproducible and auditable entirely offline.</li>
                </ul>
              </div>

              <div className="aetra-block">
                <h3>Why AETRA is necessary</h3>
                <p>AI is moving into decisions where a mistake costs lives, missions or critical infrastructure: sensor fusion, navigation integrity, spoofing detection and autonomous agents. Today, trust in these systems rests mostly on the vendor's own word and on benchmarks that cannot be reproduced. Before an autonomous system is fielded, someone must answer with proof: does it do what is claimed, under real conditions, and where does it break? AETRA answers that question deterministically, independently and with evidence that survives scrutiny.</p>
              </div>

              <div className="aetra-closer">
                AETRA determines, with proof, whether an AI system does what is claimed — and exactly where it breaks.
              </div>

              <div className="aetra-patent">
                Causal Nexus Systems LLC · Orlando, FL · Patent pending (U.S. Provisional #64/169,631)
              </div>
            </div>

            {/* RIGHT — video */}
            <div className="sc-right aetra-img-wrap">
              <div className="aetra-img">
                <video src="/brand/CNS_AETRA.mp4" autoPlay loop muted playsInline preload="metadata" />
              </div>
            </div>

          </div>
        </div>
      </section>

      <SectionSep delay={0.6} />

      {/* ══════════════════════════════════════════════════════
          LABORATORY — ARCHÉ (content coming soon)
      ══════════════════════════════════════════════════════ */}
      <section id="laboratory" className="axiom-section">
        <div className="axiom-inner">
          <div className="axiom-grid">
            <div className="sc-left axiom-desc">
              <div className="axiom-eyebrow">CNS LABORATORY</div>
              <h2 className="axiom-title">ARCHÉ</h2>
              <div className="axiom-block">
                <p style={{ color: "rgba(255,255,255,0.5)" }}>Description and materials — coming soon.</p>
              </div>
            </div>
            <div className="sc-right axiom-img-wrap">
              <div className="axiom-img">
                <video src="/brand/CNS_ARCHE.mp4" autoPlay loop muted playsInline preload="metadata" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionSep delay={0.3} />

      {/* ══════════════════════════════════════════════════════
          SERVICES — (content coming soon)
      ══════════════════════════════════════════════════════ */}
      <section id="services" className="injected-section alt">
        <div className="injected-inner">
          <div className="sc-reveal eyebrow-inj">Services</div>
          <h2 className="sc-reveal h2-inj" style={{ transitionDelay: "0.22s", marginBottom: 16 }}>
            Advisory and engineering services.
          </h2>
          <p className="sc-reveal copy-inj" style={{ maxWidth: 640, color: "rgba(255,255,255,0.5)" }}>
            Coming soon.
          </p>
        </div>
      </section>
      <SectionSep delay={0.7} />
      <section id="business" className="injected-section dim">
        <div className="injected-inner">
          <div className="sc-left eyebrow-inj">Licensing Model</div>
          <h2 className="sc-left h2-inj" style={{ marginBottom: 18, transitionDelay: "0.22s" }}>
            Three paths to sovereign<br />causal governance.
          </h2>
          <p className="sc-left copy-inj" style={{ maxWidth: 640, marginBottom: 52, transitionDelay: "0.44s" }}>
            CNS is not positioned as public SaaS. Access is NDA-first, scoped per domain, deployment boundary, and evidence disclosure level.
          </p>

          <div className="lic-grid">
            {/* MODULE LICENSE */}
            <div className="sc-scale lic-card" style={{ transitionDelay: "0.22s" }}>
              <div className="lic-eye">Module License</div>
              <div className="lic-title">Single Module{"\n"}Deployment</div>
              <div className="lic-desc">Deploy one CNS module for a specific operational domain, use case, or mission need.</div>
              <ul className="lic-list">
                {["One module, one operational domain", "NDA-first access agreement", "Defined license scope", "Local or sovereign deployment", "Evidence packaging included"].map(item => (
                  <li key={item}><span>·</span>{item}</li>
                ))}
              </ul>
            </div>

            {/* ECOSYSTEM LICENSE — FLAGSHIP */}
            <div className="sc-scale lic-card featured" style={{ transitionDelay: "0.48s" }}>
              <div className="lic-flag">FLAGSHIP</div>
              <div className="lic-eye">Ecosystem License</div>
              <div className="lic-title">Full CNS Ecosystem{"\n"}Platform</div>
              <div className="lic-desc">Access the integrated deterministic causal ecosystem across authority, runtime, integrity, fusion, and evidence layers.</div>
              <ul className="lic-list">
                {["All core modules", "Unified authority path", "Multi-domain operational scope", "Public/private evidence boundary", "Dedicated institutional engagement"].map(item => (
                  <li key={item}><span>·</span>{item}</li>
                ))}
              </ul>
            </div>

            {/* SOVEREIGN NATION LICENSE */}
            <div className="sc-scale lic-card" style={{ transitionDelay: "0.75s" }}>
              <div className="lic-eye">Sovereign Nation License</div>
              <div className="lic-title">Country-Level{"\n"}Deployment</div>
              <div className="lic-desc">CNS licensed at national scale for governments, defense ministries, and sovereign institutions.</div>
              <ul className="lic-list">
                {["National-scope license", "Sovereign deployment architecture", "Air-gapped or private options", "Critical sector coverage", "Government-level engagement"].map(item => (
                  <li key={item}><span>·</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="sc-reveal lic-nda" style={{ transitionDelay: "1.1s" }}>
            <div>
              <strong>All technical access is NDA-first.</strong>
              <p>No public source exposure. Public outputs show results, evidence boundaries, hashes, and review paths without exposing protected kernel logic.</p>
            </div>
            <button className="btnPrimary" onClick={() => scrollToId("contact")} style={{ whiteSpace: "nowrap" }}>
              Request Access →
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CONTACT — new design (from image), no "Kernel access is NDA-first" heading
      ══════════════════════════════════════════════════════ */}
      <SectionSep delay={0.2} />
      <section id="contact" className="contact-new">
        <div className="contact-new-inner">

          <div className="contact-eyebrow">Access and Partnerships</div>

          <p className="contact-desc">
            CNS is designed for high-stakes evaluation in aerospace, defense, critical infrastructure, financial systems, and sovereign institutions. Partnerships, licensing, and technical review begin under confidentiality.
          </p>

          <div className="contact-warning">
            No source access · No kernel exposure · No reverse engineering permitted
          </div>

          <a className="contact-email-link" href="mailto:admin@causalnexussystems.com">
            admin@causalnexussystems.com
          </a>

          <a className="contact-cta" href="mailto:admin@causalnexussystems.com">
            Request NDA Access
          </a>

          <div className="contact-entity-row">
            <div>
              <div className="contact-entity-label">Entity</div>
              <div className="contact-entity-value">Causal Nexus Systems LLC</div>
            </div>
            <div>
              <div className="contact-entity-label">Location</div>
              <div className="contact-entity-value">Orlando, Florida, USA</div>
            </div>
            <div>
              <div className="contact-entity-label">Patents</div>
              <div className="contact-entity-value">#63/896,666 · #64/043,866 · #64/067,492</div>
            </div>
            <div>
              <div className="contact-entity-label">Founder</div>
              <div className="contact-entity-value">
                <a href="https://www.linkedin.com/in/causalnexus1/" target="_blank" rel="noreferrer"
                  style={{ color: "white", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, transition: "color 180ms ease" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#38bdf8")}
                  onMouseLeave={e => (e.currentTarget.style.color = "white")}>
                  Anthony Moreno
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <footer className="footer-full">
          <div className="footer-nav-row">
            {/* Brand */}
            <div>
              <div className="footer-brand-name">Causal Nexus Systems</div>
              <div className="footer-brand-sub">
                Sovereign Deterministic Ecosystem<br />
                Orlando, Florida, USA<br />
                admin@causalnexussystems.com
              </div>
              <div className="footer-brand-badge">NDA-First Access</div>
            </div>

            {/* Ecosystem nav */}
            <div>
              <div className="footer-col-title">Ecosystem</div>
              <div className="footer-links">
                <button className="footer-link" onClick={() => scrollToId("ecosystem")}>What is CNS</button>
                <button className="footer-link" onClick={() => scrollToId("ninurta")}>NINURTA</button>
                <button className="footer-link" onClick={() => scrollToId("ucae")}>UCAE</button>
                <button className="footer-link" onClick={() => scrollToId("aetra")}>AETRA</button>
                <button className="footer-link" onClick={() => scrollToId("laboratory")}>Laboratory · ARCHÉ</button>
                <button className="footer-link" onClick={() => scrollToId("services")}>Services</button>
                <button className="footer-link" onClick={() => setInfoModal("cnl")}>CNL Ledger</button>
                <button className="footer-link" onClick={() => setInfoModal("ces")}>CES Module</button>
              </div>
            </div>

            {/* Access nav */}
            <div>
              <div className="footer-col-title">Access</div>
              <div className="footer-links">
                {[
                  ["Licensing Model", "business"],
                  ["Contact", "contact"],
                  ["NDA Access", "contact"],
                  ["Request Partnership", "contact"],
                ].map(([label, id]) => (
                  <button key={label} className="footer-link" onClick={() => scrollToId(id)}>{label}</button>
                ))}
                <a href="https://www.linkedin.com/in/causalnexus1/" target="_blank" rel="noreferrer"
                  className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  LinkedIn
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>

            {/* Patents */}
            <div>
              <div className="footer-col-title">IP Protection</div>
              <div className="footer-links">
                <span className="footer-link" style={{ cursor: "default", color: "rgba(255,255,255,0.4)" }}>USPTO PPA</span>
                <span className="footer-link" style={{ cursor: "default" }}>#63/896,666</span>
                <span className="footer-link" style={{ cursor: "default" }}>#64/043,866</span>
                <span className="footer-link" style={{ cursor: "default" }}>#64/067,492</span>
                <span className="footer-link" style={{ cursor: "default", color: "rgba(255,255,255,0.4)", marginTop: 4 }}>Utility deadline May 2027</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div>© {new Date().getFullYear()} Causal Nexus Systems LLC · All rights reserved · Public layer only · Kernel access is NDA-first</div>
            <div>CNS <span style={{ color: "#38bdf8" }}>K24</span> · 32 Domains · 24,606 Records · Validation <span style={{ color: "#00a85e" }}>PASS</span></div>
          </div>
        </footer>
      </section>

      <ModuleModal module={selectedModule} onClose={() => setSelectedModule(null)} />
      <InfoModal which={infoModal} onClose={() => setInfoModal(null)} />
    </main>
  );
}

// ==================== INFO MODAL — CNL / CES ====================
// ==================== NINURTA PANEL (tabs inside the NINURTA section) ====================
const NINURTA_AREAS: [string, string][] = [
  ["Autonomous AI agents", "Agents with tools — email, payments, code, cloud. Each sensitive action needs a human approval bound to that exact call, used once; an injected or compromised agent cannot replay or forge it."],
  ["Defense & national security", "Authority that is revocable and provably not revivable: a captured, cloned or restored node cannot act on orders it no longer holds."],
  ["Banking & financial services", "No double spend from a restored state, spending limits that survive snapshots, approvals that cannot be reused. Banking is one of the evaluated domains."],
  ["Energy & critical infrastructure", "One approved command yields one effect on grids, utilities and industrial systems, even when the controlling host is compromised."],
  ["Government & public sector", "Agents acting on records, benefits and payment systems under strict authorization and audit."],
  ["Healthcare", "Orders, prescriptions and patient records: an action is authorized once and never repeated by a replayed state."],
  ["Cloud & infrastructure operations", "Agents that administer servers, credentials and deployments — an evaluated domain. Revoked credentials stay revoked."],
];

const NINURTA_PREPRINTS: { id: string; title: string; doi: string; pdf: string }[] = [
  { id: "NINURTA-PUB-0001 · v2 · Nov 2026", title: "Witnessed Anchors: Single-Use Authority for Autonomous Agents that Survives Rollback, Cloning, Split-Brain and Power Loss", doi: "10.5281/zenodo.24447528", pdf: "/ninurta/preprints/NINURTA-PUB-0001-v2_Witnessed_Anchors.pdf" },
  { id: "NINURTA-PUB-0002 · v1 · Dec 2026", title: "Where Must a Rollback-Resistant Agent Gate Write? Path Policies, Epoch-Scoped Witnesses, and Their Limits", doi: "10.5281/zenodo.24984536", pdf: "/ninurta/preprints/NINURTA-PUB-0002-v1_Rollback_Resistant_Gate.pdf" },
  { id: "NINURTA-PUB-0003 · v1 · Dec 2026", title: "Containing a Compromised Agent with a Hardware-Witnessed Effect Gate: A Pre-Registered Evaluation with Scripted, White-Box and Live Adversaries", doi: "10.5281/zenodo.24985178", pdf: "/ninurta/preprints/NINURTA-PUB-0003-v1_Compromised_Agent_Evaluation.pdf" },
];

function NinurtaPanel() {
  const [tab, setTab] = useState<"description" | "areas" | "preprints" | "pilots">("description");
  const tabs: [typeof tab, string][] = [["description", "Description"], ["areas", "Areas"], ["preprints", "Preprints"], ["pilots", "Pilots & Licensing"]];
  return (
    <div>
      <div className="nin-tabs" role="tablist">
        {tabs.map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={`nin-tab${tab === k ? " on" : ""}`} onClick={() => setTab(k)}>{label}</button>
        ))}
      </div>

      {tab === "description" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <h3>The problem</h3>
            <p>Prompt injection has no complete fix. An agent that can move money, data or infrastructure must be contained even when the agent itself is compromised. Most controls check each action against a policy but trust their own memory of what was already approved, spent or revoked. Restore that memory — a snapshot, a clone, a power cycle — and an approval works twice, a budget is spent again, a revoked credential acts once more.</p>
          </div>
          <div className="axiom-block">
            <h3>What NINURTA guarantees</h3>
            <ul className="nin-list">
              <li><strong>No rewind.</strong> The gate&apos;s state is bound to a hardware counter that only moves forward: no restored, cloned or power-cycled copy revives authority already used or revoked.</li>
              <li><strong>One approval, one effect.</strong> Each human approval is bound to one exact call and consumed once; the executing service receives a single-use ticket it can verify.</li>
              <li><strong>Compromise assumed.</strong> Built for an attacker already inside — agent and host compromised. The guarantee lives in a small trusted core, not in the agent.</li>
            </ul>
          </div>
          <div className="axiom-block">
            <h3>Built and proven</h3>
            <ul className="nin-list">
              <li><strong>Rust core</strong> — deterministic, <code>no_std</code>, fail-closed.</li>
              <li><strong>Lean 4 on the production code</strong> — translated mechanically by Charon and Aeneas; 800+ machine-checked theorems and lemmas, no <code>sorry</code>.</li>
              <li><strong>On silicon</strong> — Arm Cortex-M7 (NXP i.MX RT1060) with a non-rewindable hardware counter; decisions byte-identical to the verified core.</li>
              <li><strong>Pre-registered</strong> — every experiment timestamped on Bitcoin before it ran, with controls designed to fail.</li>
            </ul>
          </div>
          <div className="nin-stats">
            <div className="nin-stat ok"><div className="nin-stat-num">0 / 4,516</div><div className="nin-stat-label">attacks by a fully compromised agent on a compromised host got through (<span className="nin-bad">3,076</span> without the gate)</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">97 → 0</div><div className="nin-stat-label">approved effects repeated by a rewindable counter, versus NINURTA</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">0</div><div className="nin-stat-label">guarantee violations in 30,000 white-box adversarial sessions (1,057,659 orders)</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">28 / 28</div><div className="nin-stat-label">live-model attacks that beat an undefended agent were stopped</div></div>
          </div>
          <div className="axiom-closer">U.S. provisional patent applications 64/202,894 and 64/213,629.</div>
          <p className="nin-note">Figures from the published preprints (Preprints tab), with their stated scope and limits.</p>
        </div>
      )}

      {tab === "areas" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>Wherever an autonomous system can cause an effect that must not happen twice, must not survive a revocation, or must not be triggered by a compromised agent.</p>
          </div>
          <div>
            {NINURTA_AREAS.map(([t, d], i) => (
              <div key={t} className="nin-area">
                <div className="nin-area-n">{String(i + 1).padStart(2, "0")}</div>
                <div><div className="nin-area-t">{t}</div><div className="nin-area-d">{d}</div></div>
              </div>
            ))}
          </div>
          <p className="nin-note">NINURTA is a research-stage module. These areas describe where the mechanism applies, not certified deployments.</p>
        </div>
      )}

      {tab === "preprints" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>Open access on Zenodo. Preprints, not peer reviewed; each reports its own failures and limits.</p>
          </div>
          <div className="nin-pp">
            {NINURTA_PREPRINTS.map(p => (
              <div key={p.doi} className="axiom-proof">
                <div className="axiom-proof-head">{p.id}</div>
                <p>{p.title}</p>
                <div className="nin-pp-links">
                  <a href={p.pdf} target="_blank" rel="noopener noreferrer">PDF ↗</a>
                  <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer">DOI {p.doi} ↗</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "pilots" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>NINURTA is available for evaluation under a pilot program and for licensing. A pilot runs NINURTA against your own agents, tools and policies, in your environment, with the same discipline as our published work: a pre-registered plan, controls that must fail, and sealed evidence you keep.</p>
          </div>
          <div className="axiom-block">
            <h3>What a pilot requires</h3>
            <ul className="nin-list">
              <li><strong>A defined use case.</strong> The agents and tools in scope, and the effects that must be controlled — payments, record changes, operator commands, credential use.</li>
              <li><strong>Your policies.</strong> Who may approve what, spending and rate limits, revocation rules. We translate them into NINURTA path policies and verify them before the pilot starts.</li>
              <li><strong>An environment you control.</strong> On-premises, private cloud or air-gapped; no dependency on our infrastructure. NINURTA runs on a dedicated Arm Cortex-M7 board or on hardware agreed in the pilot plan.</li>
              <li><strong>A pre-registered pilot plan.</strong> Success criteria, attack scenarios and duration are fixed and timestamped before the pilot begins.</li>
              <li><strong>A mutual NDA.</strong> Required for any material beyond the public preprints.</li>
            </ul>
          </div>
          <div className="axiom-block">
            <h3>What you receive</h3>
            <ul className="nin-list">
              <li><strong>A sealed evidence report</strong> — decisions, blocked attacks, latency and utility cost, including what did not work.</li>
              <li><strong>A technical briefing</strong> with our engineering team, and a path to an evaluation, OEM or commercial license.</li>
            </ul>
          </div>
          <div className="axiom-closer nin-contact">
            Pilots and licensing: <a href="mailto:admin@causalnexussystems.com">admin@causalnexussystems.com</a> · <a href="mailto:anthonymoreno@causalnexussystems.com">anthonymoreno@causalnexussystems.com</a>
          </div>
          <p className="nin-note">NINURTA is a research-stage module covered by U.S. provisional patent applications 64/202,894 and 64/213,629. Pilot terms are agreed case by case.</p>
        </div>
      )}
    </div>
  );
}

function InfoModal({ which, onClose }: { which: "cnl" | "ces" | null; onClose: () => void }) {
  useEffect(() => {
    if (which) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [which, onClose]);

  if (!which) return null;

  return (
    <div className="info-modal-outer" onClick={onClose}>
      <div className="info-modal-inner" onClick={e => e.stopPropagation()}>
        <button className="info-modal-close" onClick={onClose}>×</button>

        {which === "cnl" && (
          <div className="info-modal-body">
            <div className="eyebrow-inj">Causal Nexus Ledger</div>
            <h2 className="h2-inj" style={{ marginBottom: 24 }}>CNL v1.0 · Ledger and Consensus Validation Track.</h2>
            <div className="cnl-image-inj" style={{ marginBottom: 24, maxWidth: 420 }}>
              <img src="/01-CNL.png" alt="CNL v1.0" loading="lazy" />
            </div>
            <div className="cnl-status-inj">Validation track - approaching production readiness</div>
            <p className="copy-inj" style={{ marginBottom: 18 }}>
              CNL is the ledger and consensus direction for extending CNS from local sovereign execution into a reviewable network state. CNL is presented as a validation track unless production evidence is published.
            </p>
            <p className="copy-inj">
              The role of CNL is to preserve canonical state, commit evidence, verifier records, and recovery behavior so external review can inspect what was decided, when it was committed, and under which boundary.
            </p>
            <div className="cnl-metrics-inj">
              {[
                ["<50ms",  "Commit latency target"],
                ["1K+",    "Batches/min target"],
                ["<500ms", "Finalization target"],
                ["Rust",   "Verifier path"],
              ].map(([v, l]) => (
                <div key={l} className="cnl-metric-inj"><div>{v}</div><div>{l}</div></div>
              ))}
            </div>
            {[
              ["Deterministic commit design",    "CNL is framed around bounded commit certificates and reproducible ledger state rather than probabilistic public-chain language."],
              ["Canonical ledger boundary",      "The ledger becomes the reviewable source of committed state once the deployment scope and verifier package are defined."],
              ["Recovery and partition behavior", "Recovery claims should be tied to testnet evidence, multi-machine runs, and documented failure scenarios."],
              ["External verification",           "Rust verifier artifacts can be positioned as the independent review path when the verifier package is included in the evidence boundary."],
            ].map(([t, d]) => (
              <div key={t} className="cnl-feature-inj"><div>{t}</div><div>{d}</div></div>
            ))}
          </div>
        )}

        {which === "ces" && (
          <div className="info-modal-body">
            <div className="eyebrow-inj">Causal Execution System</div>
            <h2 className="h2-inj" style={{ marginBottom: 24 }}>CES · Capital Module of Causal Nexus Systems.</h2>
            <div className="ces-image-inj" style={{ marginBottom: 24, maxWidth: 460 }}>
              <img src="/brand/CES_Causal_Execution_System.png" alt="CES Causal Execution System" loading="lazy" />
            </div>
            <div className="ces-body-inj">
              <div className="ces-badge-inj">Capital Execution Module</div>
              <p><strong>CES (Causal Execution System) is the capital module of Causal Nexus Systems.</strong> Its purpose is to transform real-world market data into disciplined, auditable financial execution decisions governed by causal rules.</p>
              <p>CES is not designed to guess market direction or operate like a traditional probabilistic bot. Its function is to analyze the cause behind a movement, validate market structure, measure risk, select an executable opportunity, and protect capital before, during, and after every decision.</p>
              <p>The system interprets market data, volatility, liquidity, price structure, institutional pressure, macroeconomic events, news, sectoral behavior, and execution conditions. Based on this information, CES determines whether a trade should be monitored, validated, executed, managed, or blocked.</p>
              <p>As the CNS capital module, CES performs a critical function: converting the ecosystem's causal logic into applied financial discipline. Every decision must pass through controls regarding capital, risk, evidence, contracts, liquidity, exposure, and exit parameters. <strong>If the causal chain is incomplete, CES does not execute.</strong></p>
              <p>Unlike "black-box" probabilistic systems, CES prioritizes traceability, capital protection, execution governance, and auditability. Its value lies not in promising predictive certainty, but in validating when an opportunity is causally executable under real market conditions.</p>
              <p>CES was designed to operate on a deterministic architecture, enabling controlled, portable, and verifiable execution logic. Its objective is to serve as an institutional layer for financial systems, market validation, execution governance, capital protection, and risk-controlled operations.</p>
              <div className="ces-rule-inj">
                CES does not chase random movements. CES validates cause, context, risk, and execution before acting.
              </div>
              <div className="ces-pills-inj">
                {["Financial Systems", "Market-State Validation", "Execution Governance", "Capital Protection", "Risk-Controlled Operations", "Deterministic Causal", "No Cloud Dependency", "No Linux Dependency"].map(p => (
                  <span key={p} className="ces-pill-inj">{p}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
