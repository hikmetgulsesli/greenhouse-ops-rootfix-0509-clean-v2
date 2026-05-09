// AUTO-GENERATED from Stitch HTML — preserve visual intent, refine when needed
// Screen: Greenhouse Ops Data
// 
// AGENT INSTRUCTIONS:
// 1. Treat this as a design scaffold, not untouchable product code.
// 2. Preserve the Stitch visual intent, spacing, hierarchy, and controls.
// 3. Refactor className/layout when required to make local Vite/Tailwind/CSS render the design correctly.
// 4. Add useState/onClick/onChange handlers and replace placeholder data with props/state.

import { useState } from "react";

type ScreenCallback = {
  bivarianceHack(...args: unknown[]): void;
}["bivarianceHack"];

export interface GreenhouseOpsDataProps {
  onClose?: () => void;
  onBack?: () => void;
  onNavigate?: ScreenCallback;
  onAction?: ScreenCallback;
  state?: unknown;
}

export function GreenhouseOpsData(_props: GreenhouseOpsDataProps = {}) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="fixed left-0 top-0 h-screen w-64 flex flex-col p-md z-50 bg-surface-container-low border-r border-outline-variant hidden md:flex">
      <div className="mb-xl">
      <h1 className="font-h1 text-h1 font-black text-primary">BioControl</h1>
      <p className="font-label-md text-label-md text-on-surface-variant mt-xs">V2.4 Active</p>
      </div>
      <div className="flex-1 space-y-sm">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined">dashboard</span>
      <span className="font-label-md text-label-md">Overview</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined">assignment</span>
      <span className="font-label-md text-label-md">Task Board</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-primary bg-secondary-container rounded-lg font-bold hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined fill">precision_manufacturing</span>
      <span className="font-label-md text-label-md">Equipment</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined">history</span>
      <span className="font-label-md text-label-md">Maintenance Log</span>
      </a>
      </div>
      <div className="mt-auto space-y-sm">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined">settings</span>
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined">account_circle</span>
      <span className="font-label-md text-label-md">Profile</span>
      </a>
      </div>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 ml-0 md:ml-64 flex flex-col min-h-screen">
      {/* TopNavBar */}
      <header className="flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="flex items-center gap-md">
      <h2 className="font-h2 text-h2 text-primary tracking-tight md:hidden">BioControl Console</h2>
      <div className="relative hidden md:block">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
      <input className="bg-surface-container-high border border-outline-variant rounded-lg pl-10 pr-4 py-1.5 text-body-sm font-body-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none text-on-surface w-64 placeholder-on-surface-variant transition-colors" placeholder="Search equipment, logs..." type="text" />
      </div>
      </div>
      <div className="flex items-center gap-sm">
      <button className="p-2 rounded-full hover:bg-surface-variant transition-colors text-on-surface-variant cursor-pointer active:opacity-80">
      <span className="material-symbols-outlined">notifications</span>
      </button>
      <button className="p-2 rounded-full hover:bg-surface-variant transition-colors text-on-surface-variant cursor-pointer active:opacity-80 hidden sm:block">
      <span className="material-symbols-outlined">help</span>
      </button>
      <button className="p-2 rounded-full hover:bg-surface-variant transition-colors text-on-surface-variant cursor-pointer active:opacity-80 hidden sm:block">
      <span className="material-symbols-outlined">apps</span>
      </button>
      <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant overflow-hidden ml-2 cursor-pointer">
      <img alt="Operator Profile" className="w-full h-full object-cover" data-alt="A professional headshot of a confident male agricultural technology operator wearing a dark uniform polo shirt. The lighting is crisp and modern, highlighting a high-tech control room environment in the slightly blurred background. The color palette features deep blues, dark slates, and subtle glowing cyan accents, reflecting a utilitarian, precise corporate aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwXdQtImhAp8P4Z_KEfxnbPfoO3FiqY41yX9nrJF9bF8XpVaoG4cPA5LMkiCDOEkMr2LqI3hMGdIYUk2v-jhkWPQHk3mjBTB5jT1nSuUe39GxCypqS337dsDvSFHgeNj0_T49HP9H8IZvYNj448QP1tKpct8DbmpJvEnRlO8ur1lFBPcFKDGXLTQ0j6ro6yXHENKiKqXC0reN1qDOn8TDff3mAlEYJ5ckGlIa9hOcVgN2e0SNAArGD8sq2eXv1Z6kmIE3lOvnc_ks" />
      </div>
      </div>
      </header>
      {/* Split Pane Layout */}
      <div className="flex-1 p-container-margin grid grid-cols-1 xl:grid-cols-12 gap-lg overflow-y-auto">
      {/* Left Pane: Configuration Forms */}
      <div className="xl:col-span-4 flex flex-col gap-lg">
      <div className="flex justify-between items-end mb-sm">
      <div>
      <h2 className="font-h1 text-h1 text-on-surface">Zone 4: Climate Config</h2>
      <p className="font-body-md text-body-md text-on-surface-variant">Manage environmental setpoints and schedules.</p>
      </div>
      <span className="bg-primary-container/20 text-primary px-2 py-1 rounded text-label-md font-label-md border border-primary/30">ONLINE</span>
      </div>
      {/* Card: Temperature Controls */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg overflow-hidden flex flex-col">
      <div className="p-md border-b border-[#334155] flex justify-between items-center bg-[#1E293B]">
      <div className="flex items-center gap-sm">
      <span className="material-symbols-outlined text-tertiary">thermostat</span>
      <h3 className="font-h2 text-h2">Temperature Setpoints</h3>
      </div>
      <div className="flex items-center gap-xs">
      <span className="w-2 h-2 rounded-full bg-primary"></span>
      <span className="font-label-md text-label-md text-on-surface-variant">Auto</span>
      </div>
      </div>
      <div className="p-md space-y-md">
      <div className="grid grid-cols-2 gap-md">
      <div>
      <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">Daytime Target (°C)</label>
      <div className="relative">
      <input className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-sm py-2 text-mono-data font-mono-data text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" type="number" value="24.5" />
      </div>
      </div>
      <div>
      <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">Nighttime Target (°C)</label>
      <div className="relative">
      <input className="w-full bg-[#0F172A] border border-[#334155] rounded-lg px-sm py-2 text-mono-data font-mono-data text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" type="number" value="18.0" />
      </div>
      </div>
      </div>
      <div>
      <label className="block font-label-md text-label-md text-on-surface-variant mb-xs">Allowable Variance (±°C)</label>
      <input className="w-full accent-primary" max="5.0" min="0.5" step="0.1" type="range" value="1.5" />
      <div className="flex justify-between mt-xs font-mono-data text-mono-data text-on-surface-variant text-[10px]">
      <span>0.5°C</span>
      <span className="text-primary font-bold">1.5°C</span>
      <span>5.0°C</span>
      </div>
      </div>
      </div>
      </div>
      {/* Card: Irrigation Schedule */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg overflow-hidden flex flex-col">
      <div className="p-md border-b border-[#334155] flex justify-between items-center bg-[#1E293B]">
      <div className="flex items-center gap-sm">
      <span className="material-symbols-outlined text-secondary">water_drop</span>
      <h3 className="font-h2 text-h2">Irrigation Schedule</h3>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
      <input checked={true} className="sr-only peer" type="checkbox" value="" />
      <div className="w-9 h-5 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
      </label>
      </div>
      <div className="p-0">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-surface-container-high border-b border-[#334155]">
      <th className="font-label-md text-label-md text-on-surface-variant p-sm font-medium">Cycle</th>
      <th className="font-label-md text-label-md text-on-surface-variant p-sm font-medium">Start Time</th>
      <th className="font-label-md text-label-md text-on-surface-variant p-sm font-medium">Duration</th>
      <th className="font-label-md text-label-md text-on-surface-variant p-sm font-medium text-right">Actions</th>
      </tr>
      </thead>
      <tbody className="font-mono-data text-mono-data">
      <tr className="border-b border-[#334155] hover:bg-surface-variant/50 transition-colors">
      <td className="p-sm text-on-surface">Morning Soak</td>
      <td className="p-sm text-secondary">06:00</td>
      <td className="p-sm text-on-surface">15 min</td>
      <td className="p-sm text-right">
      <button className="text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-[18px]">edit</span></button>
      </td>
      </tr>
      <tr className="border-b border-[#334155] hover:bg-surface-variant/50 transition-colors">
      <td className="p-sm text-on-surface">Midday Mist</td>
      <td className="p-sm text-secondary">12:30</td>
      <td className="p-sm text-on-surface">5 min</td>
      <td className="p-sm text-right">
      <button className="text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-[18px]">edit</span></button>
      </td>
      </tr>
      <tr className="hover:bg-surface-variant/50 transition-colors">
      <td className="p-sm text-on-surface">Evening Drip</td>
      <td className="p-sm text-secondary">18:00</td>
      <td className="p-sm text-on-surface">10 min</td>
      <td className="p-sm text-right">
      <button className="text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined text-[18px]">edit</span></button>
      </td>
      </tr>
      </tbody>
      </table>
      <div className="p-sm border-t border-[#334155] bg-surface-container-lowest flex justify-center">
      <button className="flex items-center gap-xs text-primary font-label-md text-label-md hover:underline">
      <span className="material-symbols-outlined text-[16px]">add</span> Add Cycle
                                  </button>
      </div>
      </div>
      </div>
      {/* Action Buttons */}
      <div className="flex gap-md mt-sm">
      <button className="flex-1 bg-primary text-on-primary font-label-md text-label-md py-2 rounded-lg hover:bg-primary-fixed-dim transition-colors flex justify-center items-center gap-xs">
      <span className="material-symbols-outlined text-[18px]">save</span> Apply Changes
                          </button>
      <button className="flex-1 border border-[#334155] text-on-surface font-label-md text-label-md py-2 rounded-lg hover:bg-surface-variant transition-colors">
                              Discard
                          </button>
      </div>
      </div>
      {/* Right Pane: Telemetry & Visualization */}
      <div className="xl:col-span-8 flex flex-col gap-lg">
      {/* KPI Gauges (Bento style row) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
      {/* Gauge 1 */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg p-md flex flex-col justify-between relative overflow-hidden">
      <div className="flex justify-between items-start mb-sm">
      <span className="font-label-md text-label-md text-on-surface-variant">Current Temp</span>
      <span className="material-symbols-outlined text-primary text-[20px]">thermostat</span>
      </div>
      <div className="flex items-baseline gap-xs">
      <span className="font-display text-display text-on-surface">24.2</span>
      <span className="font-mono-data text-mono-data text-on-surface-variant">°C</span>
      </div>
      <div className="mt-xs flex items-center gap-xs">
      <span className="material-symbols-outlined text-[14px] text-tertiary">arrow_downward</span>
      <span className="font-body-sm text-body-sm text-tertiary">-0.3°C from target</span>
      </div>
      {/* Abstract decorative bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-[#0F172A]">
      <div className="h-full bg-primary w-[45%]"></div>
      </div>
      </div>
      {/* Gauge 2 */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg p-md flex flex-col justify-between relative overflow-hidden">
      <div className="flex justify-between items-start mb-sm">
      <span className="font-label-md text-label-md text-on-surface-variant">Humidity (VPD)</span>
      <span className="material-symbols-outlined text-secondary text-[20px]">humidity_mid</span>
      </div>
      <div className="flex items-baseline gap-xs">
      <span className="font-display text-display text-on-surface">68</span>
      <span className="font-mono-data text-mono-data text-on-surface-variant">%</span>
      </div>
      <div className="mt-xs flex items-center gap-xs">
      <span className="font-body-sm text-body-sm text-on-surface-variant">VPD: 1.1 kPa (Optimal)</span>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-[#0F172A]">
      <div className="h-full bg-secondary w-[68%]"></div>
      </div>
      </div>
      {/* Gauge 3 */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg p-md flex flex-col justify-between relative overflow-hidden">
      <div className="flex justify-between items-start mb-sm">
      <span className="font-label-md text-label-md text-on-surface-variant">Soil Moisture</span>
      <span className="material-symbols-outlined text-[#a3defe] text-[20px]">grass</span>
      </div>
      <div className="flex items-baseline gap-xs">
      <span className="font-display text-display text-on-surface">42</span>
      <span className="font-mono-data text-mono-data text-on-surface-variant">%</span>
      </div>
      <div className="mt-xs flex items-center gap-xs">
      <span className="material-symbols-outlined text-[14px] text-error">warning</span>
      <span className="font-body-sm text-body-sm text-error">Approaching dry threshold</span>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-[#0F172A]">
      <div className="h-full bg-error w-[42%]"></div>
      </div>
      </div>
      </div>
      {/* Main Chart Area */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg flex-1 flex flex-col min-h-[400px]">
      <div className="p-md border-b border-[#334155] flex justify-between items-center">
      <div>
      <h3 className="font-h2 text-h2 text-on-surface">24H Environmental Trend</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Zone 4 Aggregated Sensor Data</p>
      </div>
      <div className="flex bg-surface-container-high rounded p-[2px] border border-[#334155]">
      <button className="px-3 py-1 font-label-md text-label-md text-on-surface bg-[#1E293B] rounded shadow-sm">1D</button>
      <button className="px-3 py-1 font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors">1W</button>
      <button className="px-3 py-1 font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors">1M</button>
      </div>
      </div>
      <div className="flex-1 p-md relative flex items-center justify-center bg-gradient-to-b from-transparent to-surface-container-low/30">
      {/* Simulated Chart Area */}
      <div className="absolute inset-0 p-lg flex flex-col justify-between">
      {/* Grid lines */}
      <div className="w-full border-b border-[#334155]/50 border-dashed h-0"></div>
      <div className="w-full border-b border-[#334155]/50 border-dashed h-0"></div>
      <div className="w-full border-b border-[#334155]/50 border-dashed h-0"></div>
      <div className="w-full border-b border-[#334155]/50 border-dashed h-0"></div>
      {/* X Axis labels */}
      <div className="flex justify-between w-full font-mono-data text-mono-data text-on-surface-variant text-[10px] mt-2">
      <span>00:00</span>
      <span>04:00</span>
      <span>08:00</span>
      <span>12:00</span>
      <span>16:00</span>
      <span>20:00</span>
      <span>Now</span>
      </div>
      </div>
      {/* Abstract Line Representation using SVG */}
      <svg className="w-full h-[80%] absolute top-10" preserveAspectRatio="none" viewBox="0 0 1000 300">
      {/* Target Temp Line */}
      <path d="M 0 150 L 1000 150" fill="none" stroke="#434655" strokeDasharray="10 5" strokeWidth="2"></path>
      {/* Actual Temp Line */}
      <path className="drop-shadow-[0_0_8px_rgba(180,197,255,0.4)]" d="M 0 160 Q 100 180 200 140 T 400 120 T 600 160 T 800 130 T 1000 145" fill="none" stroke="#b4c5ff" strokeWidth="3"></path>
      {/* Humidity Line */}
      <path d="M 0 200 Q 150 250 300 210 T 500 240 T 700 190 T 900 220 T 1000 200" fill="none" opacity="0.6" stroke="#b9c7df" strokeWidth="2"></path>
      </svg>
      {/* Legend overlay */}
      <div className="absolute top-md right-md bg-[#1E293B]/90 border border-[#334155] rounded p-sm backdrop-blur-sm">
      <div className="flex items-center gap-sm mb-xs">
      <span className="w-3 h-1 bg-primary rounded-full"></span>
      <span className="font-label-md text-label-md text-on-surface">Temperature</span>
      </div>
      <div className="flex items-center gap-sm mb-xs">
      <span className="w-3 h-1 bg-secondary rounded-full"></span>
      <span className="font-label-md text-label-md text-on-surface">Humidity</span>
      </div>
      <div className="flex items-center gap-sm">
      <span className="w-3 h-0 border-b-2 border-dashed border-[#434655]"></span>
      <span className="font-label-md text-label-md text-on-surface-variant">Target Setpoint</span>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
