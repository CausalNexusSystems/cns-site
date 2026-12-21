"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// ==================== TYPES ====================
type SectionKey = "top" | "modules" | "business" | "demos" | "community" | "contact";

// ==================== NAV — IDs match section ids exactly ====================
// Modules dropdown — smooth-scroll to each module section
const ARCH_ITEMS = [
  { label: "NINURTA", action: "scroll", target: "ninurta" },
  { label: "UCAE",    action: "scroll", target: "ucae" },
  { label: "AETRA",   action: "scroll", target: "aetra" },
];



// ==================== UTILS ====================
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

      @media (max-width: 900px) {
        .eco-grid-inj { grid-template-columns: 1fr; gap: 32px; }
        .principles-grid-inj, .qa-row-inj { grid-template-columns: 1fr 1fr; }
        .metrics-row-inj { grid-template-columns: repeat(2, 1fr); }
        .live-overlay-inj { flex-direction: column; align-items: flex-start; }
        .injected-inner { padding: 60px 20px; }
      }
      @media (max-width: 560px) {
        .principles-grid-inj, .qa-row-inj { grid-template-columns: 1fr; }
        /* Mobile: center titles */
        .eyebrow-inj, .h2-inj { text-align: center; }
        .copy-inj { text-align: center; }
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
      /* SERVICES cards — same design as the service images (transparent, page background shows through) */
      .svc-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
      .svc-card { position: relative; border: 1px solid rgba(255,255,255,0.10); padding: 30px 28px 26px; display: flex; flex-direction: column;
        background-image: linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
        background-size: 28px 28px; }
      .svc-top { display: flex; justify-content: space-between; font-size: 10.5px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(232,237,243,0.5); font-weight: 500; }
      .svc-num { font-family: ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: 0.08em; color: #38bdf8; }
      .svc-rule { height: 2px; width: 44px; background: #38bdf8; margin: 24px 0 14px; }
      .svc-title { font-size: 34px; line-height: 1.02; font-weight: 700; letter-spacing: -0.025em; color: #f4f7fa; white-space: pre-line; }
      .svc-sub { margin-top: 14px; font-size: 15px; line-height: 1.45; color: rgba(232,237,243,0.75); min-height: 66px; }
      .svc-panel { margin-top: 22px; border: 1px solid rgba(255,255,255,0.12); background: rgba(13,18,26,0.55); flex: 1; }
      .svc-ph { display: flex; justify-content: space-between; gap: 8px; padding: 10px 14px; border-bottom: 1px solid rgba(255,255,255,0.10);
        font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 10px; letter-spacing: 0.06em; text-transform: uppercase; color: rgba(232,237,243,0.5); }
      .svc-row { display: grid; grid-template-columns: 30px 1fr; padding: 12px 14px; border-bottom: 1px solid rgba(255,255,255,0.07); }
      .svc-row:last-child { border-bottom: none; }
      .svc-k { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 12px; color: #38bdf8; padding-top: 2px; }
      .svc-t { font-size: 14px; font-weight: 600; color: #eef2f6; }
      .svc-d { font-size: 12.5px; line-height: 1.4; color: rgba(232,237,243,0.58); margin-top: 3px; }
      .svc-mono { font-family: ui-monospace, "SF Mono", Menlo, monospace; }
      .svc-tl { padding: 16px 14px 14px; border-bottom: 1px solid rgba(255,255,255,0.07); }
      .svc-tl-line { height: 1px; background: rgba(255,255,255,0.18); margin: 8px 18px 0; }
      .svc-tl-pts { display: grid; grid-template-columns: repeat(4,1fr); margin-top: -7px; text-align: center; }
      .svc-dot { width: 12px; height: 12px; border: 1.5px solid #38bdf8; background: #070a0f; margin: 0 auto; transform: rotate(45deg); }
      .svc-q { margin-top: 9px; font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 13px; color: #f4f7fa; }
      .svc-pipe { display: grid; grid-template-columns: 1fr 14px 1fr 14px 1fr 14px 1fr; align-items: center; padding: 14px 12px; border-bottom: 1px solid rgba(255,255,255,0.07); }
      .svc-box { border: 1px solid rgba(255,255,255,0.18); padding: 8px 2px; text-align: center; }
      .svc-box b { display: block; font-size: 11.5px; font-weight: 600; color: #f4f7fa; }
      .svc-box i { display: block; font-style: normal; font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 8.5px; color: rgba(232,237,243,0.5); margin-top: 2px; }
      .svc-box.end { border-color: #38bdf8; }
      .svc-arr { text-align: center; color: #38bdf8; font-size: 11px; }
      @media (max-width: 900px) { .svc-grid { grid-template-columns: 1fr; gap: 14px; } .svc-sub { min-height: 0; } }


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
        .eco-grid-inj { grid-template-columns: 1fr !important; gap: 24px !important; }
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

      /* Glass cards in injected sections — darker + hover lift */
      .principle-inj {
        transition: transform 220ms ease, background 220ms ease, border-color 220ms ease;
      }
      .principle-inj:hover {
        transform: translateY(-3px);
        background: rgba(0,0,0,0.88);
        border-color: rgba(56,189,248,0.25);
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
        grid-template-columns: 1.4fr repeat(4, 1fr);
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
        .detail-row-inj,
        .qa-row-inj div { text-align: left !important; }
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
         MODULE LAYOUT A — text left, image right (used by NINURTA and ARCHÉ)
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
        color: #4fd2ff;   /* cyan accent */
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

      /* Evidence card — cyan variant */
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

      /* Image right */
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
         MODULE LAYOUT B — image left, text right (used by UCAE)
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
      /* Hero video — same max-width as content sections (1280px) */
      .hero-omega-video.hv-wait { height: 0; margin: 0; overflow: hidden; }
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
      /* UCAE: acento dorado de su imagen; imagen sin marco, fundida con el fondo (como NINURTA) */
      #ucae .cratos-desc { min-width: 0; }
      #ucae .cratos-eyebrow,
      #ucae .axiom-block h3,
      #ucae .axiom-block strong,
      #ucae .axiom-proof-head,
      #ucae .nin-area-n,
      #ucae .nin-pp-links a,
      #ucae .nin-contact a,
      #ucae .nin-stat.ok .nin-stat-num { color: #d6b46e; }
      #ucae .nin-tab.on { color: #d6b46e; border-color: #d6b46e; }
      #ucae .nin-list li::before { background: #d6b46e; }
      #ucae .nin-list li strong { color: white; }
      #ucae .axiom-fit li { background: rgba(214,180,110,0.08); border-color: rgba(214,180,110,0.32); }
      #ucae .axiom-proof { background: rgba(214,180,110,0.05); border-color: rgba(214,180,110,0.28); }
      #ucae .axiom-proof:hover { background: rgba(214,180,110,0.09); border-color: rgba(214,180,110,0.55); }
      #ucae .axiom-closer { background: rgba(214,180,110,0.06); border-color: rgba(214,180,110,0.25); border-left-color: #d6b46e; }
      #ucae .cratos-img { border: 0; box-shadow: none; border-radius: 0; background: transparent; overflow: visible; }
      #ucae .cratos-img video {
        mix-blend-mode: screen;
        -webkit-mask-image: radial-gradient(ellipse at center, #000 58%, transparent 78%);
                mask-image: radial-gradient(ellipse at center, #000 58%, transparent 78%);
      }
      /* AETRA: acento azul de su imagen; imagen sin marco, fundida con el fondo (como NINURTA) */
      #aetra .aetra-desc { min-width: 0; }
      #aetra .aetra-eyebrow,
      #aetra .aetra-motto,
      #aetra .axiom-block h3,
      #aetra .axiom-block strong,
      #aetra .axiom-proof-head,
      #aetra .nin-area-n,
      #aetra .nin-pp-links a,
      #aetra .nin-contact a,
      #aetra .nin-stat.ok .nin-stat-num { color: #6aaed6; }
      #aetra .aetra-motto { background: rgba(106,174,214,0.08); border-color: rgba(106,174,214,0.3); }
      #aetra .nin-tab.on { color: #6aaed6; border-color: #6aaed6; }
      #aetra .nin-list li::before { background: #6aaed6; }
      #aetra .nin-list li strong { color: white; }
      #aetra .axiom-fit li { background: rgba(106,174,214,0.08); border-color: rgba(106,174,214,0.32); }
      #aetra .axiom-proof { background: rgba(106,174,214,0.05); border-color: rgba(106,174,214,0.28); }
      #aetra .axiom-proof:hover { background: rgba(106,174,214,0.09); border-color: rgba(106,174,214,0.55); }
      #aetra .axiom-closer { background: rgba(106,174,214,0.06); border-color: rgba(106,174,214,0.25); border-left-color: #6aaed6; }
      #aetra .aetra-img { border: 0; box-shadow: none; border-radius: 0; background: transparent; overflow: visible; }
      #aetra .aetra-img video {
        mix-blend-mode: screen;
        -webkit-mask-image: radial-gradient(ellipse at center, #000 58%, transparent 78%);
                mask-image: radial-gradient(ellipse at center, #000 58%, transparent 78%);
      }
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
      /* ARCHÉ: acento marfil-dorado de su imagen; imagen a la izquierda, sin marco */
      #laboratory .cratos-desc { min-width: 0; }
      #laboratory .cratos-eyebrow { color: #cdb98e; }
      #laboratory .axiom-block h3,
      #laboratory .axiom-block strong,
      #laboratory .axiom-proof-head,
      #laboratory .nin-area-n,
      #laboratory .nin-pp-links a,
      #laboratory .nin-stat.ok .nin-stat-num { color: #cdb98e; }
      #laboratory .nin-tab.on { color: #cdb98e; border-color: #cdb98e; }
      #laboratory .nin-list li::before { background: #cdb98e; }
      #laboratory .nin-list li strong { color: white; }
      #laboratory .axiom-fit li { background: rgba(205,185,142,0.08); border-color: rgba(205,185,142,0.32); }
      #laboratory .axiom-proof { background: rgba(205,185,142,0.05); border-color: rgba(205,185,142,0.28); }
      #laboratory .axiom-proof:hover { background: rgba(205,185,142,0.09); border-color: rgba(205,185,142,0.55); }
      #laboratory .axiom-closer { background: rgba(205,185,142,0.06); border-color: rgba(205,185,142,0.25); border-left-color: #cdb98e; }
      #laboratory .cratos-img { border: 0; box-shadow: none; border-radius: 0; background: transparent; overflow: visible; }
      #laboratory .cratos-img video {
        mix-blend-mode: screen;
        -webkit-mask-image: radial-gradient(ellipse 52% 54% at 50% 48%, #000 62%, transparent 100%);
                mask-image: radial-gradient(ellipse 52% 54% at 50% 48%, #000 62%, transparent 100%);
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
function TopNav() {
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
    scrollToId(item.target);
  };

  return (
    <nav className="top-nav">
      {/* Services */}
      <button onClick={() => scrollToId("services")}>Services</button>

      {/* Modules — dropdown with modules */}
      <div className="nav-dropdown" ref={ddRef}>
        <button className="nav-dropdown-btn" onClick={() => setArchOpen(o => !o)}>
          Modules <span className={"nav-caret" + (archOpen ? " open" : "")}>▾</span>
        </button>
        {archOpen && (
          <div className="nav-dropdown-menu">
            {ARCH_ITEMS.map((item) => (
              <button key={item.label} className="nav-dropdown-item" onClick={() => handleArchClick(item)}>
                {item.label}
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

  // ── Animated counters — any [data-count] element (cred-strip + stats) ──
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

  // Hero video: shown only once it actually loads (no empty frame if the file is missing)
  useEffect(() => {
    const w = document.querySelector(".hero-omega-video") as HTMLElement | null;
    const v = w?.querySelector("video") as HTMLVideoElement | null;
    if (!w || !v) return;
    const show = () => w.classList.remove("hv-wait");
    if (v.readyState >= 1) { show(); return; }
    v.addEventListener("loadedmetadata", show);
    return () => v.removeEventListener("loadedmetadata", show);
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
              Deterministic kernels • Machine-checked • Sealed evidence
            </div>
          </div>
          <TopNav />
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
            {"PROVEN ON THE CODE · RUN ON SILICON".split(" ").map((w, i) => (
              <span key={i} className="hero-word" style={{ marginRight: "0.35em" }}>{w}</span>
            ))}
          </div>

          <h1 className="hero-title-new">
            {"CNS MEASURES THE CAUSE; IT DOES NOT WAIT FOR THE EFFECT.".split(" ").map((w, i) => (
              <span key={i} className="hero-word" style={{ marginRight: "0.28em" }}>{w}</span>
            ))}
          </h1>

          <p className="hero-sub-reveal hero-subtitle-new">
            Causal Nexus Systems builds deterministic kernels in Rust, proves them in Lean 4 on the code itself, runs them on silicon, and seals every claim — then publishes the evidence so anyone can check it.
          </p>
        </div>

      </section>

      {/* ══════════════════════════════════════════════
          CREDIBILITY STRIP — between hero and modules
      ══════════════════════════════════════════════ */}
      <div className="cred-strip">
        <div className="cred-inner">
          <div className="cred-item hi"><span data-count="3">3</span>&nbsp;Modules published</div>
          <div className="cred-sep" />
          <div className="cred-item hi">Lean 4 on the code</div>
          <div className="cred-sep" />
          <div className="cred-item gold">Cortex-M7 silicon</div>
          <div className="cred-sep" />
          <div className="cred-item gold">Pre-registered on Bitcoin</div>
          <div className="cred-sep" />
          <div className="cred-item cred-hide">Runs offline</div>
          <div className="cred-sep cred-hide" />
          <div className="cred-item gold cred-hide">SHA-256 + Merkle</div>
          <div className="cred-sep cred-hide" />
          <div className="cred-item cred-hide"><span data-count="8">8</span>&nbsp;U.S. patent filings</div>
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
          UCAE — module (Description / Areas / Evidence / Pilots)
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
              <p className="cratos-lead">Decisions that hold when sensors lie — a deterministic certifying kernel for autonomous systems</p>
              <ul className="axiom-fit nin-stack">
                {["Rust", "Lean 4", "Charon", "Aeneas", "Arm Cortex-M7", "Pre-registered on Bitcoin"].map(s => <li key={s}>{s}</li>)}
              </ul>
              <UcaePanel />
            </div>
          </div>
        </div>
      </section>

      <SectionSep delay={0.4} />
      {/* ══════════════════════════════════════════════════════
          AETRA — AI test & evaluation authority (Description / Areas / Preprints / Pilots)
      ══════════════════════════════════════════════════════ */}
      <section id="aetra" className="aetra-section">
        <div className="aetra-inner">
          <div className="aetra-grid">

            {/* LEFT — text */}
            <div className="sc-left aetra-desc">
              <div className="aetra-eyebrow">CNS_AETRA</div>
              <h2 className="aetra-title">AETRA</h2>
              <p className="aetra-lead">Verdicts on AI that cannot be manufactured — a deterministic test and evaluation authority</p>
              <div className="aetra-motto">No evidence, no claim.</div>
              <ul className="axiom-fit nin-stack">
                {["Deterministic core", "Exact fixed point", "Lean 4", "Commit-reveal", "Runs offline", "Pre-registered on Bitcoin"].map(s => <li key={s}>{s}</li>)}
              </ul>
              <AetraPanel />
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
          LABORATORY — ARCHÉ (Description / Areas / Preprints & Evidence; no pilots)
      ══════════════════════════════════════════════════════ */}
      <section id="laboratory" className="cratos-section">
        <div className="cratos-inner">
          <div className="cratos-grid">
            <div className="sc-left cratos-img-wrap">
              <div className="cratos-img">
                <video src="/brand/CNS_ARCHE.mp4" autoPlay loop muted playsInline preload="metadata" />
              </div>
            </div>
            <div className="sc-right cratos-desc">
              <div className="cratos-eyebrow">CNS LABORATORY</div>
              <h2 className="cratos-title">ARCHÉ</h2>
              <p className="cratos-lead">The research laboratory of Causal Nexus Systems — open problems, proved, machine-checked and sealed</p>
              <ul className="axiom-fit nin-stack">
                {["Lean 4", "Mathlib", "Axiom audit", "Exact certificates", "Open access", "Sealed evidence"].map(s => <li key={s}>{s}</li>)}
              </ul>
              <ArchePanel />
            </div>
          </div>
        </div>
      </section>

      <SectionSep delay={0.3} />

      {/* ══════════════════════════════════════════════════════
          SERVICES — AI system review under the CNS method
          (proposal v1, 2026-12-19 — replaces "Coming soon")
      ══════════════════════════════════════════════════════ */}
      <section id="services" className="injected-section alt">
        <div className="injected-inner">
          <div className="sc-reveal eyebrow-inj">Services</div>
          <h2 className="sc-reveal h2-inj" style={{ transitionDelay: "0.22s", marginBottom: 16 }}>
            Don&rsquo;t trust us.<br />Verify us.
          </h2>
          <p className="sc-reveal copy-inj" style={{ maxWidth: 680, marginBottom: 44, transitionDelay: "0.44s" }}>
            We review AI systems with the same method our own modules are held to: criteria sealed before testing,
            attacks with controls that must fail, and evidence you can re-check without trusting us.
            Reviews run on CNS AETRA; formal proofs follow the method used for CNS UCAE.
          </p>

          <div className="svc-grid">
            {/* 01 — AI System Review */}
            <div className="sc-scale svc-card" style={{ transitionDelay: "0.22s" }}>
              <div className="svc-top"><span>Review</span><span className="svc-num">01 / 03</span></div>
              <div className="svc-rule" />
              <h3 className="svc-title">{"AI System\nReview"}</h3>
              <p className="svc-sub">Your claims about an AI agent or model, tested before your customers, auditors or insurers ask.</p>
              <div className="svc-panel">
                <div className="svc-ph"><span>Review protocol</span><span>sealed · reproducible</span></div>
                {[
                  ["01", "Criteria sealed before testing", "Test plan and pass conditions timestamped and verifiable by third parties (OpenTimestamps on Bitcoin or RFC 3161), with a copy to you before any run."],
                  ["02", "Adversarial testing with negative controls", "Controls that must fail, so a pass means something."],
                  ["03", "Every finding reproducible", "Evidence packaged with a manifest and Merkle root you can re-check."],
                  ["04", "Remediation options per finding", "What failed, under which conditions, and how to close it."],
                ].map(([k, t, d]) => (
                  <div className="svc-row" key={k}><div className="svc-k">{k}</div><div><div className="svc-t">{t}</div><div className="svc-d">{d}</div></div></div>
                ))}
              </div>
            </div>

            {/* 02 — Quarterly Assurance */}
            <div className="sc-scale svc-card" style={{ transitionDelay: "0.48s" }}>
              <div className="svc-top"><span>Recommended</span><span className="svc-num">02 / 03</span></div>
              <div className="svc-rule" />
              <h3 className="svc-title">{"Quarterly\nAssurance"}</h3>
              <p className="svc-sub">Your AI system re-tested every quarter against the same sealed criteria, with fresh evidence each time.</p>
              <div className="svc-panel">
                <div className="svc-ph"><span>Assurance cycle</span><span>4 sealed reviews / year</span></div>
                <div className="svc-tl">
                  <div className="svc-tl-line" />
                  <div className="svc-tl-pts">
                    {["Q1", "Q2", "Q3", "Q4"].map(q => (<div key={q}><div className="svc-dot" /><div className="svc-q">{q}</div></div>))}
                  </div>
                </div>
                {[
                  ["01", "Same criteria, sealed once", "Model updates, new data and new attacks are tested against what you agreed to."],
                  ["02", "Fresh evidence every quarter", "A new manifest and Merkle root for each review."],
                  ["03", "Change report", "Differences between quarters are measured and reported, not assumed."],
                ].map(([k, t, d]) => (
                  <div className="svc-row" key={k}><div className="svc-k">{k}</div><div><div className="svc-t">{t}</div><div className="svc-d">{d}</div></div></div>
                ))}
              </div>
            </div>

            {/* 03 — Proof on the Code */}
            <div className="sc-scale svc-card" style={{ transitionDelay: "0.75s" }}>
              <div className="svc-top"><span>Formal</span><span className="svc-num">03 / 03</span></div>
              <div className="svc-rule" />
              <h3 className="svc-title">{"Proof on\nthe Code"}</h3>
              <p className="svc-sub">Lean 4 proofs on your Rust code. The report states exactly which code the proofs cover.</p>
              <div className="svc-panel">
                <div className="svc-ph"><span>Verification chain</span><span>3 phases · go / no-go</span></div>
                <div className="svc-pipe">
                  <div className="svc-box"><b>Rust</b><i>source</i></div><div className="svc-arr">&rarr;</div>
                  <div className="svc-box"><b>Charon</b><i>extraction</i></div><div className="svc-arr">&rarr;</div>
                  <div className="svc-box"><b>Aeneas</b><i>translation</i></div><div className="svc-arr">&rarr;</div>
                  <div className="svc-box end"><b>Lean 4</b><i>theorems</i></div>
                </div>
                {[
                  ["0", "Feasibility", "Which functions translate and compile, reported per function."],
                  ["1", "Candidate rewrite and equivalence", "For code outside the provable subset. Equivalence tested before any theorem; reported as tested, not proved."],
                  ["2", "Theorems", "Zero sorry. Axioms audited per theorem against a pre-registered allow\u2011list."],
                ].map(([k, t, d]) => (
                  <div className="svc-row" key={k}><div className="svc-k">{k}</div><div><div className="svc-t">{t}</div><div className="svc-d">{d}</div></div></div>
                ))}
              </div>
            </div>
          </div>

          <div className="sc-reveal lic-nda" style={{ transitionDelay: "1.1s", marginTop: 20 }}>
            <div>
              <strong>Every report says what it does not claim.</strong>
              <p>Signed by the named CNS evaluator. No certifications sold, no guarantees implied. Our own modules are published the same way: preprints, and for UCAE a public evidence repository with offline verifiers.</p>
              <p style={{ marginTop: 8 }}>How it starts: scoping &rarr; sealed test plan &rarr; testing &rarr; signed report.</p>
            </div>
            <button className="btnPrimary" onClick={() => scrollToId("contact")} style={{ whiteSpace: "nowrap" }}>
              Request a Review →
            </button>
          </div>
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
            CNS is not positioned as public SaaS. Evidence is public; source stays under NDA. Access is scoped per domain, deployment boundary, and evidence disclosure level.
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

          <div className="sc-reveal lic-nda" style={{ transitionDelay: "1.1s", marginTop: 20 }}>
            <div>
              <strong>Evidence is public. Source is NDA-first.</strong>
              <p>Preprints and evidence anyone can re-check are published openly. Source code and protected kernel logic are shared only under NDA, scoped per engagement.</p>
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
            Public evidence · Source under NDA · No reverse engineering permitted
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
              <div className="contact-entity-value" style={{ fontSize: 12, lineHeight: 1.6 }}>
                #64/043,866 · #64/067,492<br />
                AETRA · #64/169,631 · #64/214,415<br />
                UCAE · #64/183,470 · #64/213,817<br />
                NINURTA · #64/202,894 · #64/213,629
              </div>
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
                <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 12 }}>
                  <a href="https://www.linkedin.com/company/causal-nexus-systems/" target="_blank" rel="noreferrer" aria-label="Causal Nexus Systems on LinkedIn" title="LinkedIn"
                    style={{ color: "rgba(255,255,255,0.7)", display: "inline-flex", transition: "color 180ms ease" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#38bdf8")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                  <a href="https://www.instagram.com/causalnexussystems/" target="_blank" rel="noreferrer" aria-label="Causal Nexus Systems on Instagram" title="Instagram"
                    style={{ color: "rgba(255,255,255,0.7)", display: "inline-flex", transition: "color 180ms ease" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#38bdf8")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>
                  </a>
                  <a href="https://github.com/CausalNexusSystems" target="_blank" rel="noreferrer" aria-label="Causal Nexus Systems on GitHub" title="GitHub"
                    style={{ color: "rgba(255,255,255,0.7)", display: "inline-flex", transition: "color 180ms ease" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#38bdf8")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                  </a>
                  <a href="https://zenodo.org/search?q=%22Causal%20Nexus%20Systems%22&sort=newest" target="_blank" rel="noreferrer" aria-label="Causal Nexus Systems on Zenodo" title="Zenodo"
                    style={{ color: "rgba(255,255,255,0.7)", display: "inline-flex", transition: "color 180ms ease" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#38bdf8")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="1" y="1" width="22" height="22" rx="5" stroke="currentColor" strokeWidth="2"/><path d="M7 7.5h10L7 16.5h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </a>
                </div>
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
              </div>
            </div>

            {/* Services nav */}
            <div>
              <div className="footer-col-title">Services</div>
              <div className="footer-links">
                {["AI System Review", "Quarterly Assurance", "Proof on the Code"].map(label => (
                  <button key={label} className="footer-link" onClick={() => scrollToId("services")}>{label}</button>
                ))}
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
                <a href="https://www.linkedin.com/company/causal-nexus-systems/" target="_blank" rel="noreferrer"
                  className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  LinkedIn
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="https://www.instagram.com/causalnexussystems/" target="_blank" rel="noreferrer"
                  className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  Instagram
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
                </a>
                <a href="https://github.com/CausalNexusSystems" target="_blank" rel="noreferrer"
                  className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  GitHub
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                </a>
                <a href="https://zenodo.org/search?q=%22Causal%20Nexus%20Systems%22&sort=newest" target="_blank" rel="noreferrer"
                  className="footer-link" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  Zenodo
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5h14L5 19h14"/></svg>
                </a>
              </div>
            </div>

            {/* Patents */}
            <div>
              <div className="footer-col-title">IP Protection</div>
              <div className="footer-links">
                <span className="footer-link" style={{ cursor: "default", color: "rgba(255,255,255,0.4)" }}>USPTO PPA</span>
                <span className="footer-link" style={{ cursor: "default" }}>#64/043,866 · #64/067,492</span>
                <span className="footer-link" style={{ cursor: "default" }}>AETRA · #64/169,631 · #64/214,415</span>
                <span className="footer-link" style={{ cursor: "default" }}>UCAE · #64/183,470 · #64/213,817</span>
                <span className="footer-link" style={{ cursor: "default" }}>NINURTA · #64/202,894 · #64/213,629</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div>© {new Date().getFullYear()} Causal Nexus Systems LLC · All rights reserved · Public layer only · Kernel access is NDA-first</div>
            <div>CNS · Validation <span style={{ color: "#00a85e" }}>PASS</span></div>
          </div>
        </footer>
      </section>

    </main>
  );
}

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

const ARCHE_AREAS: [string, string][] = [
  ["Quantum information and scrambling", "Algebraic out-of-time-order correlators, long-time scrambling and the choice of subsystems: the setting of the first result, the Andreadakis–Dallas–Zanardi conjecture."],
  ["Machine-checked mathematics", "Proofs formalized in Lean 4 with Mathlib and checked by the kernel, with an axiom audit of every theorem and the unformalized steps written down."],
  ["Exact certificates", "Steps that usually rest on floating point or computer search replaced by exact certificates — for example polynomial positivity certificates checked by the proof assistant."],
  ["Evidence and reproducibility", "Every record with its code, build logs and SHA-256 checksums, timestamped before publication, so anyone can rebuild and check it."],
  ["Mathematical foundations for CNS", "The laboratory holds the mathematics behind CNS to the same standard as its critical-systems modules: pre-registered claims, controls that must fail, proofs and sealed evidence."],
];

const ARCHE_RECORDS: { id: string; title: string; doi: string; note: string }[] = [
  { id: "Preprint 1 · Sep 2026", title: "The Andreadakis–Dallas–Zanardi long-time scrambling conjecture holds for all collinear algebras", doi: "10.5281/zenodo.23044570", note: "Reduction to a per-eigenvector inequality; collinear case with its minimizers." },
  { id: "Preprint 2 · Sep 2026", title: "The Andreadakis–Dallas–Zanardi conjecture for algebras of bounded ratio spread", doi: "10.5281/zenodo.23066195", note: "Algebras whose sector ratios lie within a factor of about 4.2 of each other." },
  { id: "Preprint 3 · Sep 2026", title: "The Andreadakis–Dallas–Zanardi long-time scrambling conjecture holds for every algebra", doi: "10.5281/zenodo.23070018", note: "The general case." },
  { id: "Lean 4 · v1 · Dec 2026", title: "A machine-checked proof in Lean 4 of the per-eigenvector inequality behind the Andreadakis–Dallas–Zanardi conjecture for every algebra", doi: "10.5281/zenodo.25109996", note: "The key inequality, checked by the Lean kernel." },
  { id: "Lean 4 · v2 · Dec 2026", title: "A machine-checked proof in Lean 4 of the Andreadakis–Dallas–Zanardi conjecture for every algebra, from the closed-form algebra OTOC", doi: "10.5281/zenodo.25264817", note: "The full chain, from the closed form of the algebra OTOC to the bound." },
];

function ArchePanel() {
  const [tab, setTab] = useState<"description" | "areas" | "evidence">("description");
  const tabs: [typeof tab, string][] = [["description", "Description"], ["areas", "Areas"], ["evidence", "Preprints & Evidence"]];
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
            <h3>The laboratory</h3>
            <p>ARCHÉ is where Causal Nexus Systems does its research. It takes open problems in mathematics and physics and applies the same discipline as the CNS critical-systems modules: prove what can be proved, have a machine check it, write down exactly where the proof stops, and seal the evidence before publishing it.</p>
          </div>
          <div className="axiom-block">
            <h3>First result: the ADZ conjecture</h3>
            <p>In 2024 Andreadakis, Dallas and Zanardi (Phys. Rev. A 109, 052424) conjectured the minimal long-time average of the algebra out-of-time-order correlator, a measure of how much a quantum evolution scrambles a subsystem. ARCHÉ proved it in three preprints — first for collinear algebras, then for bounded ratio spread, then for every algebra — and then formalized the whole argument in Lean 4.</p>
          </div>
          <div className="axiom-block">
            <h3>How it is verified</h3>
            <ul className="nin-list">
              <li><strong>Machine-checked.</strong> The final theorem derives the conjecture from the closed form of the algebra OTOC, with the long-time average proved as a limit.</li>
              <li><strong>Axiom audit.</strong> Every theorem depends only on Lean&rsquo;s three standard axioms; no sorry, no added axioms.</li>
              <li><strong>Exact certificates.</strong> The step that relied on computer root isolation is replaced by polynomial positivity certificates checked inside Lean.</li>
              <li><strong>Negative controls.</strong> Altered certificates are rejected by the kernel.</li>
            </ul>
          </div>
          <div className="nin-stats">
            <div className="nin-stat ok"><div className="nin-stat-num">236</div><div className="nin-stat-label">machine-checked theorems in 18 Lean modules</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">0</div><div className="nin-stat-label">sorry and added axioms — only propext, Classical.choice and Quot.sound</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">5</div><div className="nin-stat-label">exact positivity certificates replacing computer root isolation</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">5</div><div className="nin-stat-label">open-access records on Zenodo, each with code, logs and checksums</div></div>
          </div>
          <div className="axiom-closer">Declared frontier: the derivation of the closed form from the Haar-average definition and the structure theorem for finite-dimensional *-algebras are taken from the literature and not formalized.</div>
          <p className="nin-note">Preprints, not yet peer reviewed. AI use is disclosed in each record.</p>
        </div>
      )}

      {tab === "areas" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>The research lines of the laboratory. Each one is held to the same rule: no evidence, no claim.</p>
          </div>
          <div>
            {ARCHE_AREAS.map(([t, d], i) => (
              <div key={t} className="nin-area">
                <div className="nin-area-n">{String(i + 1).padStart(2, "0")}</div>
                <div><div className="nin-area-t">{t}</div><div className="nin-area-d">{d}</div></div>
              </div>
            ))}
          </div>
          <p className="nin-note">ARCHÉ is a research program. It publishes results only after they have been proved and checked.</p>
        </div>
      )}

      {tab === "evidence" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>Open access on Zenodo, in the order they were published. Each record holds the paper, the verification code or Lean project, and SHA-256 checksums of all files.</p>
          </div>
          <div className="nin-pp">
            {ARCHE_RECORDS.map(p => (
              <div key={p.doi} className="axiom-proof">
                <div className="axiom-proof-head">{p.id}</div>
                <p>{p.title}</p>
                <div className="nin-pp-links">
                  <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer">DOI {p.doi} ↗</a>
                </div>
                <p className="nin-note">{p.note}</p>
              </div>
            ))}
          </div>
          <div className="axiom-closer">
            All five records in one place: <a href="https://aixiv.online/abs/2612.06613" target="_blank" rel="noopener noreferrer" style={{ color: "#cdb98e" }}>aiXiv 2612.06613 ↗</a>
          </div>
          <p className="nin-note">Preprints, not yet peer reviewed. Conjecture: F. Andreadakis, E. Dallas and P. Zanardi, Phys. Rev. A 109, 052424 (2024).</p>
        </div>
      )}
    </div>
  );
}

const AETRA_AREAS: [string, string][] = [
  ["Test and evaluation of AI-enabled radar and sensors", "Trackers, classifiers and fusion scored on a test range against time-space-position information or instrumentation radar that is itself a measurement: each verdict holds for every truth the reference allows, with the margin it tolerates."],
  ["Defense acquisition and fielding decisions", "Acceptance, non-regression between versions and clearance for an operating regime, decided by certificates a program office or an independent tester can re-derive, not by vendor-reported numbers."],
  ["Autonomous systems and AI agents", "Before a system is fielded: does it do what is claimed, in which conditions, and where does it break? Every attempt counts, so a result cannot be retried until it passes."],
  ["Aerospace and safety-critical certification support", "Evidence packages with pre-registered claims, sealed data and three-valued verdicts that survive audit, reproducible bit for bit offline."],
  ["Regulated AI: healthcare, finance, public sector", "Accuracy, calibration, drift and robustness claims decided on committed labels and sealed evidence, with tampering, retries and question-shopping detectable by construction."],
  ["Model release, benchmarks and monitoring in operation", "Leaderboards and holdouts that resist adaptive overfitting, and drift detectors that stay valid when the reference itself is uncertain."],
];

const AETRA_PREPRINTS: { id: string; title: string; doi: string; pdf: string; note: string }[] = [
  { id: "AETRA-PUB-0001 · v2 · Dec 2026", title: "Pre-Registered, Budget-Certified Verdicts for the Test and Evaluation of AI Systems, Including When the Reference Truth Is Itself Uncertain", doi: "10.5281/zenodo.24962068", pdf: "/aetra/preprints/AETRA-PUB-0001-v2_Budget_Certified_Verdicts.pdf", note: "Version 2 adds verdicts under uncertain reference truth, sequential certificates, the guardian and the sealed trial. Version 1: DOI 10.5281/zenodo.24384616." },
];

function AetraPanel() {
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
            <p>A verdict on an AI system — &ldquo;error rate at most 10% above 5 dB&rdquo; — is usually a point estimate compared with a threshold, and it can be manufactured: by re-running the evaluation until it passes, re-reading the test after every batch, tuning the question after seeing the data, or letting the system see the labels it is scored against. On a test range there is a quieter failure: the &ldquo;truth&rdquo; is itself a measurement with its own error, and a verdict that flips within that error says nothing about the system under test.</p>
          </div>
          <div className="axiom-block">
            <h3>What AETRA guarantees</h3>
            <ul className="nin-list">
              <li><strong>Every attempt is counted.</strong> Re-runs and re-reads are a declared budget built into each margin; the constant is certified in exact integer arithmetic before any data, and an under-declared policy is refused.</li>
              <li><strong>The question is fixed first.</strong> Claims are registered before the data; labels are committed before the system under test commits its outputs.</li>
              <li><strong>Three verdicts, never a guess.</strong> Admitted, Refuted or Open — plus the certified operating envelope and the break point.</li>
              <li><strong>Valid when the truth is uncertain.</strong> Pass, Fail or Ambiguous for every truth the reference allows, with a verdict radius; regression and drift certificates and a guardian against developer adaptation that hold for every admissible truth; all composed into one certificate under one seal.</li>
            </ul>
          </div>
          <div className="axiom-block">
            <h3>Built and proven</h3>
            <ul className="nin-list">
              <li><strong>Deterministic evaluator</strong> — exact fixed-point arithmetic: the same certificate in any order, on any machine, with or without a network.</li>
              <li><strong>Lean 4</strong> — 172 machine-checked theorems on the mathematical models, with negative controls and sabotaged copies that must fail.</li>
              <li><strong>Independent re-derivation</strong> — a second implementation in another language, sharing no code, re-derived every decision and digest.</li>
              <li><strong>Cases nobody could choose</strong> — the adversarial campaign was drawn from a Bitcoin block fixed only after its commitment was timestamped.</li>
            </ul>
          </div>
          <div className="nin-stats">
            <div className="nin-stat ok"><div className="nin-stat-num">0 / 72</div><div className="nin-stat-label">verdicts contrary to the declared truth across eight evaluation modes</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">0 / 12,000</div><div className="nin-stat-label">unsound verdicts under uncertain truth, checked against brute-force oracles</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">+0.294 → +0.035</div><div className="nin-stat-label">accuracy inflation from adaptive holdout reuse, without and with the guardian</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">10 / 10</div><div className="nin-stat-label">pre-registered criteria held in the Bitcoin-seeded campaign; same data seal online and offline</div></div>
          </div>
          <div className="axiom-closer">U.S. provisional patent applications 64/169,631 and 64/214,415.</div>
          <p className="nin-note">Figures from the published preprint (Preprints tab), which also reports what did not decide: the assumption-free regression tier decided none of the 20 campaign instances.</p>
        </div>
      )}

      {tab === "areas" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>Wherever a decision to accept, field or keep an AI system rests on a test result that someone could have retried, tuned or scored against an imperfect reference.</p>
          </div>
          <div>
            {AETRA_AREAS.map(([t, d], i) => (
              <div key={t} className="nin-area">
                <div className="nin-area-n">{String(i + 1).padStart(2, "0")}</div>
                <div><div className="nin-area-t">{t}</div><div className="nin-area-d">{d}</div></div>
              </div>
            ))}
          </div>
          <p className="nin-note">AETRA is a research-stage module. These areas describe where the method applies, not certified deployments.</p>
        </div>
      )}

      {tab === "preprints" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>Open access on Zenodo. A preprint, not peer reviewed; it states which steps extend known tools and reports its own limits.</p>
          </div>
          <div className="nin-pp">
            {AETRA_PREPRINTS.map(p => (
              <div key={p.doi} className="axiom-proof">
                <div className="axiom-proof-head">{p.id}</div>
                <p>{p.title}</p>
                <div className="nin-pp-links">
                  <a href={p.pdf} target="_blank" rel="noopener noreferrer">PDF ↗</a>
                  <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer">DOI {p.doi} ↗</a>
                </div>
                <p className="nin-note">{p.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "pilots" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>AETRA is available for evaluation under a pilot program and for licensing. A pilot runs AETRA on your own AI system, data and claims, in your environment, with the same discipline as our published work: pre-registered claims, controls that must fail, and sealed evidence you keep.</p>
          </div>
          <div className="axiom-block">
            <h3>What a pilot requires</h3>
            <ul className="nin-list">
              <li><strong>Defined claims.</strong> The metrics, bounds and operating conditions to certify — accuracy, calibration, drift, robustness, timing or tracking error.</li>
              <li><strong>A data source and a reference.</strong> Who labels the data, and the declared error of the reference truth when it is a measurement.</li>
              <li><strong>An environment you control.</strong> On-premises or air-gapped; AETRA runs fully offline with no dependency on our infrastructure.</li>
              <li><strong>A pre-registered pilot plan and a mutual NDA.</strong> Budgets, criteria and duration are fixed and timestamped before the pilot begins.</li>
            </ul>
          </div>
          <div className="axiom-closer nin-contact">
            Pilots and licensing: <a href="mailto:admin@causalnexussystems.com">admin@causalnexussystems.com</a> · <a href="mailto:anthonymoreno@causalnexussystems.com">anthonymoreno@causalnexussystems.com</a>
          </div>
          <p className="nin-note">AETRA is a research-stage module covered by U.S. provisional patent applications 64/169,631 and 64/214,415. Pilot terms are agreed case by case.</p>
        </div>
      )}
    </div>
  );
}

const UCAE_AREAS: [string, string][] = [
  ["Autonomous aerospace", "Uncrewed aircraft and drone fleets, including AI agents that command them: a navigation or mission decision is admitted only if more sensor families would have to lie than the declared fault budget."],
  ["Defense and national security", "Navigation and command under GNSS spoofing, jamming and sensor compromise: each decision states how many lying sources it survives, now and over the recent history."],
  ["Space systems", "Satellite and launch-vehicle state estimation from redundant sensors, where a wrong decision cannot be undone and every certificate must be reproducible."],
  ["Energy and critical infrastructure", "Grid, pipeline and industrial telemetry: a control or safety decision is certified against the number of corrupted sensors, with model error separated from attack."],
  ["Autonomous vehicles and robotics", "Fused perception and positioning: a stop, go or route decision carries its certified radius instead of a confidence score that assumes honest sensors."],
  ["Maritime and multi-domain operations", "Positioning and tracking from radar, AIS, GNSS and inertial sources, where some sources may be spoofed by design."],
];

const UCAE_PREPRINTS: { id: string; title: string; doi: string; pdf: string; note: string }[] = [
  { id: "UCAE-PUB-0001 · v2 · Dec 2026", title: "Exact Temporal Adversarial Radii for Secure State Estimation with Interval Evidence: Peak, Persistent and Total Corruption Budgets, Coupled Dynamics, and Certified Dynamics Trust", doi: "10.5281/zenodo.24950773", pdf: "/ucae/preprints/UCAE-PUB-0001-v2_Temporal_Adversarial_Radii.pdf", note: "Version 2 adds the proofs on the code and the silicon campaign. Version 1: DOI 10.5281/zenodo.24377673." },
];

function UcaePanel() {
  const [tab, setTab] = useState<"description" | "areas" | "evidence" | "pilots">("description");
  const tabs: [typeof tab, string][] = [["description", "Description"], ["areas", "Areas"], ["evidence", "Preprints & Evidence"], ["pilots", "Pilots & Licensing"]];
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
            <p>Autonomous systems act on fused sensor evidence, and sensors can be spoofed, jammed or faulty. Typical fusion returns an estimate and a confidence that assume the sensors are honest. Nobody can say how many sources would have to lie for the decision to be wrong — and when states are linked by physics, an attacker must also explain the past.</p>
          </div>
          <div className="axiom-block">
            <h3>What UCAE guarantees</h3>
            <ul className="nin-list">
              <li><strong>A certified radius for every decision.</strong> The exact minimum number of sensor families that would have to lie for the decision to be wrong — at the decision step, at the worst step, persistently and in total over the window. Below it the decision holds, and the bound is tight.</li>
              <li><strong>Lies the evidence already proves.</strong> When the evidence itself is inconsistent, UCAE counts the families that must have lied.</li>
              <li><strong>Model error separated from attack.</strong> Certified numbers for the model error a decision tolerates and for the relaxation that would explain inconsistent evidence, against a declared physical bound.</li>
              <li><strong>Fail-closed.</strong> A claim is admitted only if its radius exceeds the declared fault budget.</li>
            </ul>
          </div>
          <div className="axiom-block">
            <h3>Built and proven</h3>
            <ul className="nin-list">
              <li><strong>Rust core</strong> — deterministic, exact integer arithmetic, <code>no_std</code>.</li>
              <li><strong>Lean 4 on the code</strong> — 197 named theorems, on the code Charon and Aeneas generate from the Rust implementation, prove that it terminates without error and returns exactly the mathematical definitions within declared bounds; 53 more on the models. No <code>sorry</code>.</li>
              <li><strong>On silicon</strong> — Arm Cortex-M7 (NXP i.MX RT1060) at 600 MHz, bit-identical to a 64-bit processor.</li>
              <li><strong>Attacks nobody could choose</strong> — every attack instance derived from a Bitcoin block committed before it was mined.</li>
            </ul>
          </div>
          <div className="nin-stats">
            <div className="nin-stat ok"><div className="nin-stat-num">0 / 2,511</div><div className="nin-stat-label">wrong claims admitted on the silicon, checked against brute-force oracles</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">0 / 3,000</div><div className="nin-stat-label">single-bit faults in evidence, certificates and policy left undetected</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">900 s</div><div className="nin-stat-label">2,326,080 hostile frames with no deviation from the first pass</div></div>
            <div className="nin-stat ok"><div className="nin-stat-num">47 flights</div><div className="nin-stat-label">real fixed-wing UAV flights (public ALFA dataset): no false alarm</div></div>
          </div>
          <div className="axiom-closer">U.S. provisional patent applications 64/183,470 and 64/213,817.</div>
          <p className="nin-note">Figures from the published preprint (Preprints &amp; Evidence tab), with its stated scope and limits.</p>
        </div>
      )}

      {tab === "areas" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>Wherever an autonomous system must act on redundant sensor evidence that an adversary or a fault may corrupt, and the decision has to state how much corruption it survives.</p>
          </div>
          <div>
            {UCAE_AREAS.map(([t, d], i) => (
              <div key={t} className="nin-area">
                <div className="nin-area-n">{String(i + 1).padStart(2, "0")}</div>
                <div><div className="nin-area-t">{t}</div><div className="nin-area-d">{d}</div></div>
              </div>
            ))}
          </div>
          <p className="nin-note">UCAE is a research-stage module. These areas describe where the mechanism applies, not certified deployments.</p>
        </div>
      )}

      {tab === "evidence" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>Open access on Zenodo. A preprint, not peer reviewed; it reports its own limits.</p>
          </div>
          <div className="nin-pp">
            {UCAE_PREPRINTS.map(p => (
              <div key={p.doi} className="axiom-proof">
                <div className="axiom-proof-head">{p.id}</div>
                <p>{p.title}</p>
                <div className="nin-pp-links">
                  <a href={p.pdf} target="_blank" rel="noopener noreferrer">PDF ↗</a>
                  <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer">DOI {p.doi} ↗</a>
                </div>
                <p className="nin-note">{p.note}</p>
              </div>
            ))}
            <div className="axiom-proof">
              <div className="axiom-proof-head">Verify it yourself · sealed trial records</div>
              <p>The records of the sealed trial of November 2026, run with and without network, with their Bitcoin timestamp proof, Merkle inclusion proofs for every file and offline verification tools. No account or NDA needed.</p>
              <div className="nin-pp-links">
                <a href="https://github.com/CausalNexusSystems/cns-ucae-evidence" target="_blank" rel="noopener noreferrer">GitHub: cns-ucae-evidence ↗</a>
                <a href="https://github.com/CausalNexusSystems/cns-ucae-evidence/releases/tag/v1.0.0" target="_blank" rel="noopener noreferrer">Release v1.0.0 ↗</a>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "pilots" && (
        <div role="tabpanel">
          <div className="axiom-block">
            <p>UCAE is available for evaluation under a pilot program and for licensing. A pilot runs UCAE on your own sensors, models and decisions, in your environment, with the same discipline as our published work: a pre-registered plan, controls that must fail, and sealed evidence you keep.</p>
          </div>
          <div className="axiom-block">
            <h3>What a pilot requires</h3>
            <ul className="nin-list">
              <li><strong>A defined decision.</strong> The claims to certify — position, altitude, track, a safety condition — and the sensor families that support them.</li>
              <li><strong>A declared model.</strong> The fault budget and the physical bounds on the dynamics; we verify them before the pilot starts.</li>
              <li><strong>An environment you control.</strong> On-premises or air-gapped, on a dedicated Arm Cortex-M7 board or hardware agreed in the pilot plan; no dependency on our infrastructure.</li>
              <li><strong>A pre-registered pilot plan and a mutual NDA.</strong> Success criteria and attack scenarios are fixed and timestamped before the pilot begins.</li>
            </ul>
          </div>
          <div className="axiom-closer nin-contact">
            Pilots and licensing: <a href="mailto:admin@causalnexussystems.com">admin@causalnexussystems.com</a> · <a href="mailto:anthonymoreno@causalnexussystems.com">anthonymoreno@causalnexussystems.com</a>
          </div>
          <p className="nin-note">UCAE is a research-stage module covered by U.S. provisional patent applications 64/183,470 and 64/213,817. Pilot terms are agreed case by case.</p>
        </div>
      )}
    </div>
  );
}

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
