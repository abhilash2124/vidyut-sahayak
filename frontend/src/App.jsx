import React, { useState, useEffect, useMemo } from 'react';

// Bilingual UI Translation dictionary
const TRANSLATIONS = {
  en: {
    appName: "Vidyut Sahayak Pro",
    tagline: "Tap Images to Build Your Loadlist • Easily Share on WhatsApp",
    back: "Back",
    backToHome: "Return Home",
    generateList: "Compile WhatsApp Slip",
    clearAll: "Empty Cart",
    emptyCart: "Your loadlist is empty! Tap categories below & select materials using images.",
    cartTitle: "Your Saved Items",
    totalItems: "Total Count",
    brand: "Brand",
    qty: "Qty",
    added: "Added",
    copySuccess: "Copied to clipboard!",
    shareText: "Send via WhatsApp",
    downloadSlip: "Save File",
    searchPlaceholder: "Search or say 'wire', 'bend', 'switch'...",
    speakTitle: "Listen to Name",
    voicePrompt: "Voice Listening Assistant",
    voiceActive: "Speak now (e.g. '10 bends', '2 wires')",
    voiceSuccess: "Added to loadlist!",
    cameraPrompt: "Wall Layout Scanner",
    cameraAnalyzing: "Scanning wall slots...",
    cameraSuccess: "Scanned! Pipe & Bend added.",
    stagePiping: "1. Wall Piping 🛠️",
    stageBox: "2. Box Install 🔲",
    stageWiring: "3. Wiring 🔌",
    stageFinishing: "4. Finishing Fittings 💡",
    saveProject: "Save Project to DB & Phone",
    projectName: "Site Name / House Owner Name",
    enterProjectName: "e.g., Raju House Room 2, Goud Villa...",
    cancel: "Go Back",
    save: "Confirm Save",
    recentProjects: "Saved Site History",
    all: "All Items",
    historyTitle: "Saved Site History",
    dbConnected: "DB Online",
    dbDisconnected: "DB Offline"
  },
  te: {
    appName: "విద్యుత్ సహాయక్ ప్రో",
    tagline: "వస్తువుల బొమ్మలు చూసి ట్యాప్ చేయండి • వాట్సాప్‌లో సులభంగా పంపండి",
    back: "వెనుకకు",
    backToHome: "హోమ్ స్క్రీన్",
    generateList: "వాట్సాప్ మెసేజ్ చేయి",
    clearAll: "అన్నీ తీసివేయి",
    emptyCart: "మీ లిస్ట్ ఖాళీగా ఉంది! కింద ఉన్న బొమ్మలు చూసి వస్తువులను చేర్చండి.",
    cartTitle: "మీరు ఎంచుకున్న సామాగ్రి",
    totalItems: "మొత్తం సామాగ్రి సంఖ్య",
    brand: "బ్రాండ్",
    qty: "పరిమాణం",
    added: "చేర్చబడింది",
    copySuccess: "కాపీ చేయబడింది!",
    shareText: "వాట్సాప్ ద్వారా పంపు",
    downloadSlip: "ఫైల్ దాచు",
    searchPlaceholder: "వైర్, వంక బెండ్, స్విచ్ అని వెతకండి...",
    speakTitle: "పేరు వినండి",
    voicePrompt: "నోటి మాట ద్వారా వెతకండి",
    voiceActive: "ఇప్పుడు మాట్లాడండి (ఉదా: '10 బెండ్లు', '2 వైర్లు')",
    voiceSuccess: "లిస్ట్‌కు చేర్చబడింది!",
    cameraPrompt: "గోడ లేఅవుట్ స్కానర్",
    cameraAnalyzing: "గోడను గుర్తిస్తున్నాము...",
    cameraSuccess: "పూర్తయింది! పైపులు, బెండ్లు చేర్చబడ్డాయి.",
    stagePiping: "1. పైపింగ్ పనులు 🛠️",
    stageBox: "2. బాక్సులు పెట్టడం 🔲",
    stageWiring: "3. వైరింగ్ లాగడం 🔌",
    stageFinishing: "4. ఫిట్టింగ్స్ అమర్చడం 💡",
    saveProject: "ప్రాజెక్ట్ సేవ్ చేయి",
    projectName: "సైట్ యజమాని పేరు / రూమ్ నంబర్",
    enterProjectName: "ఉదా: రాజు ఇల్లు, రూమ్ నంబర్ 2...",
    cancel: "రద్దు చేయి",
    save: "దాచు",
    recentProjects: "పాత సైట్ చరిత్ర",
    all: "అన్ని సామాగ్రి",
    historyTitle: "దాచిన సైట్ చరిత్ర",
    dbConnected: "డీబీ ఆన్‌లైన్",
    dbDisconnected: "డీబీ ఆఫ్‌లైన్"
  }
};

// 1. ADVANCED PATTERN MAPPING CORE FOR ALL 106 DATABASE ENTRIES
const getNormalizedVisualKey = (slug) => {
  if (!slug) return 'default';
  const s = slug.toLowerCase();

  // Chronological Stage 1: Piping & Fittings
  if (s.startsWith('pipe_')) return 'conduit_pipe';
  if (s.includes('vanka_bend')) return 'vanka_bend';
  if (s.includes('sadilu_clips')) return 'sadilu_clips';
  if (s.includes('junction_box')) return 'junction_box';
  if (s.includes('t_joint')) return 't_joint';
  if (s.startsWith('fitting_')) return 'pipe_fitting';
  if (s.startsWith('earth_')) return 'earthing_material';

  // Chronological Stage 2: Boxes & Fasteners
  if (s.startsWith('box_')) return 'metal_box';
  if (s.startsWith('screw_') || s.startsWith('hardware_')) return 'hardware_screw';

  // Chronological Stage 3: Wires & Cables
  if (s.startsWith('wire_')) {
    if (s.includes('red')) return 'wire_coil_red';
    if (s.includes('blue')) return 'wire_coil_blue';
    if (s.includes('green')) return 'wire_coil_green';
    if (s.includes('black')) return 'wire_coil_black';
    return 'wire_coil_generic';
  }
  if (s.startsWith('tool_')) return 'work_tool';
  if (s.startsWith('consumable_')) return 'consumable_material';

  // Chronological Stage 4: Boards, Sheets, Switches & Fixtures
  if (s.startsWith('sheet_') || s.includes('sheet') || s === 'switch_dummy') return 'modular_sheet';
  if (s.startsWith('switch_')) return 'modular_switch';
  if (s.startsWith('socket_')) return 'modular_socket';
  if (s.startsWith('mcb_') || s.includes('isolator')) return 'mcb_breaker';
  if (s.startsWith('db_box_')) return 'db_box';
  if (s.startsWith('light_')) return 'light_bulb';
  if (s.startsWith('holder_')) return 'lighting_holder';
  if (s.startsWith('misc_')) return 'misc_fixture';

  return 'default';
};

const MaterialVisual = ({ type, className = "w-20 h-20" }) => {
  if (!type) return <div className={`${className} flex items-center justify-center bg-slate-900 rounded-xl`}>📦</div>;
  const s = type.toLowerCase();

  const renderSvg = () => {
    // =========================================================================
    // 1. HIGH-ACCURACY HARDWARE CODES (MATCHING REAL ELECTRICAL COMPONENTS)
    // =========================================================================

    // --- JUNCTION BOX (Circular deep hub profile like real house wiring) ---
    if (s.includes('junction_box')) {
      return (
        <svg className="w-full h-full p-2.5" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer deep round molding */}
          <circle cx="50" cy="50" r="28" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="50" cy="50" r="22" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
          {/* 4 extended open conduit insertion ports/hubs */}
          <rect x="41" y="6" width="18" height="18" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="41" y="76" width="18" height="18" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="6" y="41" width="18" height="18" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="76" y="41" width="18" height="18" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Inner terminal box space depth shadow */}
          <circle cx="50" cy="50" r="14" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          {/* Brass internal screw mounting stems */}
          <circle cx="50" cy="42" r="2" fill="#eab308" />
          <circle cx="50" cy="58" r="2" fill="#eab308" />
        </svg>
      );
    }

    // --- T-JOINT PIPE COUPLING ---
    if (s.includes('t_joint')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main horizontal flow tube barrel */}
          <rect x="10" y="38" width="80" height="24" rx="2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          {/* Vertical drop section creating the T sleeve */}
          <rect x="38" y="50" width="24" height="36" rx="2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          {/* Clean central injection union mold ridge line */}
          <path d="M 38,50 L 62,50" stroke="#cbd5e1" strokeWidth="2" />
          {/* Flanged open pipe seat rim outlines */}
          <rect x="6" y="35" width="8" height="30" rx="1" fill="#cbd5e1" />
          <rect x="86" y="35" width="8" height="30" rx="1" fill="#cbd5e1" />
          <rect x="35" y="82" width="30" height="8" rx="1" fill="#cbd5e1" />
        </svg>
      );
    }

    // --- FAN DIMMER / REGULATOR (Stepped rotary dial knob) ---
    if (s.includes('switch_dimmer')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Modular frame grid background cover */}
          <rect x="18" y="10" width="64" height="80" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="3" />
          {/* Raised circular rotating dial ring dial console */}
          <circle cx="50" cy="50" r="26" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="50" cy="50" r="21" fill="#e2e8f0" />
          {/* Individual speed step tick indent notches (0, 1, 2, 3, 4, 5 indicator marks) */}
          <circle cx="50" cy="34" r="2" fill="#94a3b8" />
          <circle cx="66" cy="50" r="2" fill="#94a3b8" />
          <circle cx="50" cy="66" r="2" fill="#94a3b8" />
          <circle cx="34" cy="50" r="2" fill="#94a3b8" />
          {/* Center pointer knob lock with a thick directional indicator ridge strip */}
          <circle cx="50" cy="50" r="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="47" y="38" width="6" height="14" rx="1" fill="#475569" />
        </svg>
      );
    }

    // --- COMBINED POWER PLUG BOARD ASSEMBLY ---
    if (s.includes('socket_power_plug')) {
      return (
        <svg className="w-full h-full p-2.5" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Large dual heavy duty industrial enclosure box */}
          <rect x="6" y="20" width="88" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="4" />
          <rect x="12" y="26" width="76" height="48" rx="6" fill="#e2e8f0" />
          {/* Left Section: Large 16A Power Toggle Switch */}
          <rect x="18" y="32" width="26" height="36" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="24" y="38" width="14" height="24" fill="#f1f5f9" />
          <line x1="24" y1="50" x2="38" y2="50" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="31" cy="56" r="2" fill="#ef4444" />
          {/* Right Section: Multi-pin Power Outlet Socket Combo */}
          <rect x="56" y="32" width="26" height="36" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="69" cy="40" r="4" fill="#1e293b" />
          <circle cx="62" cy="50" r="3.5" fill="#1e293b" />
          <circle cx="76" cy="50" r="3.5" fill="#1e293b" />
          <circle cx="62" cy="60" r="3" fill="#1e293b" />
          <circle cx="76" cy="60" r="3" fill="#1e293b" />
        </svg>
      );
    }

    // =========================================================================
    // 2. KEEP EXISTING HIGH-QUALITY CASES SAFE (DO NOT TOUCH)
    // =========================================================================
    if (s.includes('switch_modular_1way') || s === 'switch_10a') {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="10" width="70" height="80" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="36" y="24" width="28" height="52" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
          <line x1="36" y1="50" x2="64" y2="50" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="50" cy="66" r="3" fill="#ef4444" />
        </svg>
      );
    }
    if (s.includes('switch_modular_2way')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="10" width="70" height="80" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="3" />
          <rect x="36" y="24" width="28" height="52" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
          <line x1="36" y1="42" x2="64" y2="42" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="36" y1="58" x2="64" y2="58" stroke="#cbd5e1" strokeWidth="1.5" />
        </svg>
      );
    }
    if (s.includes('socket_3pin_6a') || s === 'socket_10a') {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="12" width="76" height="76" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="50" cy="34" r="7" fill="#1e293b" />
          <circle cx="34" cy="56" r="5.5" fill="#1e293b" />
          <circle cx="66" cy="56" r="5.5" fill="#1e293b" />
        </svg>
      );
    }
    if (s.includes('socket_20a')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="12" width="76" height="76" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="50" cy="30" r="8" fill="#1e293b" />
          <rect x="28" y="48" width="12" height="12" rx="2" fill="#1e293b" />
          <rect x="60" y="48" width="12" height="12" rx="2" fill="#1e293b" />
          <rect x="42" y="66" width="16" height="8" rx="1" fill="#475569" />
        </svg>
      );
    }
    if (s.startsWith('pipe_')) {
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="20" width="90" height="12" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
          <rect x="5" y="44" width="90" height="12" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="5" y="68" width="90" height="12" rx="3" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="15" y1="50" x2="85" y2="50" stroke="#ef4444" strokeWidth="2" strokeDasharray="6 4" />
        </svg>
      );
    }
    if (s.includes('vanka_bend')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 20,40 L 55,40 A 25,25 0 0 1 80,65 L 80,90" stroke="#cbd5e1" strokeWidth="18" fill="none" />
          <rect x="12" y="31" width="10" height="18" fill="#94a3b8" rx="1" />
          <rect x="71" y="80" width="18" height="10" fill="#94a3b8" rx="1" />
        </svg>
      );
    }
    if (s.includes('sadilu_clips')) {
      return (
        <svg className="w-full h-full p-4" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 15,70 L 30,70 A 20,20 0 0 1 70,70 L 85,70" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="22" cy="70" r="3" fill="#475569" />
          <circle cx="78" cy="70" r="3" fill="#475569" />
        </svg>
      );
    }
    if (s.startsWith('sheet_') || s.includes('sheet') || s === 'switch_dummy') {
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="15" width="84" height="70" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="4" />
          <rect x="14" y="21" width="72" height="58" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
          <rect x="22" y="28" width="24" height="20" rx="2" fill="#0f172a" stroke="#64748b" />
          <rect x="54" y="28" width="24" height="20" rx="2" fill="#0f172a" stroke="#64748b" />
          <rect x="22" y="54" width="24" height="20" rx="2" fill="#0f172a" stroke="#64748b" />
          <rect x="54" y="54" width="24" height="20" rx="2" fill="#0f172a" stroke="#64748b" />
        </svg>
      );
    }
    if (s.startsWith('box_')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="15" width="70" height="70" rx="4" fill="#94a3b8" stroke="#475569" strokeWidth="4" />
          <rect x="22" y="22" width="56" height="56" fill="#cbd5e1" />
          <circle cx="36" cy="36" r="7" fill="#94a3b8" stroke="#475569" />
          <circle cx="64" cy="36" r="7" fill="#94a3b8" stroke="#475569" />
          <circle cx="50" cy="50" r="5" fill="#eab308" />
        </svg>
      );
    }
    if (s.startsWith('mcb_') || s.includes('isolator')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="28" y="10" width="44" height="80" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
          <rect x="34" y="22" width="32" height="24" rx="2" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="44" y="48" width="12" height="26" rx="2" fill="#ea580c" />
        </svg>
      );
    }
    if (s.startsWith('db_box_')) {
      return (
        <svg className="w-full h-full p-2" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="80" height="80" rx="6" fill="#334155" stroke="#475569" strokeWidth="4" />
          <rect x="18" y="18" width="64" height="64" rx="2" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="50" y1="18" x2="50" y2="82" stroke="#475569" strokeWidth="2" strokeDasharray="4 2" />
          <circle cx="72" cy="50" r="4" fill="#f59e0b" />
        </svg>
      );
    }
    if (s.startsWith('wire_')) {
      let strokeColor = '#cbd5e1';
      if (s.includes('red')) strokeColor = '#ef4444';
      if (s.includes('blue')) strokeColor = '#3b82f6';
      if (s.includes('green')) strokeColor = '#22c55e';
      if (s.includes('black')) strokeColor = '#1e293b';
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="38" stroke={strokeColor} strokeWidth="10" />
          <circle cx="50" cy="50" r="24" stroke={strokeColor} strokeWidth="6" opacity="0.8" />
          <rect x="47" y="4" width="6" height="16" fill="#f59e0b" rx="1" />
        </svg>
      );
    }
    if (s.startsWith('screw_') || s.startsWith('hardware_')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="46" y="15" width="8" height="55" fill="#94a3b8" />
          <path d="M 36,15 L 64,15 L 54,24 L 46,24 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <line x1="42" y1="32" x2="58" y2="29" stroke="#475569" strokeWidth="2.5" />
          <line x1="42" y1="44" x2="58" y2="41" stroke="#475569" strokeWidth="2.5" />
        </svg>
      );
    }
    if (s.includes('light_bulb') || s.startsWith('light_') || s.includes('bulb')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 35,48 C 35,28 65,28 65,48 C 65,58 58,64 58,72 L 42,72 C 42,64 35,58 35,48 Z" fill="#fef08a" stroke="#eab308" strokeWidth="3" />
          <rect x="42" y="72" width="16" height="12" fill="#94a3b8" rx="2" />
        </svg>
      );
    }
    if (s.includes('lighting_holder') || s.startsWith('holder_')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="32" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="50" cy="50" r="16" fill="#cbd5e1" stroke="#94a3b8" />
          <rect x="44" y="44" width="12" height="12" fill="#eab308" rx="1" />
        </svg>
      );
    }
    if (s.includes('misc_fixture') || s.startsWith('misc_') || s.startsWith('earth_') || s.startsWith('tool_') || s.startsWith('consumable_')) {
      return (
        <svg className="w-full h-full p-3" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="60" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="50" cy="50" r="8" fill="#3b82f6" />
        </svg>
      );
    }

    // Final Backup Fallback
    return (
      <svg className="w-full h-full p-4" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="25" y="25" width="50" height="50" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <text x="50" y="56" textAnchor="middle" fill="#64748b" fontSize="16">📦</text>
      </svg>
    );
  };

  return (
    <div className={className}>
      {renderSvg()}
    </div>
  );
};

// Dynamic visual mapper between PostgreSQL database image slugs and prototype visual SVG types
const getVisualType = (slug) => {
  return slug || 'default';
};

// Fallback DETAILED_MATERIALS_DB array if local database is offline
const DETAILED_MATERIALS_FALLBACK = [
  { id: 1, stage_tag: "piping", name_en: "3/4 Inch PVC Pipe", name_te: "3/4 ఇంచ్ PVC పైప్", sub_category_en: "Pipes & Conduits", sub_category_te: "పైపులు & కండ్యూట్స్", image_slug: "conduit_pipe", unit_metric: "pcs", brands: ["Sudhakar", "Supreme", "Local Heavy"] },
  { id: 2, stage_tag: "piping", name_en: "Vanka Bend (90° Elbow)", name_te: "వంక బెండ్ (ఎల్బో)", sub_category_en: "Pipe Fittings", sub_category_te: "పైప్ ఫిッティングస్", image_slug: "vanka_bend", unit_metric: "pcs", brands: ["Sudhakar", "Supreme", "Local Heavy"] },
  { id: 3, stage_tag: "piping", name_en: "Sadilu (Pipe Clip U)", name_te: "శాడిల్స్ (పైప్ క్లిప్స్)", sub_category_en: "Pipe Fittings", sub_category_te: "పైప్ ఫిッティングస్", image_slug: "sadilu_clips", unit_metric: "packets", brands: ["Local Standard", "Steel Heavy"] },
  { id: 4, stage_tag: "wiring", name_en: "1.0 sq.mm Red Wire Coil", name_te: "1.0 sq.mm ఎరుపు వైర్ కాయిల్", sub_category_en: "Wires & Cables", sub_category_te: "వైర్లు & కేబుల్స్", image_slug: "wire_coil_red", unit_metric: "coils", brands: ["Finolex", "Polycab", "RR Kabel"] },
  { id: 5, stage_tag: "wiring", name_en: "2.5 sq.mm Green Wire Coil", name_te: "2.5 sq.mm ఆకుపచ్చ వైర్ కాయిల్", sub_category_en: "Wires & Cables", sub_category_te: "వైర్లు & కేబుల్స్", image_slug: "wire_coil_yellow", unit_metric: "coils", brands: ["Finolex", "Polycab", "RR Kabel"] },
  { id: 6, stage_tag: "fixtures", name_en: "1-Way Modular Switch", name_te: "1-వే మోడ్యులర్ స్విచ్", sub_category_en: "Switches & Sockets", sub_category_te: "స్విచ్‌లు & సాకెట్లు", image_slug: "modular_switch", unit_metric: "pcs", brands: ["Anchor Roma", "GM", "Legrand"] },
  { id: 7, stage_tag: "fixtures", name_en: "6A 3-Pin Socket", name_te: "6A 3-పిన్ సాకెట్", sub_category_en: "Switches & Sockets", sub_category_te: "స్విచ్‌లు & సాకెట్లు", image_slug: "modular_socket", unit_metric: "pcs", brands: ["Anchor Roma", "GM", "Legrand"] },
  { id: 8, stage_tag: "fixtures", name_en: "8-Way Metal DB Box", name_te: "8-వే మెటల్ DB బాక్స్", sub_category_en: "Distribution Boards", sub_category_te: "పంపిణీ బోర్డులు", image_slug: "metal_box", unit_metric: "pcs", brands: ["Legrand", "Havells", "Local"] }
];

const MODULAR_KITS = [
  {
    id: "kit-1",
    nameEN: "Standard 1 Room Piping Kit",
    nameTE: "ఒక గదికి సరిపడా పైపింగ్ కిట్",
    descEN: "Loads Pipes, Vanka Bends and Sadilu Clips instantly",
    descTE: "పైపులు, వంక బెండ్లు మరియు క్లిప్లు ఒకేసారి జోడిస్తుంది",
    items: [
      { materialId: 1, brand: "Sudhakar", qty: 15 },
      { materialId: 2, brand: "Sudhakar", qty: 12 },
      { materialId: 3, brand: "Local Standard", qty: 2 }
    ]
  },
  {
    id: "kit-2",
    nameEN: "Standard Board Assembly Switch Kit",
    nameTE: "మోడ్యులర్ స్విచ్ బోర్డు సామాగ్రి కిట్",
    descEN: "Loads Switches, Sockets & Metal Box",
    descTE: "స్విచ్‌లు, సాకెట్లు మరియు మెటల్ బాక్స్ ఒకేసారి జోడిస్తుంది",
    items: [
      { materialId: 6, brand: "Anchor Roma", qty: 8 },
      { materialId: 7, brand: "Anchor Roma", qty: 2 },
      { materialId: 8, brand: "Local Heavy", qty: 1 }
    ]
  }
];

const structuralStages = [
  { id: 'all', en: 'All Materials', te: 'అన్ని మెటీరియల్స్' },
  { id: 'stage_1_slap', en: '1. Slap Casting', te: '1. స్లాబ్ పైపింగ్' },
  { id: 'stage_2_wall', en: '2. Wall Piping/Boxes', te: '2. వాల్ కటింగ్ & బాక్సులు' },
  { id: 'stage_3_wiring', en: '3. Wire Pulling', te: '3. వైరింగ్ & DB బోర్డులు' },
  { id: 'stage_4_finishing', en: '4. Finishing Trims', te: '4. ఫినిషింగ్ ఫిట్టింగ్స్' }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home' | 'materials' | 'cart' | 'list-preview' | 'history'
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to Dark Mode as starting theme
  const [lang, setLang] = useState('en'); // 'en' | 'te'
  const [cart, setCart] = useState([]); // Array of { materialId, brand, qty }
  const [history, setHistory] = useState([]); // Array of { id, name, date, items: [...] }

  // Database active items
  const [materials, setMaterials] = useState([]);
  const [dbOnline, setDbOnline] = useState(false);
  const [loading, setLoading] = useState(true);

  // Filtering & Search
  const [activeStage, setActiveStage] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Dynamic Overlays
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [activePronunciation, setActivePronunciation] = useState(null);

  // Voice & scanner simulations
  const [voiceActive, setVoiceActive] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStep, setCameraStep] = useState('idle');

  // Load static history & cart cache
  useEffect(() => {
    const cachedHistory = localStorage.getItem('elec_worker_history');
    if (cachedHistory) {
      try {
        const parsed = JSON.parse(cachedHistory);
        if (Array.isArray(parsed)) {
          const formatted = parsed.map(p => ({
            ...p,
            project_name: p.project_name || p.name,
            created_at: p.created_at || new Date().toISOString(),
            cart_payload: p.cart_payload || p.items || []
          }));
          setHistory(formatted);
        }
      } catch (err) { }
    }
    const cachedCart = localStorage.getItem('elec_worker_cart');
    if (cachedCart) {
      try {
        setCart(JSON.parse(cachedCart));
      } catch (e) { }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('elec_worker_cart', JSON.stringify(cart));
  }, [cart]);

  const t = (key) => {
    return TRANSLATIONS[lang][key] || key;
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 2500);
  };

  // Live materials fetch from local FastAPI /api/materials
  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        setLoading(true);
        const res = await fetch('http://localhost:8000/api/materials');
        if (!res.ok) throw new Error('Backend materials API response error.');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setMaterials(data);
          setDbOnline(true);
        } else {
          throw new Error('Database contains empty items.');
        }
      } catch (err) {
        console.warn('API Fetch failed. Using cache fallback:', err);
        setMaterials(DETAILED_MATERIALS_FALLBACK);
        setDbOnline(false);
      } finally {
        setLoading(false);
      }
    };
    fetchMaterials();
  }, []);

  // 1. Live state listener function to fetch history records from your server
  const loadSavedProjects = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/projects');
      if (response.ok) {
        const liveData = await response.json();
        // Syncs live database records directly with your React history UI state loop!
        const formattedData = liveData.map(p => ({
          id: p.id,
          name: p.project_name,
          project_name: p.project_name,
          created_at: p.created_at,
          date: p.created_at ? new Date(p.created_at).toLocaleDateString(lang === 'en' ? 'en-US' : 'te-IN', {
            year: 'numeric', month: 'short', day: 'numeric'
          }) : 'Unknown Date',
          cart_payload: p.cart_payload,
          items: p.cart_payload?.items || p.cart_payload || []
        }));
        setHistory(formattedData);
      } else {
        console.warn("Backend history error instance, falling back securely to local storage cache.");
        const localBackup = JSON.parse(localStorage.getItem('elec_worker_history') || '[]');
        const formattedBackup = localBackup.map(p => ({
          ...p,
          project_name: p.project_name || p.name,
          created_at: p.created_at || new Date().toISOString(),
          cart_payload: p.cart_payload || p.items || []
        }));
        setHistory(formattedBackup);
      }
    } catch (error) {
      console.error("Network interface offline while gathering history metrics:", error);
      const localBackup = JSON.parse(localStorage.getItem('elec_worker_history') || '[]');
      const formattedBackup = localBackup.map(p => ({
        ...p,
        project_name: p.project_name || p.name,
        created_at: p.created_at || new Date().toISOString(),
        cart_payload: p.cart_payload || p.items || []
      }));
      setHistory(formattedBackup);
    }
  };

  // 2. Active delete function triggered when clicking the trash icon in history view
  const deleteProjectLogEntry = async (projectId) => {
    try {
      const response = await fetch(`http://localhost:8000/api/projects/${projectId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        triggerToast(lang === 'en' ? "Project record cleared!" : "ప్రాజెక్ట్ రికార్డ్ తొలగించబడింది!");
        loadSavedProjects(); // Refresh the list from the database instantly
      } else {
        // Fallback local operation sequence
        const updatedHistory = history.filter(p => p.id !== projectId);
        setHistory(updatedHistory);
        localStorage.setItem('elec_worker_history', JSON.stringify(updatedHistory));
      }
    } catch (err) {
      console.error("Purging action intercepted or offline, clearing local layer instead:", err);
      const updatedHistory = history.filter(p => p.id !== projectId);
      setHistory(updatedHistory);
      localStorage.setItem('elec_worker_history', JSON.stringify(updatedHistory));
    }
  };

  const handleDeleteProject = (projectId) => {
    deleteProjectLogEntry(projectId);
  };

  // Automatically load project history whenever the user toggles into the history panel view screen
  useEffect(() => {
    if (currentScreen === 'history') {
      loadSavedProjects();
    }
  }, [currentScreen]);

  // Web Speech TTS voice output
  const playSpeechPronunciation = (material, e) => {
    if (e) e.stopPropagation();
    if (!material) return;

    // FIXED: Read data from the live database keys instead of prototype variables
    const speakText = lang === 'en' ? material.name_en : material.name_te;
    const utteranceLanguage = lang === 'en' ? 'en-IN' : 'te-IN'; // Using Indian English/Telugu accents

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Reset any stuck speech queues
      const utterance = new SpeechSynthesisUtterance(speakText);
      utterance.lang = utteranceLanguage;
      utterance.rate = 0.80; // Slower speed so site workers can understand perfectly

      setActivePronunciation(material.id);
      utterance.onend = () => setActivePronunciation(null);
      utterance.onerror = () => setActivePronunciation(null);

      window.speechSynthesis.speak(utterance);
    } else {
      alert(speakText);
    }
  };

  // Speak notification speech general
  const speakGeneral = (textEn, textTe) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const speakText = lang === 'en' ? textEn : textTe;
      const utterance = new SpeechSynthesisUtterance(speakText);
      utterance.lang = lang === 'en' ? 'en-IN' : 'te-IN';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Direct mapping brand/quantity add to PostgreSQL scheme compatible cart array
  const handleAddOrUpdateCart = (material, brand, qtyInput, color, length) => {
    if (!material) return;
    const isWire = material.image_slug && material.image_slug.startsWith('wire_');
    const existingIndex = cart.findIndex(
      (item) => 
        item.materialId === material.id && 
        item.brand === brand &&
        (!isWire || (item.color === color && item.length === length))
    );

    const matName = lang === 'en' ? (material.name_en || material.nameEN) : (material.name_te || material.nameTE);

    if (qtyInput <= 0) {
      if (existingIndex > -1) {
        const updated = [...cart];
        updated.splice(existingIndex, 1);
        setCart(updated);
        triggerToast(`${matName} removed.`);
      }
      return;
    }

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].qty = qtyInput;
      if (isWire) {
        updated[existingIndex].color = color || 'Red';
        updated[existingIndex].length = length || '90m';
      }
      setCart(updated);
    } else {
      const newItem = { materialId: material.id, brand, qty: qtyInput };
      if (isWire) {
        newItem.color = color || 'Red';
        newItem.length = length || '90m';
      }
      setCart([...cart, newItem]);
      playSpeechPronunciation(material);
      triggerToast(`+${qtyInput} ${matName}`);
    }
  };

  const handleRemoveFromCart = (materialId, brand, color, length) => {
    const updated = cart.filter(
      item => 
        !(item.materialId === materialId && 
          item.brand === brand && 
          (!color || (item.color === color && item.length === length)))
    );
    setCart(updated);
    triggerToast("Removed item.");
  };

  // Find dynamic item reference across DB entries
  const findActiveMaterial = (id) => {
    let found = materials.find(m => m.id === id || String(m.id) === String(id));
    if (found) return found;

    // Hardcoded mapping table matching static visual slugs or types
    const mappedIds = {
      'm-1': 4,
      'm-2': 5,
      'm-3': 5,
      'm-4': 6,
      'm-5': 7,
      'm-6': 8,
      'm-7': 1,
      'm-8': 2,
      'm-9': 3,
      'm-10': 8,
      'm-11': 8,
      'm-12': 5,
      'm-13': 3
    };

    const targetDbId = mappedIds[id];
    if (targetDbId) {
      found = materials.find(m => m.id === targetDbId || String(m.id) === String(targetDbId));
    }
    return found || materials[0];
  };

  const loadPresetTemplate = (template) => {
    let updatedCart = [...cart];
    template.items.forEach((item) => {
      const mat = findActiveMaterial(item.materialId);
      if (!mat) return;

      const existingIdx = updatedCart.findIndex(
        (c) => c.materialId === mat.id && c.brand === item.brand
      );
      if (existingIdx > -1) {
        updatedCart[existingIdx].qty += item.qty;
      } else {
        updatedCart.push({ materialId: mat.id, brand: item.brand, qty: item.qty });
      }
    });
    setCart(updatedCart);
    triggerToast(t('voiceSuccess'));
    speakGeneral("Package kit added to loadlist.", "ప్యాకేజీ కిట్ లిస్ట్‌కు చేర్చబడింది.");
  };

  // Filter stage tag mapper
  const itemsFiltered = useMemo(() => {
    return materials.filter((material) => {
      // 1. Keep your high-performance global text search filter running perfectly
      const nameEn = (material.name_en || material.nameEN || '');
      const nameTe = (material.name_te || material.nameTE || '');
      const subCatEn = (material.sub_category_en || material.sub_category_te || '');
      const matchesSearch = lang === 'en' 
        ? nameEn.toLowerCase().includes(searchQuery.toLowerCase()) || subCatEn.toLowerCase().includes(searchQuery.toLowerCase())
        : nameTe.toLowerCase().includes(searchQuery.toLowerCase()) || subCatEn.toLowerCase().includes(searchQuery.toLowerCase());
        
      if (!matchesSearch) return false;
      
      // 2. If 'All' tab is selected, render everything out instantly
      if (activeStage === 'all') return true;

      // 3. SECURE ARRAY LOOKUP: Check if the current selected stage is inside the DB tag array
      // Defensive check: handle both arrays or fallback string splits gracefully
      let targetStages = [activeStage];
      if (activeStage === 'stage_1_slap') targetStages.push('piping');
      if (activeStage === 'stage_2_wall') targetStages.push('boxes', 'box');
      if (activeStage === 'stage_3_wiring') targetStages.push('wiring');
      if (activeStage === 'stage_4_finishing') targetStages.push('fixtures', 'finishing');

      const stageTag = material.stage_tag || material.stage;
      if (Array.isArray(stageTag)) {
        return stageTag.some(tag => targetStages.includes(tag));
      } else if (typeof stageTag === 'string') {
        return targetStages.includes(stageTag);
      }
      
      return false;
    });
  }, [materials, searchQuery, activeStage, lang]);

  // Sync to PostgreSQL DB AND browser cache
  const handleSaveProject = async () => {
    if (!projectName.trim()) {
      triggerToast("Enter a valid name");
      return;
    }

    const newProject = {
      id: "proj_" + Date.now(),
      name: projectName,
      project_name: projectName,
      created_at: new Date().toISOString(),
      date: new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'te-IN', {
        year: 'numeric', month: 'short', day: 'numeric'
      }),
      cart_payload: [...cart],
      items: [...cart]
    };

    const updatedHistory = [newProject, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('elec_worker_history', JSON.stringify(updatedHistory));

    // Save to PostgreSQL via REST API
    try {
      const payload = {
        project_name: projectName,
        cart_payload: {
          items: cart.map(item => {
            const mat = findActiveMaterial(item.materialId);
            return {
              id: item.materialId,
              name_en: mat ? (mat.name_en || mat.nameEN) : 'Item',
              name_te: mat ? (mat.name_te || mat.nameTE) : 'సామాగ్రి',
              brand: item.brand,
              qty: item.qty,
              unit: mat ? (mat.unit_metric || mat.unit) : 'pcs'
            };
          }),
          total_distinct_items: cart.length,
          timestamp: new Date().toISOString()
        }
      };

      const res = await fetch('http://localhost:8000/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Database sync failed.');
      triggerToast("Saved to DB & Phone!");
      speakGeneral("Project saved to database.", "ప్రాజెక్ట్ డేటాబేస్‌లో సేవ్ చేయబడింది.");
    } catch (err) {
      console.warn("Failed to sync project to DB server:", err);
      triggerToast("Saved to phone history!");
      speakGeneral("Saved locally. Server offline.", "ఫోన్‌లో సేవ్ చేయబడింది. సర్వర్ ఆఫ్‌లైన్.");
    }

    setShowSaveModal(false);
    setProjectName('');
    setCart([]);
  };

  const deleteHistoryItem = (id, e) => {
    if (e) e.stopPropagation();
    deleteProjectLogEntry(id);
  };

  // Simulating Mouth Order Speak overlay input
  const runVoiceSimulation = () => {
    setVoiceActive(true);
    setVoiceMessage(t('voiceActive'));

    const timelines = [
      { text: lang === 'en' ? "Listening: 'Vanka bend'..." : "వినబడుతోంది: 'వంక బెండ్'...", delay: 1000 },
      { text: lang === 'en' ? "Added 15 Vanka Bends!" : "15 వంక బెండ్లు చేర్చబడ్డాయి!", delay: 2200 }
    ];

    timelines.forEach((step, index) => {
      setTimeout(() => {
        setVoiceMessage(step.text);
        if (index === timelines.length - 1) {
          const bendMaterial = materials.find(m => (m.name_en || '').toLowerCase().includes('bend') || m.id === 2);
          if (bendMaterial) {
            handleAddOrUpdateCart(bendMaterial, bendMaterial.brands[0] || "Sudhakar", 15);
          }
          setTimeout(() => {
            setVoiceActive(false);
          }, 1200);
        }
      }, step.delay);
    });
  };

  // Simulating Object Wall Scanner overlay input
  const runCameraSimulation = () => {
    setCameraActive(true);
    setCameraStep('scanning');

    setTimeout(() => {
      setCameraStep('done');
      const pipeMat = materials.find(m => (m.name_en || '').toLowerCase().includes('pipe') || m.id === 1);
      const bendMat = materials.find(m => (m.name_en || '').toLowerCase().includes('bend') || m.id === 2);

      if (pipeMat) handleAddOrUpdateCart(pipeMat, pipeMat.brands[0] || "Sudhakar", 15);
      if (bendMat) handleAddOrUpdateCart(bendMat, bendMat.brands[0] || "Sudhakar", 10);

      speakGeneral("Scanner found pipes and bends.", "స్కానర్ పైపులు మరియు బెండ్లను గుర్తించింది.");
    }, 2200);
  };

  const getCompiledListText = () => {
    let text = `📋 *${t('appName')}*\n`;
    text += `=========================\n\n`;

    cart.forEach((item, index) => {
      const mat = findActiveMaterial(item.materialId);
      if (mat) {
        const name = lang === 'en' ? (mat.name_en || mat.nameEN) : (mat.name_te || mat.nameTE);
        const unit = mat.unit_metric || mat.unit || 'pcs';
        text += `${index + 1}. *${name}*\n`;
        let details = `   Brand: ${item.brand}`;
        if (item.color) details += ` | Color: ${item.color}`;
        if (item.length) details += ` | Length: ${item.length}`;
        details += ` | Qty: ${item.qty} ${unit}\n\n`;
        text += details;
      }
    });

    text += `=========================\n`;
    text += `Made using Material Assistant App ⚡`;
    return text;
  };

  const shareViaWhatsApp = () => {
    const text = getCompiledListText();
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const copyToClipboard = () => {
    const text = getCompiledListText();
    const dummy = document.createElement("textarea");
    document.body.appendChild(dummy);
    dummy.value = text;
    dummy.select();
    document.execCommand("copy");
    document.body.removeChild(dummy);
    triggerToast(t('copySuccess'));
  };

  const downloadSlipFile = () => {
    const text = getCompiledListText();
    const element = document.createElement("a");
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Material_Slip_${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    triggerToast("Downloaded slip!");
  };

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 font-sans flex items-center justify-center p-0 sm:p-4 select-none ${isDarkMode ? 'theme-dark' : 'theme-light'}`}>

      {/* Device frame container */}
      <div className="w-full max-w-md bg-slate-900 h-screen sm:h-[860px] sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-800 relative">

        {/* Dynamic site notice toast system */}
        {toastMessage && (
          <div className="absolute top-16 left-4 right-4 bg-yellow-400 text-white font-black px-4 py-3 rounded-xl shadow-2xl z-50 text-center flex items-center justify-center space-x-2 border-2 border-yellow-300">
            <span className="text-xl">📢</span>
            <span className="text-xs uppercase">{toastMessage}</span>
          </div>
        )}

        {/* Top Header Controls with Language Toggle */}
        <header className="bg-slate-950 px-4 py-3.5 flex items-center justify-between border-b border-slate-800 sticky top-0 z-40 shadow-md">
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 bg-yellow-400 rounded-xl flex items-center justify-center shadow-lg shadow-yellow-400/25">
              <span className="text-white font-black text-lg">⚡</span>
            </div>
            <div>
              <span className="font-extrabold text-sm text-yellow-400 tracking-wide block leading-none">MATERIAL</span>
              <span className="text-[10px] text-slate-400 font-bold block mt-0.5">ASSISTANT PRO</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Database online status label */}
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${dbOnline ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/20' : 'bg-red-950/80 text-red-400 border-red-500/20'
              }`}>
              {dbOnline ? t('dbConnected') : t('dbDisconnected')}
            </span>

            {/* Easy Touch Theme Switcher */}
            <button
              onClick={() => {
                setIsDarkMode(!isDarkMode);
                triggerToast(!isDarkMode ? 'Theme: Dark Mode' : 'Theme: Light Mode');
                speakGeneral(
                  !isDarkMode ? "Switched to Dark Mode" : "Switched to Light Mode",
                  !isDarkMode ? "డార్క్ మోడ్‌కు మార్చబడింది" : "లైట్ మోడ్‌కు మార్చబడింది"
                );
              }}
              className="bg-slate-900 hover:bg-slate-800 text-xs text-slate-100 border border-slate-700 font-black p-2 rounded-xl transition-all flex items-center justify-center active:scale-95 shadow"
              title="Toggle theme"
            >
              <span className="text-sm">{isDarkMode ? '☀️' : '🌙'}</span>
            </button>

            {/* Massive Easy Touch Language Toggle */}
            <button
              onClick={() => {
                const nextLang = lang === 'en' ? 'te' : 'en';
                setLang(nextLang);
                triggerToast(nextLang === 'te' ? 'భాష: తెలుగు' : 'Language: English');
              }}
              className="bg-slate-900 hover:bg-slate-800 text-xs text-slate-100 border border-slate-700 font-black px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 active:scale-95 shadow"
            >
              <span className="text-sm">🌐</span>
              <span>{lang === 'en' ? 'తెలుగు' : 'ENG'}</span>
            </button>
          </div>
        </header>

        {/* Core Navigation Screen Panels */}
        <div className="flex-1 overflow-y-auto bg-slate-900 pb-20">

          {/* A. WORKER HOME VIEW */}
          {currentScreen === 'home' && (
            <div className="p-4 space-y-6 animate-fadeIn">

              {/* Massive Main Action Button - Easy for Workers */}
              <div className="bg-gradient-to-br from-yellow-400/10 to-orange-500/5 p-4 rounded-3xl border-2 border-yellow-400/30 shadow-xl text-center space-y-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-extrabold text-yellow-400">
                    {lang === 'en' ? "Create Material Slip" : "కొత్త మెటీరియల్ స్లిప్ చేయి"}
                  </h2>
                  <p className="text-xs text-slate-300 font-medium px-4">
                    {t('tagline')}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setActiveStage('all');
                    setCurrentScreen('materials');
                  }}
                  className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-black py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center space-x-3 text-base transition-transform active:scale-95"
                >
                  <span className="text-2xl">📸</span>
                  <span>{lang === 'en' ? "TAP TO CHOOSE IMAGES" : "బొమ్మలు చూసి సెలెక్ట్ చేయి"}</span>
                </button>
              </div>

              {/* Massive Voice Command Assistant Feature */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-black text-yellow-400 uppercase tracking-wider">
                    {lang === 'en' ? "Mouth Order Speak" : "నోటితో చెప్పి ఆర్డర్ చేయి"}
                  </h4>
                  <p className="text-[10px] text-slate-400">
                    {lang === 'en' ? "Tap mic & speak material names" : "మైక్ నొక్కి వస్తువుల పేర్లు చెప్పండి"}
                  </p>
                </div>
                <button
                  onClick={runVoiceSimulation}
                  className="w-12 h-12 bg-yellow-400 text-white rounded-full flex items-center justify-center font-black text-xl hover:scale-105 active:scale-90 transition-all shadow-lg shadow-yellow-400/10 animate-pulse"
                >
                  🎤
                </button>
              </div>

              {/* Instant Wall slots visual recognition scanner */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-black text-yellow-400 uppercase tracking-wider">
                    {lang === 'en' ? "Wall Layout Scanner" : "గోడ లేఅవుట్ స్కానర్"}
                  </h4>
                  <p className="text-[10px] text-slate-400">
                    {lang === 'en' ? "Simulate wall conduits blueprint scanner" : "గోడ బ్లూప్రింట్ కెమెరా స్కాన్ సిమ్యులేషన్"}
                  </p>
                </div>
                <button
                  onClick={runCameraSimulation}
                  className="w-12 h-12 bg-slate-900 border border-slate-700 hover:border-yellow-400 text-yellow-400 rounded-full flex items-center justify-center font-black text-xl hover:scale-105 active:scale-90 transition-all shadow"
                >
                  📷
                </button>
              </div>

              {/* Chronological Site Construction Stages */}
              <div className="space-y-3">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">
                  {lang === 'en' ? "Select Site Working Stage" : "పని జరిగే దశను సెలెక్ట్ చేయి"}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => { setActiveStage('stage_1_slap'); setCurrentScreen('materials'); }}
                    className="bg-slate-950 hover:bg-slate-850 p-4 rounded-2xl flex flex-col items-center justify-center border-2 border-slate-800 hover:border-yellow-400/40 text-center transition-all space-y-2 active:scale-95"
                  >
                    <span className="text-3xl">🛠️</span>
                    <span className="text-xs font-black">{lang === 'en' ? "1. Slap Casting" : "1. స్లాబ్ పైపింగ్"}</span>
                    <span className="text-[9px] text-slate-500 uppercase font-bold">{lang === 'en' ? "Pipes & Conduits" : "పైపులు, బెండ్లు"}</span>
                  </button>

                  <button
                    onClick={() => { setActiveStage('stage_2_wall'); setCurrentScreen('materials'); }}
                    className="bg-slate-950 hover:bg-slate-850 p-4 rounded-2xl flex flex-col items-center justify-center border-2 border-slate-800 hover:border-yellow-400/40 text-center transition-all space-y-2 active:scale-95"
                  >
                    <span className="text-3xl">🔲</span>
                    <span className="text-xs font-black">{lang === 'en' ? "2. Wall Piping/Boxes" : "2. వాల్ కటింగ్ & బాక్సులు"}</span>
                    <span className="text-[9px] text-slate-500 uppercase font-bold">{lang === 'en' ? "Metal GI Boxes" : "ఇనుప డబ్బాలు"}</span>
                  </button>

                  <button
                    onClick={() => { setActiveStage('stage_3_wiring'); setCurrentScreen('materials'); }}
                    className="bg-slate-950 hover:bg-slate-850 p-4 rounded-2xl flex flex-col items-center justify-center border-2 border-slate-800 hover:border-yellow-400/40 text-center transition-all space-y-2 active:scale-95"
                  >
                    <span className="text-3xl">🔌</span>
                    <span className="text-xs font-black">{lang === 'en' ? "3. Wire Pulling" : "3. వైరింగ్ & DB బోర్డులు"}</span>
                    <span className="text-[9px] text-slate-500 uppercase font-bold">{lang === 'en' ? "Wires & Tapes" : "వైర్లు, టేపులు"}</span>
                  </button>

                  <button
                    onClick={() => { setActiveStage('stage_4_finishing'); setCurrentScreen('materials'); }}
                    className="bg-slate-950 hover:bg-slate-850 p-4 rounded-2xl flex flex-col items-center justify-center border-2 border-slate-800 hover:border-yellow-400/40 text-center transition-all space-y-2 active:scale-95"
                  >
                    <span className="text-3xl">💡</span>
                    <span className="text-xs font-black">{lang === 'en' ? "4. Finishing Trims" : "4. ఫినిషింగ్ ఫిట్టింగ్స్"}</span>
                    <span className="text-[9px] text-slate-500 uppercase font-bold">{lang === 'en' ? "Switches, Bulbs" : "స్విచ్‌లు, లైట్లు"}</span>
                  </button>
                </div>
              </div>

              {/* Pre-packaged Instant Modular Room Bundles */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="border-b border-slate-800 pb-2">
                  <h3 className="text-xs font-black text-yellow-400 uppercase tracking-widest">
                    {lang === 'en' ? "One-Tap Packaged Kits" : "ఒక్క నొక్కుతో రూమ్ సామాగ్రి మొత్తం"}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {lang === 'en' ? "No manual selection needed. Click to load all items." : "విడివిడిగా కాకుండా ఒకేసారి ఒక గదికి సరిపడా సామాగ్రి లోడ్ చేయండి."}
                  </p>
                </div>
                <div className="space-y-3">
                  {MODULAR_KITS.map((kit) => (
                    <div
                      key={kit.id}
                      className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between"
                    >
                      <div className="min-w-0 pr-2">
                        <h4 className="text-xs font-black text-slate-100">
                          {lang === 'en' ? kit.nameEN : kit.nameTE}
                        </h4>
                        <p className="text-[10px] text-slate-400 truncate mt-1">
                          {lang === 'en' ? kit.descEN : kit.descTE}
                        </p>
                      </div>
                      <button
                        onClick={() => loadPresetTemplate(kit)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white font-black text-xs px-3 py-2 rounded-xl transition-all active:scale-95 shrink-0"
                      >
                        + ADD KIT
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Saved History Lists */}
              <div className="space-y-3">
                <div className="flex justify-between items-center px-1">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                    {t('recentProjects')}
                  </h3>
                  <button
                    onClick={() => setCurrentScreen('history')}
                    className="text-xs font-black text-yellow-400 hover:underline"
                  >
                    {lang === 'en' ? "Show All 📂" : "అన్నీ చూడండి 📂"}
                  </button>
                </div>

                {history.length === 0 ? (
                  <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-850 text-center text-slate-500 text-xs">
                    {lang === 'en' ? "No saved lists on your phone." : "ఫోన్‌లో ఎలాంటి పాత లిస్ట్‌లు లేవు."}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {history.slice(0, 2).map((proj) => (
                      <div
                        key={proj.id}
                        onClick={() => {
                          setCart(proj.items);
                          setCurrentScreen('cart');
                          triggerToast("Loaded site list!");
                        }}
                        className="bg-slate-950 hover:bg-slate-850 p-4 rounded-2xl border border-slate-800 flex justify-between items-center cursor-pointer transition-all active:scale-98"
                      >
                        <div>
                          <h4 className="font-extrabold text-slate-200 text-xs">{proj.name}</h4>
                          <span className="text-[10px] text-slate-500 font-mono block mt-1">{proj.date}</span>
                        </div>
                        <span className="bg-yellow-400 text-white font-black text-xs px-2.5 py-1.5 rounded-xl shadow-sm">
                          {proj.items.length} Items
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* B. CORE WORKER SCREEN: VISUAL SELECTOR (TAP IMAGES) */}
          {currentScreen === 'materials' && (
            <div className="animate-fadeIn flex flex-col h-full space-y-3">

              {/* Construction Stage Quick Toggles */}
              <div className="bg-slate-950 p-2 border-b border-slate-800 sticky top-12 z-30">
                <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none snap-x px-4 py-1">
                  {structuralStages.map((stage) => (
                    <button
                      key={stage.id}
                      onClick={() => {
                        setActiveStage(stage.id);
                      }}
                      className={`snap-center shrink-0 whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-black uppercase transition-all active:scale-95 ${activeStage === stage.id
                        ? 'bg-yellow-400 text-white shadow-lg'
                        : 'bg-slate-900 text-slate-300'
                        }`}
                    >
                      {lang === 'en' ? stage.en : stage.te}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Visual Grid Area */}
              <div className="px-3 pb-6 space-y-4">

                {/* Visual Search Box */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 pointer-events-none text-base">
                    🔍
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    className="w-full pl-10 pr-10 py-3 bg-slate-950 text-slate-100 rounded-xl border-2 border-slate-800 focus:outline-none focus:border-yellow-400 text-xs font-black"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-200 text-sm"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {loading ? (
                  <div className="p-12 text-center text-slate-500 text-xs font-black">
                    Loading database inventory...
                  </div>
                ) : itemsFiltered.length === 0 ? (
                  <div className="p-12 text-center text-slate-500 text-xs font-black">
                    No matching items found. Try another category!
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {itemsFiltered.map((mat) => {
                      const isWire = mat.image_slug && mat.image_slug.startsWith('wire_');
                      const itemInCart = cart.find(i => i.materialId === mat.id);
                      const isAdded = !!itemInCart;
                      const getDefaultForMat = (slug) => {
                        if (!slug) return 'Generic';
                        if (slug.startsWith('wire_')) return 'Finolex';
                        if (slug.startsWith('pipe_') || slug.includes('bend')) return 'Sudhakar';
                        if (slug.startsWith('tool_')) return 'Swastick';
                        return 'Goldmadel';
                      };
                      const activeBrand = itemInCart ? itemInCart.brand : getDefaultForMat(mat.image_slug || mat.visual || '');
                      const activeQty = itemInCart ? itemInCart.qty : 0;
                      const activeColor = (itemInCart && itemInCart.color) ? itemInCart.color : 'Red';
                      const activeLength = (itemInCart && itemInCart.length) ? itemInCart.length : '90m';
                      const isPronouncing = activePronunciation === mat.id;
                      const visualType = getVisualType(mat.image_slug || mat.visual);

                      return (
                        <div
                          key={mat.id}
                          className={`p-3 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-3 relative overflow-hidden ${isAdded
                            ? 'border-yellow-400 bg-yellow-400/5'
                            : isPronouncing
                              ? 'border-green-400 bg-green-400/5'
                              : 'border-slate-800 bg-slate-950'
                            }`}
                        >
                          {/* Visual representation of item */}
                          <div
                            onClick={() => handleAddOrUpdateCart(mat, activeBrand, activeQty || 1, activeColor, activeLength)}
                            className="bg-slate-900 rounded-xl p-2 flex items-center justify-center cursor-pointer min-h-[100px] border border-slate-800/50"
                          >
                            <MaterialVisual type={visualType} className="w-16 h-16 transform hover:scale-110 transition-transform" />
                          </div>

                          {/* Audio Voice Pronunciation Trigger Button */}
                          <button
                            onClick={(e) => playSpeechPronunciation(mat, e)}
                            className={`absolute top-2 right-2 w-10 h-10 rounded-full flex items-center justify-center border transition-all ${isPronouncing
                              ? 'bg-green-400 text-slate-950 border-green-300 animate-pulse'
                              : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                              }`}
                            title={t('speakTitle')}
                          >
                            <span className="text-lg">🔊</span>
                          </button>

                          {/* Product Label */}
                          <div className="px-1">
                            <h4 className="font-extrabold text-slate-100 text-xs leading-snug">
                              {lang === 'en' ? (mat.name_en || mat.nameEN) : (mat.name_te || mat.nameTE)}
                            </h4>
                            <span className="text-[9px] text-slate-400 font-black block mt-1 uppercase tracking-wide">
                              Unit: {mat.unit_metric || mat.unit || 'pcs'}
                            </span>
                          </div>

                          {/* Wire Variant Selection Panel Layer */}
                          {isWire && (
                            <div className="mt-2 grid grid-cols-2 gap-2 bg-slate-900 p-2 rounded-xl border border-slate-800 text-left">
                              <div className="text-left">
                                <label className="block text-[8px] font-black uppercase tracking-wider text-slate-400 mb-1 text-left">
                                  {lang === 'en' ? "Insulation Color" : "వైర్ కలర్"}
                                </label>
                                <select 
                                  value={activeColor} 
                                  onChange={(e) => handleAddOrUpdateCart(mat, activeBrand, activeQty, e.target.value, activeLength)}
                                  className="w-full bg-slate-950 text-slate-300 text-[10px] font-black rounded-lg p-1.5 border border-slate-800 focus:outline-none"
                                >
                                  <option value="Red">🔴 Red (ఫేస్)</option>
                                  <option value="Black">⚫ Black (న్యూట్రల్)</option>
                                  <option value="Green">🟢 Green (ఎర్త్)</option>
                                  <option value="Yellow">🟡 Yellow (ఇన్వర్టర్)</option>
                                  <option value="Grey">⚪ Grey (కంట్రోల్)</option>
                                </select>
                              </div>
                              
                              <div className="text-left">
                                <label className="block text-[8px] font-black uppercase tracking-wider text-slate-400 mb-1 text-left">
                                  {lang === 'en' ? "Bundle Size" : "బైండింగ్ పరిమాణం"}
                                </label>
                                <select 
                                  value={activeLength} 
                                  onChange={(e) => handleAddOrUpdateCart(mat, activeBrand, activeQty, activeColor, e.target.value)}
                                  className="w-full bg-slate-950 text-slate-300 text-[10px] font-black rounded-lg p-1.5 border border-slate-800 focus:outline-none"
                                >
                                  <option value="90m">📦 90 Meters Bindal</option>
                                  <option value="180m">📦 180 Meters Bindal</option>
                                </select>
                              </div>
                            </div>
                          )}

                          {/* Optimized Compact Action Container for Tight Grids */}
                          <div className="mt-3 pt-2.5 border-t border-slate-800 space-y-2 text-left">
                            
                            {/* 1. Brand Selector Dropdown: Clean, compact padding */}
                            <div className="relative text-left">
                              <select
                                value={activeBrand}
                                onChange={(e) => handleAddOrUpdateCart(mat, e.target.value, activeQty || 1, activeColor, activeLength)}
                                className="w-full bg-slate-900 text-[11px] font-bold rounded-lg px-2 py-1.5 border border-slate-800 text-slate-300 focus:outline-none focus:border-yellow-400 transition-colors duration-150 appearance-none cursor-pointer truncate pr-6 text-left"
                              >
                                {isWire ? (
                                  <>
                                    <option value="Finolex">Finolex</option>
                                    <option value="Polycab">Polycab</option>
                                    <option value="Havells">Havells</option>
                                    <option value="RR Kabel">RR Kabel</option>
                                  </>
                                ) : (mat.image_slug && (mat.image_slug.startsWith('pipe_') || mat.image_slug.includes('bend'))) ? (
                                  <>
                                    <option value="Sudhakar">Sudhakar</option>
                                    <option value="Supreme">Supreme</option>
                                  </>
                                ) : (mat.image_slug && mat.image_slug.startsWith('tool_')) ? (
                                  <>
                                    <option value="Swastick">Swastick</option>
                                    <option value="Tata">Tata</option>
                                  </>
                                ) : (
                                  <>
                                    <option value="Goldmadel">Goldmadel</option>
                                    <option value="Legrand">Legrand</option>
                                    <option value="Anchor">Anchor</option>
                                    <option value="Schneider">Schneider</option>
                                  </>
                                )}
                                <option value="Generic">Generic</option>
                              </select>
                              {/* Custom subtle dropdown arrow to save space over browser default icons */}
                              <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-slate-500 text-[9px]">
                                ▼
                              </div>
                            </div>

                            {/* 2. Ultra-Compact Step Counter: Row-aligned to maximize vertical breathing room */}
                            <div className="flex items-center justify-between gap-1 bg-slate-900 border border-slate-800/60 rounded-lg p-1 text-left">
                              {/* Unit Label on the Left */}
                              <span className="text-[10px] font-bold text-slate-500 pl-1 uppercase tracking-wider text-left">
                                {mat.unit_metric || mat.unit || 'Pcs'}
                              </span>

                              {/* Controls grouped closely on the right */}
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleAddOrUpdateCart(mat, activeBrand, activeQty - 1, activeColor, activeLength)}
                                  className="w-6 h-6 rounded-md bg-slate-950 hover:bg-yellow-400/20 text-slate-400 hover:text-yellow-400 font-extrabold text-xs flex items-center justify-center border border-slate-800/40 shadow-sm active:scale-95 transition-transform select-none"
                                >
                                  −
                                </button>

                                <input
                                  type="number"
                                  value={activeQty}
                                  onChange={(e) => handleAddOrUpdateCart(mat, activeBrand, Math.max(0, parseInt(e.target.value) || 0), activeColor, activeLength)}
                                  className="w-8 text-center text-xs font-black text-slate-100 bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                />

                                <button
                                  type="button"
                                  onClick={() => handleAddOrUpdateCart(mat, activeBrand, activeQty + 1, activeColor, activeLength)}
                                  className="w-6 h-6 rounded-md bg-slate-950 hover:bg-yellow-400/20 text-slate-400 hover:text-yellow-400 font-extrabold text-xs flex items-center justify-center border border-slate-800/40 shadow-sm active:scale-95 transition-transform select-none"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>
            </div>
          )}

          {/* C. WORKER CART / LOADLIST PREVIEW SCREEN */}
          {currentScreen === 'cart' && (
            <div className="p-4 space-y-4 animate-fadeIn">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h3 className="text-base font-black text-slate-100 flex items-center space-x-2">
                  <span>📋</span>
                  <span>{t('cartTitle')}</span>
                </h3>
                <span className="bg-yellow-400 text-white font-extrabold text-xs px-3 py-1 rounded-full shadow-sm">
                  {cart.length} Types
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-20 px-4 space-y-5">
                  <span className="text-6xl block">📭</span>
                  <p className="text-slate-400 text-xs font-black">
                    {t('emptyCart')}
                  </p>
                  <button
                    onClick={() => {
                      setActiveStage('all');
                      setCurrentScreen('materials');
                    }}
                    className="bg-yellow-400 text-white font-black px-6 py-3.5 rounded-2xl text-xs uppercase"
                  >
                    Open Image Selector
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-3 text-left">
                    {cart.map((item) => {
                      const mat = findActiveMaterial(item.materialId);
                      if (!mat) return null;
                      const visualType = getVisualType(mat.image_slug || mat.visual);
                      const key = item.color 
                        ? `${item.materialId}-${item.brand}-${item.color}-${item.length}`
                        : `${item.materialId}-${item.brand}`;

                      return (
                        <div
                          key={key}
                          className="bg-slate-950 p-3 rounded-2xl border-2 border-slate-800 flex items-center justify-between text-left"
                        >
                          <div className="flex items-center space-x-3 min-w-0 text-left">
                            {/* Visual Thumbnail */}
                            <div className="w-12 h-12 bg-slate-900 rounded-xl p-1 shrink-0 flex items-center justify-center border border-slate-800">
                              <MaterialVisual type={visualType} className="w-9 h-9" />
                            </div>
                            <div className="min-w-0 text-left">
                              <h4 className="font-extrabold text-slate-200 text-xs truncate">
                                {lang === 'en' ? (mat.name_en || mat.nameEN) : (mat.name_te || mat.nameTE)}
                              </h4>
                              <div className="flex flex-wrap gap-1.5 items-center mt-1.5 text-left">
                                {/* Brand Tag Capsule */}
                                <span className="inline-block bg-slate-800 text-slate-300 text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-700/40">
                                  🏷️ {item.brand}
                                </span>
                                
                                {/* If wire modifiers exist, expose them neatly side-by-side */}
                                {item.color && (
                                  <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                                    item.color === 'Red' ? 'bg-red-950/80 text-red-400 border-red-900/30' :
                                    item.color === 'Black' ? 'bg-slate-950 text-slate-400 border-slate-900' :
                                    item.color === 'Green' ? 'bg-green-950/80 text-green-400 border-green-900/30' :
                                    item.color === 'Yellow' ? 'bg-yellow-950/80 text-yellow-400 border-yellow-900/30' :
                                    'bg-slate-800 text-slate-300 border-slate-700/40'
                                  }`}>
                                    🎨 {item.color}
                                  </span>
                                )}
                                
                                {item.length && (
                                  <span className="inline-block bg-yellow-400/10 text-yellow-400 text-[10px] font-bold px-2 py-0.5 rounded-md border border-yellow-400/20">
                                    📦 {item.length}
                                  </span>
                                )}

                                <span className="text-[10px] text-slate-500 uppercase font-bold pl-1">
                                  {item.qty} {mat.unit_metric || mat.unit || 'pcs'}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3 shrink-0">
                            {/* Giant Target Buttons */}
                            <div className="flex items-center bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
                              <button
                                onClick={() => handleAddOrUpdateCart(mat, item.brand, item.qty - 1, item.color, item.length)}
                                className="px-3 py-2 text-base text-white bg-yellow-400 hover:bg-yellow-500 font-black transition-colors"
                              >
                                -
                              </button>
                              <span className="px-2.5 text-xs font-black text-slate-100 min-w-[18px] text-center">
                                {item.qty}
                              </span>
                              <button
                                onClick={() => handleAddOrUpdateCart(mat, item.brand, item.qty + 1, item.color, item.length)}
                                className="px-3 py-2 text-base text-white bg-yellow-400 hover:bg-yellow-500 font-black transition-colors"
                              >
                                +
                              </button>
                            </div>

                            <button
                              onClick={() => handleRemoveFromCart(item.materialId, item.brand, item.color, item.length)}
                              className="text-red-400 hover:text-red-300 p-2 text-lg font-black"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-2">
                    <div className="flex justify-between text-xs font-black">
                      <span className="text-slate-400">{t('totalItems')}</span>
                      <span className="text-yellow-400 font-mono text-sm">
                        {cart.reduce((acc, curr) => acc + curr.qty, 0)} Items
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      onClick={() => setShowSaveModal(true)}
                      className="bg-slate-850 hover:bg-slate-800 text-slate-200 font-black py-3.5 px-4 rounded-xl text-xs active:scale-95 transition-transform"
                    >
                      💾 {t('saveProject')}
                    </button>
                    <button
                      onClick={() => {
                        setCart([]);
                        triggerToast("Cleared loadlist!");
                      }}
                      className="bg-slate-950 hover:bg-slate-900 text-red-400 font-black py-3.5 px-4 rounded-xl text-xs border border-red-500/20 active:scale-95 transition-transform"
                    >
                      🗑️ {t('clearAll')}
                    </button>
                  </div>

                  <button
                    onClick={() => setCurrentScreen('list-preview')}
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-black py-4 px-4 rounded-2xl shadow-lg text-center text-xs flex items-center justify-center space-x-2 active:scale-95 transition-transform uppercase"
                  >
                    <span>📄</span>
                    <span>{t('generateList')}</span>
                  </button>
                </>
              )}
            </div>
          )}

          {/* D. GENERATED BILLING SLIP PREVIEW SCREEN */}
          {currentScreen === 'list-preview' && (
            <div className="p-4 space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-sm text-slate-100">📋 {lang === 'en' ? "Your Completed Slip" : "పూర్తయిన సామాగ్రి స్లిప్"}</h3>
                <button
                  onClick={() => setCurrentScreen('cart')}
                  className="text-xs text-yellow-400 font-black"
                >
                  ← {t('back')}
                </button>
              </div>

              {/* Classic Notebook Slip Visual */}
              <div className="bg-amber-50 text-slate-950 p-5 rounded-2xl shadow-xl border-t-8 border-yellow-400 font-mono text-xs relative overflow-hidden">
                <div className="text-center pb-3 border-b border-dashed border-slate-300">
                  <h2 className="font-black text-sm tracking-widest uppercase">MATERIAL LOAD LIST</h2>
                  <p className="text-[10px] text-slate-500 mt-1">Date: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="space-y-3 py-4 border-b border-dashed border-slate-300 text-[11px] font-bold text-left">
                  {cart.map((item, index) => {
                    const mat = findActiveMaterial(item.materialId);
                    if (!mat) return null;
                    return (
                      <div key={index} className="flex justify-between items-start text-left">
                        <div className="pr-2 text-left">
                          <span className="font-extrabold">{index + 1}. {lang === 'en' ? (mat.name_en || mat.nameEN) : (mat.name_te || mat.nameTE)}</span>
                          <div className="text-[10px] text-slate-500 pl-3">
                            Brand: {item.brand}
                            {item.color ? ` | Color: ${item.color}` : ''}
                            {item.length ? ` | Length: ${item.length}` : ''}
                          </div>
                        </div>
                        <span className="font-black whitespace-nowrap">{item.qty} {mat.unit_metric || mat.unit || 'pcs'}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 text-center text-[10px] text-slate-500 uppercase tracking-widest font-black">
                  Vidyut Sahayak Pro App
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={shareViaWhatsApp}
                  className="w-full bg-green-600 hover:bg-green-700 text-slate-100 font-extrabold py-4 px-4 rounded-2xl shadow-md flex items-center justify-center space-x-2 text-xs transition-colors active:scale-95 uppercase"
                >
                  <span>💬</span>
                  <span>{t('shareText')}</span>
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={copyToClipboard}
                    className="bg-slate-800 hover:bg-slate-750 text-slate-100 font-black py-3.5 px-3 rounded-xl text-xs active:scale-95 transition-all"
                  >
                    📋 Copy Text
                  </button>
                  <button
                    onClick={downloadSlipFile}
                    className="bg-slate-800 hover:bg-slate-750 text-slate-100 font-black py-3.5 px-3 rounded-xl text-xs active:scale-95 transition-all"
                  >
                    📥 {t('downloadSlip')}
                  </button>
                </div>

                <button
                  onClick={() => setCurrentScreen('home')}
                  className="w-full bg-slate-950 hover:bg-slate-900 text-slate-400 font-black py-3.5 px-4 rounded-xl text-xs text-center border border-slate-800"
                >
                  🏠 {t('backToHome')}
                </button>
              </div>

            </div>
          )}

          {/* E. COMPREHENSIVE SAVED SLIPS REGISTRY */}
          {currentScreen === 'history' && (
            <div className="max-w-md mx-auto p-4 space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b pb-2 mb-4">
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  📓 {lang === 'en' ? "Project Ledger Logs" : "ప్రాజెక్ట్ రికార్డులు"}
                </h2>
                <div className="flex items-center gap-2">
                  <span className="bg-slate-100 text-slate-600 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {history.length} {lang === 'en' ? "Saved" : "సేవ్ చేయబడినవి"}
                  </span>
                  <button
                    onClick={() => setCurrentScreen('home')}
                    className="text-xs text-yellow-400 font-black animate-pulse"
                  >
                    ← {t('back')}
                  </button>
                </div>
              </div>

              {history.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200 p-6 shadow-sm">
                  <div className="text-4xl mb-3">📋</div>
                  <p className="text-slate-500 font-medium">
                    {lang === 'en' ? "No active site logs found." : "సేవ్ చేసిన ప్రాజెక్ట్లు లేవు."}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {lang === 'en' ? "Build a loadlist and save it to see it here." : "మెటీరియల్స్ లిస్ట్ని సేవ్ చేస్తే ఇక్కడ కనిపిస్తుంది."}
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5 text-left">
                  {history.map((project) => {
                    // Parse items calculation safely regardless if stored as JSON string or object
                    const payload = typeof project.cart_payload === 'string' 
                      ? JSON.parse(project.cart_payload) 
                      : (project.cart_payload || []);
                    
                    const totalItemsCount = Array.isArray(payload) ? payload.length : Object.keys(payload).length;

                    return (
                      <div 
                        key={project.id} 
                        className="bg-white border-l-4 border-amber-500 rounded-xl p-4 shadow-sm relative hover:shadow-md transition-shadow duration-200 border border-slate-100"
                      >
                        {/* Purge Delete Action Control Button */}
                        <button 
                          onClick={() => handleDeleteProject(project.id)}
                          className="absolute top-4 right-4 text-slate-300 hover:text-red-500 bg-slate-50 hover:bg-red-50 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-200 text-sm"
                          title={lang === 'en' ? "Delete project" : "తొలగించు"}
                        >
                          🗑️
                        </button>

                        {/* Project Log Info */}
                        <div className="pr-6 text-left">
                          <h3 className="font-bold text-slate-800 text-base leading-tight">
                            {project.project_name}
                          </h3>
                          <p className="text-[11px] text-slate-400 font-medium mt-1.5 flex items-center gap-1">
                            📅 {new Date(project.created_at).toLocaleDateString(lang === 'en' ? 'en-IN' : 'te-IN')} 
                            • ⏱️ {new Date(project.created_at).toLocaleTimeString(lang === 'en' ? 'en-US' : 'en-IN', {hour: '2-digit', minute:'2-digit'})}
                          </p>
                        </div>

                        {/* Item Manifest Capsule Summary Tag */}
                        <div className="mt-3.5 flex items-center justify-between pt-3 border-t border-slate-50">
                          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                            <span className="inline-block bg-amber-50 text-amber-700 px-2 py-0.5 rounded text-[11px] font-bold">
                              {totalItemsCount} {totalItemsCount === 1 ? 'Item' : 'Items'}
                            </span>
                            <span className="text-slate-400 text-[11px]">
                              {lang === 'en' ? "cataloged for deployment" : "లిస్ట్లో ఉన్నాయి"}
                            </span>
                          </div>
                          
                          <button 
                            onClick={() => {
                              // Advanced bonus: option to load this historical payload back into active cart session
                              setCart(Array.isArray(payload) ? payload : Object.values(payload));
                              setCurrentScreen('cart');
                              triggerToast(lang === 'en' ? "Loaded back to active cart!" : "కార్ట్లోకి లోడ్ చేయబడింది!");
                            }}
                            className="text-xs text-amber-600 hover:text-amber-700 font-semibold flex items-center gap-0.5"
                          >
                            {lang === 'en' ? "View/Edit" : "చూడండి"} →
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Dynamic Speech Assistant Interface Simulation Overlay */}
        {voiceActive && (
          <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col justify-center items-center p-6 z-50 animate-fadeIn">
            <div className="w-24 h-24 bg-yellow-400/10 border-4 border-yellow-400 rounded-full flex items-center justify-center animate-pulse mb-6">
              <span className="text-4xl animate-bounce">🎙️</span>
            </div>
            <h3 className="text-base font-black text-yellow-400">{t('voicePrompt')}</h3>
            <p className="text-xs text-slate-100 mt-3 text-center max-w-[250px] leading-relaxed font-bold bg-slate-900 px-4 py-3 rounded-xl border border-slate-800">
              {voiceMessage}
            </p>
            <button
              onClick={() => setVoiceActive(false)}
              className="mt-8 bg-slate-800 hover:bg-slate-750 text-slate-300 px-6 py-3 rounded-xl text-xs font-black"
            >
              {t('cancel')}
            </button>
          </div>
        )}

        {/* Dynamic Object Scanner Simulation Overlay */}
        {cameraActive && (
          <div className="absolute inset-0 bg-slate-950/95 flex flex-col justify-between p-4 z-50 animate-fadeIn font-mono text-xs">
            <div className="flex justify-between items-center text-slate-500 text-[10px] font-bold">
              <span>WORKER IMAGE SCANNER v2.0</span>
              <button
                onClick={() => setCameraActive(false)}
                className="text-xs text-red-400 hover:text-red-300 font-bold px-2.5 py-1.5"
              >
                ✕ CLOSE
              </button>
            </div>

            <div className="my-4 flex-1 border-4 border-dashed border-yellow-400 rounded-2xl relative overflow-hidden flex flex-col justify-center items-center bg-slate-900">
              {cameraStep === 'scanning' && (
                <div className="absolute left-0 right-0 h-1.5 bg-yellow-400 shadow-[0_0_15px_#facc15] animate-scanline z-10"></div>
              )}

              {cameraStep === 'scanning' ? (
                <div className="text-center space-y-3 z-20">
                  <div className="text-4xl animate-spin text-yellow-400">⚙️</div>
                  <div className="text-yellow-400 font-black uppercase tracking-widest text-[11px]">
                    {t('cameraAnalyzing')}
                  </div>
                  <div className="text-[10px] text-slate-400 max-w-[200px] mx-auto leading-relaxed font-sans">
                    Analyzing wall conduits & box fittings visually...
                  </div>
                </div>
              ) : (
                <div className="text-center p-5 space-y-4 font-sans">
                  <span className="text-5xl block animate-bounce">✅</span>
                  <div className="text-green-400 font-black uppercase tracking-wider text-xs">
                    {t('cameraSuccess')}
                  </div>
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 max-w-[240px] mx-auto text-[10px] text-left space-y-1.5 text-slate-300 font-bold">
                    <div>• Found ¾ Inch Pipe x15</div>
                    <div>• Found Vanka Bend (Elbow) x10</div>
                  </div>
                  <button
                    onClick={() => {
                      setCameraActive(false);
                      setCurrentScreen('cart');
                    }}
                    className="bg-yellow-400 text-white font-black px-5 py-3 rounded-xl uppercase tracking-wider text-xs shadow-lg"
                  >
                    Review Scanned Cart
                  </button>
                </div>
              )}
            </div>

            <div className="text-center text-[10px] text-slate-500 font-sans font-bold">
              Point camera at wall or drawing sheet to run instant recognition.
            </div>
          </div>
        )}

        {/* Sticky Mobile Overlay Action Modal for Saving Project */}
        {showSaveModal && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-slate-900 border-2 border-slate-800 rounded-3xl w-full max-w-sm p-5 space-y-4">
              <h3 className="text-sm font-black text-yellow-400 flex items-center space-x-1.5">
                <span>💾</span>
                <span>{t('saveProject')}</span>
              </h3>

              <div className="space-y-3 font-sans">
                <div>
                  <label className="block text-[10px] text-slate-400 font-black mb-1.5 uppercase">
                    {t('projectName')}
                  </label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder={t('enterProjectName')}
                    className="w-full bg-slate-950 border-2 border-slate-800 rounded-xl px-3.5 py-3 text-xs text-slate-100 focus:outline-none focus:border-yellow-400 font-bold"
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-1">
                <button
                  onClick={() => setShowSaveModal(false)}
                  className="flex-1 bg-slate-800 hover:bg-slate-750 text-slate-300 font-black py-3 rounded-xl text-xs"
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={handleSaveProject}
                  className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-white font-black py-3 rounded-xl text-xs"
                >
                  {t('save')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation Frame Bar */}
        <nav className="absolute bottom-0 left-0 right-0 bg-slate-950 border-t border-slate-900 px-2 py-2 flex items-center justify-between z-40">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center justify-center flex-1 py-1.5 rounded-xl transition-all ${currentScreen === 'home'
              ? 'bg-yellow-400 text-white shadow-md'
              : 'text-slate-500 hover:text-slate-300'
              }`}
          >
            <span className="text-xl">🏠</span>
            <span className="text-[10px] font-black mt-0.5">{lang === 'en' ? "Home" : "హోమ్"}</span>
          </button>

          <button
            onClick={() => {
              setActiveStage('all');
              setCurrentScreen('materials');
            }}
            className={`flex flex-col items-center justify-center flex-1 py-1.5 rounded-xl transition-all ${currentScreen === 'materials'
              ? 'bg-yellow-400 text-white shadow-md'
              : 'text-slate-500 hover:text-slate-300'
              }`}
          >
            <span className="text-xl">🖼️</span>
            <span className="text-[10px] font-black mt-0.5">{lang === 'en' ? "Images" : "బొమ్మలు"}</span>
          </button>

          <button
            onClick={() => setCurrentScreen('cart')}
            className={`flex flex-col items-center justify-center flex-1 py-1.5 rounded-xl transition-all relative ${currentScreen === 'cart' || currentScreen === 'list-preview'
              ? 'bg-yellow-400 text-white shadow-md'
              : 'text-slate-500 hover:text-slate-300'
              }`}
          >
            <span className="text-xl">🛒</span>
            {cart.length > 0 && (
              <span className={`absolute -top-1 right-5 font-black text-[9px] w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-slate-950 ${currentScreen === 'cart' || currentScreen === 'list-preview'
                ? 'bg-slate-100 text-yellow-400'
                : 'bg-yellow-400 text-white'
                }`}>
                {cart.length}
              </span>
            )}
            <span className="text-[10px] font-black mt-0.5">{lang === 'en' ? "Loadlist" : "లిస్ట్"}</span>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className={`flex flex-col items-center justify-center flex-1 py-1.5 rounded-xl transition-all ${currentScreen === 'history'
              ? 'bg-yellow-400 text-white shadow-md'
              : 'text-slate-500 hover:text-slate-300'
              }`}
          >
            <span className="text-xl">📂</span>
            <span className="text-[10px] font-black mt-0.5">{lang === 'en' ? "Saved" : "చరిత్ర"}</span>
          </button>
        </nav>

      </div>
    </div>
  );
}

// Global styles element containing animations
if (typeof document !== 'undefined') {
  const styleElement = document.createElement("style");
  styleElement.innerHTML = `
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.98); }
      to { opacity: 1; transform: scale(1); }
    }
    .animate-fadeIn {
      animation: fadeIn 0.18s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes scanline {
      0% { top: 0%; }
      50% { top: 100%; }
      100% { top: 0%; }
    }
    .animate-scanline {
      animation: scanline 2.2s linear infinite;
    }
    .scrollbar-none::-webkit-scrollbar {
      display: none;
    }
    .scrollbar-none {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `;
  document.head.appendChild(styleElement);
}
