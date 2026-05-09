// AUTO-GENERATED from Stitch HTML — preserve visual intent, refine when needed
// Screen: Maintenance Log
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

export interface MaintenanceLogProps {
  onClose?: () => void;
  onBack?: () => void;
  onNavigate?: ScreenCallback;
  onAction?: ScreenCallback;
  state?: unknown;
}

export function MaintenanceLog(_props: MaintenanceLogProps = {}) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="fixed left-0 top-0 h-screen w-64 flex flex-col p-md z-50 bg-surface-container-low border-r border-outline-variant hidden md:flex">
      <div className="flex items-center gap-sm mb-xl px-sm">
      <span className="material-symbols-outlined text-primary text-3xl" data-weight="fill">science</span>
      <div>
      <h1 className="font-h1 text-h1 font-black text-primary tracking-tight">BioControl</h1>
      <p className="font-label-md text-label-md text-on-surface-variant">V2.4 Active</p>
      </div>
      </div>
      <ul className="flex flex-col gap-sm flex-1">
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer">
      <span className="material-symbols-outlined">dashboard</span>
      <span className="font-label-md text-label-md">Overview</span>
      </li>
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer">
      <span className="material-symbols-outlined">assignment</span>
      <span className="font-label-md text-label-md">Task Board</span>
      </li>
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer">
      <span className="material-symbols-outlined">precision_manufacturing</span>
      <span className="font-label-md text-label-md">Equipment</span>
      </li>
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-primary bg-secondary-container dark:bg-secondary-container rounded-lg font-bold hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer">
      <span className="material-symbols-outlined" data-weight="fill">history</span>
      <span className="font-label-md text-label-md">Maintenance Log</span>
      </li>
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer">
      <span className="material-symbols-outlined">settings</span>
      <span className="font-label-md text-label-md">Settings</span>
      </li>
      <li className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer mt-auto">
      <span className="material-symbols-outlined">account_circle</span>
      <span className="font-label-md text-label-md">Profile</span>
      </li>
      </ul>
      </nav>
      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col md:ml-64 w-full">
      {/* TopNavBar */}
      <header className="flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant flat no shadows">
      <div className="flex-1 flex items-center">
      <div className="relative w-full max-w-md hidden md:block">
      <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
      <input className="w-full bg-surface-container-low border border-outline-variant rounded-lg pl-[36px] pr-sm py-[6px] font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary transition-colors placeholder:text-on-surface-variant" placeholder="Search logs, IDs..." type="text" />
      </div>
      <h2 className="font-h2 text-h2 text-primary tracking-tight md:hidden">BioControl Console</h2>
      </div>
      <div className="flex items-center gap-md">
      <button className="text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 p-xs rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined">notifications</span>
      </button>
      <button className="text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 p-xs rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined">help</span>
      </button>
      <button className="text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 p-xs rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined">apps</span>
      </button>
      <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant overflow-hidden ml-sm cursor-pointer hover:border-primary transition-colors">
      <img alt="Operator Profile" className="w-full h-full object-cover" data-alt="A close-up, dimly lit portrait of a professional operator in a high-tech environment. The lighting is cool, technical blue and subtle cyan, casting soft shadows across their focused face. The mood is serious and professional, set against a dark, out-of-focus background of server racks or industrial control panels, perfectly matching the utilitarian corporate minimalist aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDI5B6rgP54uadda4MXMwAffd3RMfQ5YoH2rxIpjdKPNTQgytfdB-TjKB6ey2Lfa_mySETDv2BphHDmS9W60Uac9dx_R_tQEmq-iO2XjWrqQIY0-9V3R88AcMzwsW2KXSAL_Y9ACvfZAeV4oDC5pvSXHbqoe2gjzUg0UUYDAfPKW5I9a-9erWCDYm2yVN4yDM-CAg_oGr3Qvd6tfnRB_lASDIKMNm2AFdARyh4tVrmO3ZRTSXgNnUdUf3eBz9w7ZI4xkqCPBci4K4o" />
      </div>
      </div>
      </header>
      {/* Canvas */}
      <main className="flex-1 p-container-margin overflow-y-auto bg-background">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md mb-lg">
      <div>
      <h1 className="font-h1 text-h1 text-on-background">Maintenance Log</h1>
      <p className="font-body-md text-body-md text-on-surface-variant mt-xs">Chronological record of all system service and repairs.</p>
      </div>
      <div className="flex gap-sm">
      <button className="flex items-center gap-xs px-md py-sm bg-surface-container-high border border-outline-variant rounded text-on-surface font-label-md text-label-md hover:bg-surface-variant transition-colors">
      <span className="material-symbols-outlined text-[18px]">download</span>
                              Export CSV
                          </button>
      <button className="flex items-center gap-xs px-md py-sm bg-primary text-on-primary rounded font-label-md text-label-md hover:opacity-90 transition-opacity">
      <span className="material-symbols-outlined text-[18px]">add</span>
                              Log Entry
                          </button>
      </div>
      </div>
      {/* Advanced Filters (Bento Style Card) */}
      <div className="bg-surface border border-outline-variant rounded-lg p-md mb-lg flex flex-col xl:flex-row gap-lg">
      <div className="flex items-center gap-sm xl:border-r border-outline-variant xl:pr-lg xl:w-1/4">
      <span className="material-symbols-outlined text-primary">filter_list</span>
      <h3 className="font-h2 text-h2 text-on-surface">Filters</h3>
      </div>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-md">
      {/* Date Range */}
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Date Range</label>
      <div className="flex items-center bg-surface-dim border border-outline-variant rounded px-sm py-[6px]">
      <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-sm">calendar_today</span>
      <input className="bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface w-full placeholder:text-on-surface-variant" placeholder="Last 30 Days" type="text" />
      </div>
      </div>
      {/* Equipment Type */}
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Equipment Type</label>
      <div className="flex items-center bg-surface-dim border border-outline-variant rounded px-sm py-[6px]">
      <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-sm">precision_manufacturing</span>
      <select className="bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface w-full appearance-none">
      <option className="bg-surface text-on-surface" value="all">All Equipment</option>
      <option className="bg-surface text-on-surface" value="hvac">HVAC Systems</option>
      <option className="bg-surface text-on-surface" value="irrigation">Irrigation Array</option>
      <option className="bg-surface text-on-surface" value="sensors">Sensor Nodes</option>
      </select>
      </div>
      </div>
      {/* Operator */}
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Operator</label>
      <div className="flex items-center bg-surface-dim border border-outline-variant rounded px-sm py-[6px]">
      <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-sm">person</span>
      <input className="bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface w-full placeholder:text-on-surface-variant" placeholder="Search name..." type="text" />
      </div>
      </div>
      </div>
      </div>
      {/* Data Table */}
      <div className="bg-surface border border-outline-variant rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-surface-container-high border-b border-outline-variant">
      <th className="px-md py-sm font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Date &amp; Time</th>
      <th className="px-md py-sm font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Equipment ID</th>
      <th className="px-md py-sm font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Action Taken</th>
      <th className="px-md py-sm font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Operator</th>
      <th className="px-md py-sm font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
      <th className="px-md py-sm font-label-md text-label-md text-on-surface-variant text-right"></th>
      </tr>
      </thead>
      <tbody className="divide-y divide-outline-variant">
      <tr className="hover:bg-surface-variant transition-colors group">
      <td className="px-md py-sm font-mono-data text-mono-data text-on-surface">2023-10-27 14:30</td>
      <td className="px-md py-sm font-mono-data text-mono-data text-primary">IRR-A-042</td>
      <td className="px-md py-sm font-body-md text-body-md text-on-surface">Replaced solenoid valve block</td>
      <td className="px-md py-sm font-body-md text-body-md text-on-surface-variant">E. Ripley</td>
      <td className="px-md py-sm">
      <span className="inline-flex items-center gap-xs px-[6px] py-[2px] rounded bg-[#0f3b21] text-[#4ade80] font-label-md text-[10px] uppercase tracking-wider border border-[#166534]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]"></span>
                                              Resolved
                                          </span>
      </td>
      <td className="px-md py-sm text-right">
      <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary">
      <span className="material-symbols-outlined">more_vert</span>
      </button>
      </td>
      </tr>
      <tr className="hover:bg-surface-variant transition-colors group">
      <td className="px-md py-sm font-mono-data text-mono-data text-on-surface">2023-10-27 09:15</td>
      <td className="px-md py-sm font-mono-data text-mono-data text-primary">SNS-TMP-09</td>
      <td className="px-md py-sm font-body-md text-body-md text-on-surface">Recalibrated thermistor offset</td>
      <td className="px-md py-sm font-body-md text-body-md text-on-surface-variant">J. Dallas</td>
      <td className="px-md py-sm">
      <span className="inline-flex items-center gap-xs px-[6px] py-[2px] rounded bg-[#0f3b21] text-[#4ade80] font-label-md text-[10px] uppercase tracking-wider border border-[#166534]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]"></span>
                                              Resolved
                                          </span>
      </td>
      <td className="px-md py-sm text-right">
      <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary">
      <span className="material-symbols-outlined">more_vert</span>
      </button>
      </td>
      </tr>
      <tr className="hover:bg-surface-variant transition-colors group bg-surface-container-lowest">
      <td className="px-md py-sm font-mono-data text-mono-data text-on-surface">2023-10-26 18:45</td>
      <td className="px-md py-sm font-mono-data text-mono-data text-primary">HVA-CH-01</td>
      <td className="px-md py-sm font-body-md text-body-md text-on-surface">Investigated coolant pressure drop</td>
      <td className="px-md py-sm font-body-md text-body-md text-on-surface-variant">A. Ash</td>
      <td className="px-md py-sm">
      <span className="inline-flex items-center gap-xs px-[6px] py-[2px] rounded bg-tertiary-container text-tertiary font-label-md text-[10px] uppercase tracking-wider border border-tertiary-fixed-dim">
      <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                                              Pending Parts
                                          </span>
      </td>
      <td className="px-md py-sm text-right">
      <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary">
      <span className="material-symbols-outlined">more_vert</span>
      </button>
      </td>
      </tr>
      <tr className="hover:bg-surface-variant transition-colors group">
      <td className="px-md py-sm font-mono-data text-mono-data text-on-surface">2023-10-25 11:00</td>
      <td className="px-md py-sm font-mono-data text-mono-data text-primary">PMP-M-002</td>
      <td className="px-md py-sm font-body-md text-body-md text-on-surface">Routine bearing lubrication</td>
      <td className="px-md py-sm font-body-md text-body-md text-on-surface-variant">S. Parker</td>
      <td className="px-md py-sm">
      <span className="inline-flex items-center gap-xs px-[6px] py-[2px] rounded bg-[#0f3b21] text-[#4ade80] font-label-md text-[10px] uppercase tracking-wider border border-[#166534]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]"></span>
                                              Resolved
                                          </span>
      </td>
      <td className="px-md py-sm text-right">
      <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary">
      <span className="material-symbols-outlined">more_vert</span>
      </button>
      </td>
      </tr>
      <tr className="hover:bg-surface-variant transition-colors group bg-error-container/20">
      <td className="px-md py-sm font-mono-data text-mono-data text-on-surface">2023-10-24 03:12</td>
      <td className="px-md py-sm font-mono-data text-mono-data text-error">SYS-MAIN-00</td>
      <td className="px-md py-sm font-body-md text-body-md text-on-surface">Emergency power cycle post-surge</td>
      <td className="px-md py-sm font-body-md text-body-md text-on-surface-variant">System Auth</td>
      <td className="px-md py-sm">
      <span className="inline-flex items-center gap-xs px-[6px] py-[2px] rounded bg-error-container text-error font-label-md text-[10px] uppercase tracking-wider border border-[#7f1d1d]">
      <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                                              Critical Event
                                          </span>
      </td>
      <td className="px-md py-sm text-right">
      <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary">
      <span className="material-symbols-outlined">more_vert</span>
      </button>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      {/* Pagination Footer */}
      <div className="bg-surface-container-low border-t border-outline-variant px-md py-sm flex justify-between items-center">
      <span className="font-body-sm text-body-sm text-on-surface-variant">Showing 1-5 of 142 entries</span>
      <div className="flex gap-xs">
      <button className="p-[4px] rounded hover:bg-surface-variant text-on-surface-variant transition-colors disabled:opacity-50" disabled={true}>
      <span className="material-symbols-outlined text-[20px]">chevron_left</span>
      </button>
      <button className="p-[4px] rounded hover:bg-surface-variant text-on-surface transition-colors">
      <span className="material-symbols-outlined text-[20px]">chevron_right</span>
      </button>
      </div>
      </div>
      </div>
      </main>
      </div>
    </>
  );
}
