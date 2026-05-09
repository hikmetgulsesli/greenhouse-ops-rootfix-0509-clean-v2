// AUTO-GENERATED from Stitch HTML — preserve visual intent, refine when needed
// Screen: Polished Responsive UI Showcase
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

export interface PolishedResponsiveUiShowcaseProps {
  onClose?: () => void;
  onBack?: () => void;
  onNavigate?: ScreenCallback;
  onAction?: ScreenCallback;
  state?: unknown;
}

export function PolishedResponsiveUiShowcase(_props: PolishedResponsiveUiShowcaseProps = {}) {
  return (
    <>
      {/* SideNavBar (Desktop) */}
      <nav className="hidden md:flex flex-col p-md z-50 bg-surface-container-low border-r border-outline-variant h-screen w-64 fixed left-0 top-0">
      <div className="mb-xl flex items-center gap-sm px-sm">
      <span className="material-symbols-outlined text-primary" data-icon="precision_manufacturing" style={{fontVariationSettings: "'FILL' 1", fontSize: "32px"}}>precision_manufacturing</span>
      <div>
      <h1 className="font-h1 text-h1 font-black text-primary tracking-tight">BioControl</h1>
      <span className="font-label-md text-label-md text-on-surface-variant block mt-xs">V2.4 Active</span>
      </div>
      </div>
      <ul className="flex flex-col gap-sm flex-grow">
      <li className="group">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
      <span className="font-label-md text-label-md">Overview</span>
      </a>
      </li>
      <li className="group">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="assignment">assignment</span>
      <span className="font-label-md text-label-md">Task Board</span>
      </a>
      </li>
      <li className="group">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="precision_manufacturing">precision_manufacturing</span>
      <span className="font-label-md text-label-md">Equipment</span>
      </a>
      </li>
      <li className="group">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="history">history</span>
      <span className="font-label-md text-label-md">Maintenance Log</span>
      </a>
      </li>
      <li className="group mt-auto">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-primary bg-secondary-container dark:bg-secondary-container font-bold hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="settings">settings</span>
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      </li>
      <li className="group">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <img alt="Operator Profile" className="w-6 h-6 rounded-full object-cover" data-alt="A close up portrait of a serious male professional operator in a control room setting, dark sophisticated lighting. High contrast." src="https://lh3.googleusercontent.com/aida-public/AB6AXuACISdDGbBASq3euDDod2SbECf8zjhXbAz4EHRfLWef1aoMcCicbKsEDmvq_zbJ_6tdEbMVXPof6VVktzs4ESglpraRfZqq4QT66n5UWCczhWVsjQQtZ4OP2Ozm1pChzNMILadFgE13-eRa4tUEtomZ_VQrniEuTzKQPsO-iwvfWWCGcVKyAuAcERX6tenh33QKFKPqF5L-mLXTLyUQZYSlD2OErKS3qOmHC1RPk8gkQcbGLoyN6w4I4hR6aGgpfgW88nkefyWqoy8" />
      <span className="font-label-md text-label-md">Profile</span>
      </a>
      </li>
      </ul>
      </nav>
      {/* TopNavBar (Mobile) */}
      <nav className="md:hidden flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="font-h2 text-h2 text-primary tracking-tight">BioControl Console</div>
      <div className="flex items-center gap-md text-primary dark:text-primary">
      <span className="material-symbols-outlined cursor-pointer hover:bg-surface-variant transition-colors p-xs rounded-full active:opacity-80" data-icon="notifications">notifications</span>
      <span className="material-symbols-outlined cursor-pointer hover:bg-surface-variant transition-colors p-xs rounded-full active:opacity-80" data-icon="help">help</span>
      <span className="material-symbols-outlined cursor-pointer hover:bg-surface-variant transition-colors p-xs rounded-full active:opacity-80" data-icon="apps">apps</span>
      </div>
      </nav>
      {/* Main Canvas */}
      <main className="flex-grow md:ml-64 p-container-margin md:p-xl overflow-y-auto">
      <header className="mb-xl border-b border-outline-variant pb-md">
      <h1 className="font-display text-display text-on-background mb-xs">Design System Showcase</h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant">Component inventory and visual style guide for BioControl Console.</p>
      </header>
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter auto-rows-min">
      {/* Colors Palette (Spans 12 cols) */}
      <section className="col-span-1 md:col-span-12 bg-surface-container p-lg rounded-lg border border-outline-variant">
      <h2 className="font-h2 text-h2 text-on-surface mb-md pb-xs border-b border-outline-variant/50">Core Palette</h2>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-sm">
      <div className="flex flex-col gap-xs">
      <div className="h-16 rounded bg-primary border border-outline-variant/20"></div>
      <div className="flex justify-between items-center px-xs">
      <span className="font-mono-data text-mono-data text-on-surface-variant">Primary</span>
      </div>
      </div>
      <div className="flex flex-col gap-xs">
      <div className="h-16 rounded bg-primary-container border border-outline-variant/20"></div>
      <div className="flex justify-between items-center px-xs">
      <span className="font-mono-data text-mono-data text-on-surface-variant">P-Container</span>
      </div>
      </div>
      <div className="flex flex-col gap-xs">
      <div className="h-16 rounded bg-secondary-container border border-outline-variant/20"></div>
      <div className="flex justify-between items-center px-xs">
      <span className="font-mono-data text-mono-data text-on-surface-variant">S-Container</span>
      </div>
      </div>
      <div className="flex flex-col gap-xs">
      <div className="h-16 rounded bg-error border border-outline-variant/20"></div>
      <div className="flex justify-between items-center px-xs">
      <span className="font-mono-data text-mono-data text-on-surface-variant">Error</span>
      </div>
      </div>
      <div className="flex flex-col gap-xs">
      <div className="h-16 rounded bg-surface border border-outline-variant/50"></div>
      <div className="flex justify-between items-center px-xs">
      <span className="font-mono-data text-mono-data text-on-surface-variant">Surface</span>
      </div>
      </div>
      <div className="flex flex-col gap-xs">
      <div className="h-16 rounded bg-background border border-outline-variant/50"></div>
      <div className="flex justify-between items-center px-xs">
      <span className="font-mono-data text-mono-data text-on-surface-variant">Background</span>
      </div>
      </div>
      </div>
      </section>
      {/* Buttons & Actions (Spans 6 cols) */}
      <section className="col-span-1 md:col-span-6 bg-surface-container p-lg rounded-lg border border-outline-variant flex flex-col gap-md">
      <h2 className="font-h2 text-h2 text-on-surface pb-xs border-b border-outline-variant/50">Interactive Elements</h2>
      <div className="space-y-sm">
      <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Buttons</h3>
      <div className="flex flex-wrap gap-md items-center">
      <button className="bg-primary-container text-on-primary-container font-label-md text-label-md px-md py-sm rounded hover:bg-primary-container/90 transition-colors flex items-center gap-xs">
                                  Primary Action
                              </button>
      <button className="bg-transparent text-primary border border-outline-variant font-label-md text-label-md px-md py-sm rounded hover:bg-surface-variant transition-colors flex items-center gap-xs">
                                  Secondary Action
                              </button>
      <button className="bg-error-container text-on-error-container font-label-md text-label-md px-md py-sm rounded hover:bg-error-container/90 transition-colors flex items-center gap-xs">
      <span className="material-symbols-outlined text-[16px]" data-icon="warning">warning</span>
                                  Destructive
                              </button>
      </div>
      </div>
      <div className="space-y-sm mt-sm">
      <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Status Indicators</h3>
      <div className="flex flex-wrap gap-sm">
      <span className="inline-flex items-center px-xs py-[2px] rounded text-[10px] font-bold bg-primary/20 text-primary border border-primary/30 uppercase tracking-wide">
                                  Active
                              </span>
      <span className="inline-flex items-center px-xs py-[2px] rounded text-[10px] font-bold bg-error/20 text-error border border-error/30 uppercase tracking-wide">
                                  Critical Alert
                              </span>
      <span className="inline-flex items-center px-xs py-[2px] rounded text-[10px] font-bold bg-surface-variant text-on-surface-variant border border-outline-variant uppercase tracking-wide">
                                  Standby
                              </span>
      </div>
      </div>
      </section>
      {/* Inputs & Forms (Spans 6 cols) */}
      <section className="col-span-1 md:col-span-6 bg-surface-container p-lg rounded-lg border border-outline-variant flex flex-col gap-md">
      <h2 className="font-h2 text-h2 text-on-surface pb-xs border-b border-outline-variant/50">Form Controls</h2>
      <div className="space-y-md">
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant">Standard Input</label>
      <input className="w-full bg-background border border-outline-variant rounded-lg px-sm py-sm text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow placeholder:text-outline" placeholder="Enter parameter value..." type="text" />
      </div>
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant">Input with Icon</label>
      <div className="relative">
      <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline-variant" data-icon="search">search</span>
      <input className="w-full bg-background border border-outline-variant rounded-lg pl-xl pr-sm py-sm text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow placeholder:text-outline" placeholder="Search logs..." type="text" />
      </div>
      </div>
      <div className="flex items-center justify-between bg-background p-sm rounded border border-outline-variant">
      <span className="font-body-md text-body-md text-on-surface">Automated Irrigation</span>
      <div className="relative inline-block w-10 h-5">
      <input checked={true} className="peer sr-only" id="toggle1" type="checkbox" />
      <label className="block w-10 h-5 bg-surface-variant rounded-full cursor-pointer transition-colors peer-checked:bg-primary-container" htmlFor="toggle1"></label>
      <div className="absolute left-1 top-1 bg-on-primary-container w-3 h-3 rounded-full transition-transform peer-checked:translate-x-5 pointer-events-none"></div>
      </div>
      </div>
      </div>
      </section>
      {/* Telemetry Card Example (Spans 4 cols) */}
      <section className="col-span-1 md:col-span-4 bg-surface p-lg rounded-lg border border-outline-variant flex flex-col justify-between">
      <div>
      <div className="flex justify-between items-start mb-md pb-xs border-b border-outline-variant/50">
      <h3 className="font-h2 text-h2 text-on-surface">Zone Alpha Temp</h3>
      <span className="material-symbols-outlined text-outline-variant" data-icon="thermostat">thermostat</span>
      </div>
      <div className="font-display text-display text-primary flex items-baseline gap-xs">
                              24.5<span className="font-body-lg text-body-lg text-on-surface-variant">°C</span>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Target: 24.0°C (±0.5)</p>
      </div>
      <div className="mt-md pt-sm border-t border-outline-variant/50 flex items-center gap-xs">
      <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
      <span className="font-label-md text-label-md text-primary tracking-wide uppercase">Optimal</span>
      </div>
      </section>
      {/* Data Table Example (Spans 8 cols) */}
      <section className="col-span-1 md:col-span-8 bg-surface p-0 rounded-lg border border-outline-variant overflow-hidden">
      <div className="p-lg pb-md border-b border-outline-variant bg-surface-container-low">
      <h3 className="font-h2 text-h2 text-on-surface">Recent Alerts</h3>
      </div>
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="border-b border-outline-variant bg-surface-container-lowest">
      <th className="py-sm px-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Timestamp</th>
      <th className="py-sm px-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">System</th>
      <th className="py-sm px-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Message</th>
      <th className="py-sm px-md font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Status</th>
      </tr>
      </thead>
      <tbody className="font-mono-data text-mono-data text-on-surface">
      <tr className="border-b border-outline-variant/50 hover:bg-surface-container-highest transition-colors">
      <td className="py-sm px-md text-outline-variant">14:32:01</td>
      <td className="py-sm px-md">Pump-04</td>
      <td className="py-sm px-md">Flow rate below threshold (2.1 L/m)</td>
      <td className="py-sm px-md text-right">
      <span className="inline-flex items-center px-xs py-[2px] rounded text-[10px] font-bold bg-error/20 text-error border border-error/30 uppercase tracking-wide">Warning</span>
      </td>
      </tr>
      <tr className="border-b border-outline-variant/50 hover:bg-surface-container-highest transition-colors">
      <td className="py-sm px-md text-outline-variant">14:15:22</td>
      <td className="py-sm px-md">Vent-B</td>
      <td className="py-sm px-md">Actuator recalibration complete</td>
      <td className="py-sm px-md text-right">
      <span className="inline-flex items-center px-xs py-[2px] rounded text-[10px] font-bold bg-primary/20 text-primary border border-primary/30 uppercase tracking-wide">Resolved</span>
      </td>
      </tr>
      <tr className="hover:bg-surface-container-highest transition-colors">
      <td className="py-sm px-md text-outline-variant">13:55:09</td>
      <td className="py-sm px-md">Sens-T12</td>
      <td className="py-sm px-md">Connection established</td>
      <td className="py-sm px-md text-right">
      <span className="inline-flex items-center px-xs py-[2px] rounded text-[10px] font-bold bg-surface-variant text-on-surface-variant border border-outline-variant uppercase tracking-wide">Info</span>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      </section>
      </div>
      </main>
    </>
  );
}
