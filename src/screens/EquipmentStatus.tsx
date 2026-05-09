// AUTO-GENERATED from Stitch HTML — preserve visual intent, refine when needed
// Screen: Equipment Status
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

export interface EquipmentStatusProps {
  onClose?: () => void;
  onBack?: () => void;
  onNavigate?: ScreenCallback;
  onAction?: ScreenCallback;
  state?: unknown;
}

export function EquipmentStatus(_props: EquipmentStatusProps = {}) {
  return (
    <>
      {/* SideNavBar Component */}
      <aside className="fixed left-0 top-0 h-screen w-64 flex flex-col p-md z-50 bg-surface-container-low border-r border-outline-variant">
      {/* Header */}
      <div className="mb-xl flex items-center gap-md px-sm">
      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>biotech</span>
      </div>
      <div>
      <div className="font-h1 text-h1 font-black text-primary tracking-tight">BioControl</div>
      <div className="font-label-md text-label-md text-on-surface-variant">V2.4 Active</div>
      </div>
      </div>
      {/* Navigation Links */}
      <nav className="flex-1 flex flex-col gap-sm">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
      <span className="font-label-md text-label-md">Overview</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="assignment">assignment</span>
      <span className="font-label-md text-label-md">Task Board</span>
      </a>
      {/* Active Tab: Equipment */}
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-primary bg-secondary-container dark:bg-secondary-container font-bold scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="precision_manufacturing" style={{fontVariationSettings: "'FILL' 1"}}>precision_manufacturing</span>
      <span className="font-label-md text-label-md">Equipment</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="history">history</span>
      <span className="font-label-md text-label-md">Maintenance Log</span>
      </a>
      <div className="mt-auto flex flex-col gap-sm">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="settings">settings</span>
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="account_circle">account_circle</span>
      <span className="font-label-md text-label-md">Profile</span>
      </a>
      </div>
      </nav>
      </aside>
      {/* Main Content Area */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
      {/* TopNavBar Component */}
      <header className="flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="flex items-center w-1/3">
      <div className="relative w-full max-w-md">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
      <input className="w-full bg-surface-container-low border border-outline-variant rounded-lg pl-10 pr-4 py-2 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder-on-surface-variant" placeholder="Search parameters or equipment ID..." type="text" />
      </div>
      </div>
      <div className="font-h2 text-h2 text-primary tracking-tight absolute left-1/2 -translate-x-1/2">BioControl Console</div>
      <div className="flex items-center gap-md w-1/3 justify-end">
      <button className="p-2 text-on-surface-variant hover:bg-surface-variant transition-colors rounded-full cursor-pointer active:opacity-80 relative">
      <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
      <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
      </button>
      <button className="p-2 text-on-surface-variant hover:bg-surface-variant transition-colors rounded-full cursor-pointer active:opacity-80">
      <span className="material-symbols-outlined" data-icon="help">help</span>
      </button>
      <button className="p-2 text-on-surface-variant hover:bg-surface-variant transition-colors rounded-full cursor-pointer active:opacity-80">
      <span className="material-symbols-outlined" data-icon="apps">apps</span>
      </button>
      <div className="h-8 w-8 rounded-full bg-secondary-container border border-outline ml-sm overflow-hidden flex items-center justify-center cursor-pointer">
      <span className="material-symbols-outlined text-on-secondary-container text-lg">person</span>
      </div>
      </div>
      </header>
      {/* Page Canvas */}
      <main className="flex-1 p-container-margin md:p-xl flex flex-col gap-lg overflow-y-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-md">
      <div>
      <h1 className="font-display text-display text-on-surface mb-xs">Facility Equipment Matrix</h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant">Real-time systems health and operational status for all botanical zones.</p>
      </div>
      <div className="flex gap-md">
      <button className="flex items-center gap-sm px-md py-2 rounded-lg border border-outline-variant hover:bg-surface-container-highest transition-colors font-label-md text-label-md text-on-surface">
      <span className="material-symbols-outlined text-sm">download</span>
                              Export Log
                          </button>
      <button className="flex items-center gap-sm px-md py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-fixed transition-colors font-label-md text-label-md">
      <span className="material-symbols-outlined text-sm">add</span>
                              Log Maintenance
                          </button>
      </div>
      </div>
      {/* Bento Grid: Zone Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
      {/* Macro Status Card (Spans 4) */}
      <div className="md:col-span-4 bg-surface-container border border-outline-variant rounded-xl p-lg flex flex-col justify-between">
      <div className="flex justify-between items-start mb-xl">
      <div>
      <h2 className="font-h2 text-h2 text-on-surface">Overall Systems Health</h2>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Aggregated sensor data</p>
      </div>
      <div className="px-2 py-1 rounded bg-secondary-container border border-primary/20 flex items-center gap-1">
      <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
      <span className="font-label-md text-label-md text-primary">Stable</span>
      </div>
      </div>
      <div className="flex items-end gap-sm">
      <span className="font-display text-display text-primary leading-none" style={{fontSize: "56px"}}>94</span>
      <span className="font-h2 text-h2 text-on-surface-variant pb-1">%</span>
      </div>
      <div className="mt-lg w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
      <div className="bg-primary h-full w-[94%]"></div>
      </div>
      </div>
      {/* Zone Alpha Telemetry (Spans 4) */}
      <div className="md:col-span-4 bg-surface-container border border-outline-variant rounded-xl p-lg">
      <div className="flex justify-between items-center border-b border-outline-variant pb-sm mb-md">
      <h3 className="font-h2 text-h2 text-on-surface flex items-center gap-sm">
      <span className="material-symbols-outlined text-secondary">water_drop</span>
                                  Hydroponics Array Alpha
                              </h3>
      </div>
      <div className="grid grid-cols-2 gap-sm">
      <div className="bg-surface-container-lowest p-md rounded-lg border border-surface-variant">
      <div className="font-label-md text-label-md text-on-surface-variant mb-1">pH Level</div>
      <div className="font-mono-data text-mono-data text-on-surface text-lg">5.8 <span className="text-xs text-primary ml-1">↓</span></div>
      </div>
      <div className="bg-surface-container-lowest p-md rounded-lg border border-surface-variant">
      <div className="font-label-md text-label-md text-on-surface-variant mb-1">EC (mS/cm)</div>
      <div className="font-mono-data text-mono-data text-on-surface text-lg">2.1 <span className="text-xs text-on-surface-variant ml-1">—</span></div>
      </div>
      <div className="bg-surface-container-lowest p-md rounded-lg border border-surface-variant">
      <div className="font-label-md text-label-md text-on-surface-variant mb-1">Water Temp</div>
      <div className="font-mono-data text-mono-data text-on-surface text-lg">68°F</div>
      </div>
      <div className="bg-surface-container-lowest p-md rounded-lg border border-surface-variant border-l-2 border-l-tertiary">
      <div className="font-label-md text-label-md text-tertiary mb-1">Flow Rate</div>
      <div className="font-mono-data text-mono-data text-on-surface text-lg">112 <span className="text-xs text-on-surface-variant">GPH</span></div>
      </div>
      </div>
      </div>
      {/* Zone Beta Telemetry (Spans 4) */}
      <div className="md:col-span-4 bg-surface-container border border-outline-variant rounded-xl p-lg">
      <div className="flex justify-between items-center border-b border-outline-variant pb-sm mb-md">
      <h3 className="font-h2 text-h2 text-on-surface flex items-center gap-sm">
      <span className="material-symbols-outlined text-secondary">wb_sunny</span>
                                  Climate Zone Beta
                              </h3>
      </div>
      <div className="grid grid-cols-2 gap-sm">
      <div className="bg-surface-container-lowest p-md rounded-lg border border-surface-variant border-l-2 border-l-error">
      <div className="font-label-md text-label-md text-error mb-1">Air Temp</div>
      <div className="font-mono-data text-mono-data text-on-surface text-lg">84°F <span className="text-xs text-error ml-1">↑</span></div>
      </div>
      <div className="bg-surface-container-lowest p-md rounded-lg border border-surface-variant">
      <div className="font-label-md text-label-md text-on-surface-variant mb-1">Humidity</div>
      <div className="font-mono-data text-mono-data text-on-surface text-lg">62% <span className="text-xs text-on-surface-variant ml-1">—</span></div>
      </div>
      <div className="bg-surface-container-lowest p-md rounded-lg border border-surface-variant">
      <div className="font-label-md text-label-md text-on-surface-variant mb-1">CO2 Level</div>
      <div className="font-mono-data text-mono-data text-on-surface text-lg">950 <span className="text-xs text-on-surface-variant">ppm</span></div>
      </div>
      <div className="bg-surface-container-lowest p-md rounded-lg border border-surface-variant">
      <div className="font-label-md text-label-md text-on-surface-variant mb-1">DLI</div>
      <div className="font-mono-data text-mono-data text-on-surface text-lg">22.4 <span className="text-xs text-primary ml-1">↑</span></div>
      </div>
      </div>
      </div>
      </div>
      {/* Divider */}
      <div className="w-full h-px bg-outline-variant my-md"></div>
      {/* Equipment Grid Header */}
      <div className="flex justify-between items-center mb-sm">
      <h2 className="font-h2 text-h2 text-on-surface">Hardware Diagnostics</h2>
      <div className="flex gap-sm">
      <span className="px-3 py-1 rounded-full border border-outline-variant font-label-md text-label-md text-on-surface-variant bg-surface-container hover:bg-surface-variant cursor-pointer transition-colors">All</span>
      <span className="px-3 py-1 rounded-full border border-primary font-label-md text-label-md text-primary bg-secondary-container cursor-pointer">Critical (1)</span>
      <span className="px-3 py-1 rounded-full border border-outline-variant font-label-md text-label-md text-on-surface-variant bg-surface-container hover:bg-surface-variant cursor-pointer transition-colors">Maintenance (2)</span>
      </div>
      </div>
      {/* Equipment Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
      {/* Card 1: Warning State */}
      <div className="bg-surface-container border border-outline-variant rounded-xl p-md flex flex-col hover:border-outline transition-colors relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-tertiary"></div>
      <div className="flex justify-between items-start mb-md pl-sm">
      <div className="flex items-center gap-md">
      <div className="w-10 h-10 rounded bg-surface-container-highest border border-surface-variant flex items-center justify-center">
      <span className="material-symbols-outlined text-tertiary">air</span>
      </div>
      <div>
      <h3 className="font-label-md text-label-md text-on-surface text-sm">HVAC Blower Unit #2</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Zone Beta</p>
      </div>
      </div>
      <span className="px-2 py-1 rounded bg-tertiary/10 border border-tertiary/30 font-label-md text-label-md text-tertiary flex items-center gap-1 text-[10px]">
      <span className="material-symbols-outlined text-[14px]">warning</span>
                                  Vibration Warning
                              </span>
      </div>
      <div className="pl-sm mb-md flex-1">
      <div className="flex justify-between font-body-sm text-body-sm text-on-surface-variant mb-1">
      <span>Component Health</span>
      <span className="font-mono-data text-mono-data text-tertiary">68%</span>
      </div>
      <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden mb-3">
      <div className="bg-tertiary h-full w-[68%]"></div>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-sm">
      <div className="bg-surface p-2 rounded border border-outline-variant">
      <div className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">RPM</div>
      <div className="font-mono-data text-mono-data text-on-surface text-sm">1450 <span className="text-tertiary text-[10px]">ERR</span></div>
      </div>
      <div className="bg-surface p-2 rounded border border-outline-variant">
      <div className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Last Serviced</div>
      <div className="font-mono-data text-mono-data text-on-surface text-sm">14d ago</div>
      </div>
      </div>
      </div>
      <div className="flex gap-sm pl-sm mt-auto border-t border-outline-variant pt-md">
      <button className="flex-1 py-1.5 rounded border border-tertiary text-tertiary font-label-md text-label-md hover:bg-tertiary/10 transition-colors">Run Diag</button>
      <button className="px-3 py-1.5 rounded border border-outline-variant text-on-surface font-label-md text-label-md hover:bg-surface-variant transition-colors"><span className="material-symbols-outlined text-sm">more_horiz</span></button>
      </div>
      </div>
      {/* Card 2: Critical State */}
      <div className="bg-surface-container border border-error/50 rounded-xl p-md flex flex-col hover:border-error transition-colors relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-error"></div>
      <div className="absolute top-0 right-0 w-full h-full bg-error/5 pointer-events-none"></div>
      <div className="flex justify-between items-start mb-md pl-sm relative z-10">
      <div className="flex items-center gap-md">
      <div className="w-10 h-10 rounded bg-error/10 border border-error/20 flex items-center justify-center">
      <span className="material-symbols-outlined text-error">water_pump</span>
      </div>
      <div>
      <h3 className="font-label-md text-label-md text-on-surface text-sm">Dosing Pump A</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Nutrient Rez 1</p>
      </div>
      </div>
      <span className="px-2 py-1 rounded bg-error/20 border border-error/50 font-label-md text-label-md text-error flex items-center gap-1 text-[10px] animate-pulse">
      <span className="material-symbols-outlined text-[14px]">error</span>
                                  OFFLINE
                              </span>
      </div>
      <div className="pl-sm mb-md flex-1 relative z-10">
      <div className="flex justify-between font-body-sm text-body-sm text-on-surface-variant mb-1">
      <span>Component Health</span>
      <span className="font-mono-data text-mono-data text-error">12%</span>
      </div>
      <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden mb-3">
      <div className="bg-error h-full w-[12%]"></div>
      </div>
      <div className="bg-surface-lowest p-3 rounded border border-error/30 mt-sm">
      <div className="font-label-md text-label-md text-error mb-1">Error Code: E-402</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant">Pressure switch failure detected. Intake flow halted.</div>
      </div>
      </div>
      <div className="flex gap-sm pl-sm mt-auto border-t border-outline-variant pt-md relative z-10">
      <button className="flex-1 py-1.5 rounded bg-error text-on-error font-label-md text-label-md hover:opacity-90 transition-opacity">Dispatch Tech</button>
      <button className="px-3 py-1.5 rounded border border-outline-variant text-on-surface font-label-md text-label-md hover:bg-surface-variant transition-colors"><span className="material-symbols-outlined text-sm">restart_alt</span></button>
      </div>
      </div>
      {/* Card 3: Optimal State */}
      <div className="bg-surface-container border border-outline-variant rounded-xl p-md flex flex-col hover:border-primary/50 transition-colors relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
      <div className="flex justify-between items-start mb-md pl-sm">
      <div className="flex items-center gap-md">
      <div className="w-10 h-10 rounded bg-primary/10 border border-primary/20 flex items-center justify-center">
      <span className="material-symbols-outlined text-primary">lightbulb</span>
      </div>
      <div>
      <h3 className="font-label-md text-label-md text-on-surface text-sm">LED Array Sequence</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Zone Alpha</p>
      </div>
      </div>
      <span className="px-2 py-1 rounded bg-surface-container-highest border border-surface-variant font-label-md text-label-md text-on-surface-variant flex items-center gap-1 text-[10px]">
      <span className="material-symbols-outlined text-[14px]">check_circle</span>
                                  Optimal
                              </span>
      </div>
      <div className="pl-sm mb-md flex-1">
      <div className="flex justify-between font-body-sm text-body-sm text-on-surface-variant mb-1">
      <span>Component Health</span>
      <span className="font-mono-data text-mono-data text-primary">98%</span>
      </div>
      <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden mb-3">
      <div className="bg-primary h-full w-[98%]"></div>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-sm">
      <div className="bg-surface p-2 rounded border border-outline-variant">
      <div className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Draw</div>
      <div className="font-mono-data text-mono-data text-on-surface text-sm">1.2 kW</div>
      </div>
      <div className="bg-surface p-2 rounded border border-outline-variant">
      <div className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Uptime</div>
      <div className="font-mono-data text-mono-data text-on-surface text-sm">45d 12h</div>
      </div>
      </div>
      </div>
      <div className="flex gap-sm pl-sm mt-auto border-t border-outline-variant pt-md">
      <button className="flex-1 py-1.5 rounded border border-outline-variant text-on-surface font-label-md text-label-md hover:bg-surface-variant transition-colors">View Schedule</button>
      </div>
      </div>
      {/* Card 4: Optimal State */}
      <div className="bg-surface-container border border-outline-variant rounded-xl p-md flex flex-col hover:border-primary/50 transition-colors relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
      <div className="flex justify-between items-start mb-md pl-sm">
      <div className="flex items-center gap-md">
      <div className="w-10 h-10 rounded bg-primary/10 border border-primary/20 flex items-center justify-center">
      <span className="material-symbols-outlined text-primary">co2</span>
      </div>
      <div>
      <h3 className="font-label-md text-label-md text-on-surface text-sm">CO2 Injector Valve</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Zone Beta</p>
      </div>
      </div>
      <span className="px-2 py-1 rounded bg-surface-container-highest border border-surface-variant font-label-md text-label-md text-on-surface-variant flex items-center gap-1 text-[10px]">
      <span className="material-symbols-outlined text-[14px]">check_circle</span>
                                  Optimal
                              </span>
      </div>
      <div className="pl-sm mb-md flex-1">
      <div className="flex justify-between font-body-sm text-body-sm text-on-surface-variant mb-1">
      <span>Component Health</span>
      <span className="font-mono-data text-mono-data text-primary">95%</span>
      </div>
      <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden mb-3">
      <div className="bg-primary h-full w-[95%]"></div>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-sm">
      <div className="bg-surface p-2 rounded border border-outline-variant">
      <div className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Tank Lvl</div>
      <div className="font-mono-data text-mono-data text-on-surface text-sm">42%</div>
      </div>
      <div className="bg-surface p-2 rounded border border-outline-variant">
      <div className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Flow L/m</div>
      <div className="font-mono-data text-mono-data text-on-surface text-sm">0.5</div>
      </div>
      </div>
      </div>
      <div className="flex gap-sm pl-sm mt-auto border-t border-outline-variant pt-md">
      <button className="flex-1 py-1.5 rounded border border-outline-variant text-on-surface font-label-md text-label-md hover:bg-surface-variant transition-colors">Calibrate</button>
      </div>
      </div>
      </div>
      </main>
      </div>
    </>
  );
}
