// AUTO-GENERATED from Stitch HTML — preserve visual intent, refine when needed
// Screen: Filtered Overview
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

export interface FilteredOverviewProps {
  onClose?: () => void;
  onBack?: () => void;
  onNavigate?: ScreenCallback;
  onAction?: ScreenCallback;
  state?: unknown;
}

export function FilteredOverview(_props: FilteredOverviewProps = {}) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col p-md z-50 bg-surface-container-low border-r border-outline-variant">
      <div className="mb-xl">
      <h1 className="font-h1 text-h1 font-black text-primary tracking-tight">BioControl</h1>
      <p className="font-label-md text-label-md text-on-surface-variant mt-unit">V2.4 Active</p>
      </div>
      <ul className="flex flex-col gap-sm flex-1">
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-primary bg-secondary-container dark:bg-secondary-container font-bold cursor-pointer scale-98 active:scale-95 duration-100 hover:bg-surface-container-highest transition-all">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>dashboard</span>
      <span className="font-label-md text-label-md">Overview</span>
      </li>
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium cursor-pointer active:opacity-80 hover:bg-surface-container-highest transition-all">
      <span className="material-symbols-outlined">assignment</span>
      <span className="font-label-md text-label-md">Task Board</span>
      </li>
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium cursor-pointer active:opacity-80 hover:bg-surface-container-highest transition-all">
      <span className="material-symbols-outlined">precision_manufacturing</span>
      <span className="font-label-md text-label-md">Equipment</span>
      </li>
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium cursor-pointer active:opacity-80 hover:bg-surface-container-highest transition-all">
      <span className="material-symbols-outlined">history</span>
      <span className="font-label-md text-label-md">Maintenance Log</span>
      </li>
      </ul>
      <ul className="flex flex-col gap-sm mt-auto border-t border-outline-variant pt-md">
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium cursor-pointer active:opacity-80 hover:bg-surface-container-highest transition-all">
      <span className="material-symbols-outlined">settings</span>
      <span className="font-label-md text-label-md">Settings</span>
      </li>
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium cursor-pointer active:opacity-80 hover:bg-surface-container-highest transition-all">
      <span className="material-symbols-outlined">account_circle</span>
      <span className="font-label-md text-label-md">Profile</span>
      </li>
      </ul>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:ml-64 w-full bg-surface">
      {/* TopNavBar */}
      <header className="flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="flex items-center md:hidden">
      <h1 className="font-h2 text-h2 text-primary tracking-tight">BioControl Console</h1>
      </div>
      <div className="hidden md:flex items-center bg-surface-container-low border border-outline-variant rounded-lg px-md py-sm w-96">
      <span className="material-symbols-outlined text-on-surface-variant mr-sm">search</span>
      <input className="bg-transparent border-none focus:ring-0 text-body-md w-full text-on-surface placeholder-on-surface-variant p-0 h-auto" placeholder="Search systems, alerts, logs..." type="text" />
      </div>
      <div className="flex items-center gap-md">
      <button className="p-sm text-on-surface-variant hover:bg-surface-variant transition-colors rounded-full cursor-pointer active:opacity-80 relative">
      <span className="material-symbols-outlined">notifications</span>
      <span className="absolute top-sm right-sm w-unit h-unit bg-error rounded-full"></span>
      </button>
      <button className="p-sm text-on-surface-variant hover:bg-surface-variant transition-colors rounded-full cursor-pointer active:opacity-80">
      <span className="material-symbols-outlined">help</span>
      </button>
      <button className="p-sm text-on-surface-variant hover:bg-surface-variant transition-colors rounded-full cursor-pointer active:opacity-80">
      <span className="material-symbols-outlined">apps</span>
      </button>
      <div className="w-8 h-8 rounded-full bg-primary-container overflow-hidden ml-sm border border-outline-variant">
      <img alt="Operator Profile" className="w-full h-full object-cover" data-alt="A headshot of a professional operator in a sterile environment. Utilitarian, precise, dependable aesthetic. Deep dark-mode color palette context. High-contrast, sharp focus. Corporate Minimalist style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCa0lx7XGbsZUdFaIcf1yY77XDWpyPShAj2jiQIArCTwhbmfHigA9M_mqDQgs75kFkMQJ-ZyinpWAJI-Q8sTes96b-wNlsdNhgqCKxdOCWmIVsOdRQAclY-rphXvWXzRk1O6rH6AssXoaGT1B32yJgSq6yI8tN4t-g_w8VRx5XnQdOHRWJsdlLKQLmrZPVdKxJZz0reOqag-zUgR1vTABOlNpjmiq2qUk3QAzPUg3rXonZ1i1jfBvoDAgnxswt-Dpz9xy5wNCMlPeY" />
      </div>
      </div>
      </header>
      {/* Dashboard Content */}
      <div className="p-lg flex flex-col gap-lg max-w-[1600px] w-full mx-auto">
      {/* Page Header & Filters */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-md">
      <div>
      <h2 className="font-h1 text-h1 text-on-surface">Overview</h2>
      <p className="font-body-md text-body-md text-on-surface-variant mt-xs">High-level summary of greenhouse operations.</p>
      </div>
      <div className="flex flex-wrap items-center gap-sm">
      <div className="flex items-center bg-surface-container border border-outline-variant rounded-lg p-unit">
      <button className="px-md py-sm rounded-DEFAULT bg-secondary-container text-primary font-label-md text-label-md">All</button>
      <button className="px-md py-sm rounded-DEFAULT text-on-surface-variant hover:bg-surface-variant font-label-md text-label-md transition-colors">Critical</button>
      <button className="px-md py-sm rounded-DEFAULT text-on-surface-variant hover:bg-surface-variant font-label-md text-label-md transition-colors">Warnings</button>
      <button className="px-md py-sm rounded-DEFAULT text-on-surface-variant hover:bg-surface-variant font-label-md text-label-md transition-colors">Active</button>
      </div>
      <button className="flex items-center gap-xs px-md py-sm bg-surface-container border border-outline-variant rounded-lg text-on-surface hover:bg-surface-variant transition-colors">
      <span className="material-symbols-outlined text-[18px]">filter_list</span>
      <span className="font-label-md text-label-md">More Filters</span>
      </button>
      </div>
      </div>
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
      {/* KPI Card 1 */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg p-md flex flex-col justify-between">
      <div className="flex justify-between items-start mb-sm">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">System Health</span>
      <span className="material-symbols-outlined text-primary">monitor_heart</span>
      </div>
      <div className="flex items-end gap-sm">
      <span className="font-display text-display text-on-surface leading-none">98.4%</span>
      <span className="font-body-sm text-body-sm text-tertiary pb-xs flex items-center"><span className="material-symbols-outlined text-[14px]">arrow_downward</span> 0.2%</span>
      </div>
      </div>
      {/* KPI Card 2 */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg p-md flex flex-col justify-between">
      <div className="flex justify-between items-start mb-sm">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Critical Alerts</span>
      <span className="material-symbols-outlined text-error">warning</span>
      </div>
      <div className="flex items-end gap-sm">
      <span className="font-display text-display text-error leading-none">3</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant pb-xs">Requires immediate attention</span>
      </div>
      </div>
      {/* KPI Card 3 */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg p-md flex flex-col justify-between">
      <div className="flex justify-between items-start mb-sm">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Active Tasks</span>
      <span className="material-symbols-outlined text-secondary">checklist</span>
      </div>
      <div className="flex items-end gap-sm">
      <span className="font-display text-display text-on-surface leading-none">12</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant pb-xs">In progress</span>
      </div>
      </div>
      {/* KPI Card 4 */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg p-md flex flex-col justify-between">
      <div className="flex justify-between items-start mb-sm">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Energy Usage</span>
      <span className="material-symbols-outlined text-tertiary">bolt</span>
      </div>
      <div className="flex items-end gap-sm">
      <span className="font-display text-display text-on-surface leading-none">42kW</span>
      <span className="font-body-sm text-body-sm text-primary pb-xs flex items-center"><span className="material-symbols-outlined text-[14px]">arrow_upward</span> 1.5%</span>
      </div>
      </div>
      </div>
      {/* Bento Grid Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-md">
      {/* Operational Events Table */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg lg:col-span-8 flex flex-col">
      <div className="p-md border-b border-[#334155] flex justify-between items-center">
      <h3 className="font-h2 text-h2 text-on-surface">Recent Operational Events</h3>
      <span className="font-label-md text-label-md text-on-surface-variant bg-surface-variant px-sm py-xs rounded">Showing 24 of 156</span>
      </div>
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-surface-container-high border-b border-[#334155]">
      <th className="p-sm font-label-md text-label-md text-on-surface-variant font-semibold w-12 pl-md"></th>
      <th className="p-sm font-label-md text-label-md text-on-surface-variant font-semibold">Timestamp</th>
      <th className="p-sm font-label-md text-label-md text-on-surface-variant font-semibold">System</th>
      <th className="p-sm font-label-md text-label-md text-on-surface-variant font-semibold">Event Description</th>
      <th className="p-sm font-label-md text-label-md text-on-surface-variant font-semibold pr-md text-right">Status</th>
      </tr>
      </thead>
      <tbody className="font-mono-data text-mono-data">
      <tr className="border-b border-[#334155] hover:bg-surface-variant transition-colors group">
      <td className="p-sm pl-md"><span className="material-symbols-outlined text-error text-[18px]">error</span></td>
      <td className="p-sm text-on-surface-variant">10:42:05</td>
      <td className="p-sm text-on-surface">Irrigation Zone 3</td>
      <td className="p-sm text-on-surface">Flow rate below minimum threshold (2.1 L/m)</td>
      <td className="p-sm pr-md text-right">
      <span className="inline-flex items-center px-sm py-[2px] rounded bg-error/10 text-error font-label-md text-[10px] uppercase border border-error/20">Critical</span>
      </td>
      </tr>
      <tr className="border-b border-[#334155] hover:bg-surface-variant transition-colors group">
      <td className="p-sm pl-md"><span className="material-symbols-outlined text-tertiary text-[18px]">warning</span></td>
      <td className="p-sm text-on-surface-variant">10:38:12</td>
      <td className="p-sm text-on-surface">Climate Unit B</td>
      <td className="p-sm text-on-surface">Humidity variance detected (+5% over setpoint)</td>
      <td className="p-sm pr-md text-right">
      <span className="inline-flex items-center px-sm py-[2px] rounded bg-tertiary/10 text-tertiary font-label-md text-[10px] uppercase border border-tertiary/20">Warning</span>
      </td>
      </tr>
      <tr className="border-b border-[#334155] hover:bg-surface-variant transition-colors group">
      <td className="p-sm pl-md"><span className="material-symbols-outlined text-primary text-[18px]">info</span></td>
      <td className="p-sm text-on-surface-variant">10:15:00</td>
      <td className="p-sm text-on-surface">Lighting Grid A</td>
      <td className="p-sm text-on-surface">Scheduled spectrum shift initiated (Phase 2)</td>
      <td className="p-sm pr-md text-right">
      <span className="inline-flex items-center px-sm py-[2px] rounded bg-primary/10 text-primary font-label-md text-[10px] uppercase border border-primary/20">Info</span>
      </td>
      </tr>
      <tr className="border-b border-[#334155] hover:bg-surface-variant transition-colors group">
      <td className="p-sm pl-md"><span className="material-symbols-outlined text-[#10B981] text-[18px]">check_circle</span></td>
      <td className="p-sm text-on-surface-variant">09:55:30</td>
      <td className="p-sm text-on-surface">Nutrient Doser</td>
      <td className="p-sm text-on-surface">Calibration cycle completed successfully</td>
      <td className="p-sm pr-md text-right">
      <span className="inline-flex items-center px-sm py-[2px] rounded bg-[#10B981]/10 text-[#10B981] font-label-md text-[10px] uppercase border border-[#10B981]/20">Resolved</span>
      </td>
      </tr>
      <tr className="hover:bg-surface-variant transition-colors group">
      <td className="p-sm pl-md"><span className="material-symbols-outlined text-primary text-[18px]">info</span></td>
      <td className="p-sm text-on-surface-variant">09:30:00</td>
      <td className="p-sm text-on-surface">Main Vent</td>
      <td className="p-sm text-on-surface">Automated opening to 15% (Thermal regulation)</td>
      <td className="p-sm pr-md text-right">
      <span className="inline-flex items-center px-sm py-[2px] rounded bg-primary/10 text-primary font-label-md text-[10px] uppercase border border-primary/20">Info</span>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      <div className="p-md mt-auto border-t border-[#334155] flex justify-center">
      <button className="px-md py-sm bg-transparent border border-[#334155] text-on-surface font-label-md text-label-md rounded hover:bg-surface-variant transition-colors w-full">View Full Logs</button>
      </div>
      </div>
      {/* Sensor Overview (Right Column) */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-lg lg:col-span-4 flex flex-col">
      <div className="p-md border-b border-[#334155]">
      <h3 className="font-h2 text-h2 text-on-surface">Zone Alpha Telemetry</h3>
      </div>
      <div className="p-md flex flex-col gap-md flex-1">
      {/* Mini Gauge 1 */}
      <div className="flex items-center justify-between p-sm bg-surface-container rounded border border-outline-variant">
      <div className="flex items-center gap-md">
      <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center">
      <span className="material-symbols-outlined text-primary text-[20px]">device_thermostat</span>
      </div>
      <div>
      <p className="font-label-md text-label-md text-on-surface-variant">Ambient Temp</p>
      <p className="font-mono-data text-mono-data text-on-surface">24.5 °C</p>
      </div>
      </div>
      <span className="text-xs text-primary bg-primary/10 px-xs py-unit rounded font-mono-data">Optimal</span>
      </div>
      {/* Mini Gauge 2 */}
      <div className="flex items-center justify-between p-sm bg-surface-container rounded border border-tertiary/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-tertiary/5 opacity-50"></div>
      <div className="flex items-center gap-md relative z-10">
      <div className="w-10 h-10 rounded-full border-2 border-tertiary flex items-center justify-center">
      <span className="material-symbols-outlined text-tertiary text-[20px]">water_drop</span>
      </div>
      <div>
      <p className="font-label-md text-label-md text-on-surface-variant">Relative Humidity</p>
      <p className="font-mono-data text-mono-data text-on-surface">68.2 %</p>
      </div>
      </div>
      <span className="text-xs text-tertiary bg-tertiary/10 px-xs py-unit rounded font-mono-data relative z-10">Elevated</span>
      </div>
      {/* Mini Gauge 3 */}
      <div className="flex items-center justify-between p-sm bg-surface-container rounded border border-outline-variant">
      <div className="flex items-center gap-md">
      <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center">
      <span className="material-symbols-outlined text-primary text-[20px]">light_mode</span>
      </div>
      <div>
      <p className="font-label-md text-label-md text-on-surface-variant">PAR Levels</p>
      <p className="font-mono-data text-mono-data text-on-surface">850 µmol</p>
      </div>
      </div>
      <span className="text-xs text-primary bg-primary/10 px-xs py-unit rounded font-mono-data">Optimal</span>
      </div>
      {/* System Controls Shortcut */}
      <div className="mt-auto pt-md border-t border-[#334155]">
      <p className="font-label-md text-label-md text-on-surface-variant mb-sm">Quick Overrides</p>
      <div className="flex gap-sm">
      <button className="flex-1 px-sm py-sm bg-primary-container text-on-primary-container font-label-md text-label-md rounded hover:opacity-90 transition-opacity flex items-center justify-center gap-xs">
      <span className="material-symbols-outlined text-[16px]">air</span> Vent
                                      </button>
      <button className="flex-1 px-sm py-sm border border-[#334155] text-on-surface font-label-md text-label-md rounded hover:bg-surface-variant transition-colors flex items-center justify-center gap-xs">
      <span className="material-symbols-outlined text-[16px]">water</span> Mist
                                      </button>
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
