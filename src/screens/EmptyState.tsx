// AUTO-GENERATED from Stitch HTML — preserve visual intent, refine when needed
// Screen: Empty State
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

export interface EmptyStateProps {
  onClose?: () => void;
  onBack?: () => void;
  onNavigate?: ScreenCallback;
  onAction?: ScreenCallback;
  state?: unknown;
}

export function EmptyState(_props: EmptyStateProps = {}) {
  return (
    <>
      {/* SideNavBar (Web) */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 h-screen w-64 p-md z-50 bg-surface-container-low border-r border-outline-variant">
      <div className="mb-xl">
      <h1 className="font-h1 text-h1 font-black text-primary tracking-tight">BioControl</h1>
      <p className="font-label-md text-label-md text-on-surface-variant mt-xs">V2.4 Active</p>
      </div>
      <nav className="flex flex-col gap-sm flex-1">
      <a className="flex items-center gap-sm p-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
      <span className="font-label-md text-label-md">Overview</span>
      </a>
      <a className="flex items-center gap-sm p-sm rounded-lg text-primary bg-secondary-container rounded-lg font-bold hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="assignment" style={{fontVariationSettings: "'FILL' 1"}}>assignment</span>
      <span className="font-label-md text-label-md">Task Board</span>
      </a>
      <a className="flex items-center gap-sm p-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="precision_manufacturing">precision_manufacturing</span>
      <span className="font-label-md text-label-md">Equipment</span>
      </a>
      <a className="flex items-center gap-sm p-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="history">history</span>
      <span className="font-label-md text-label-md">Maintenance Log</span>
      </a>
      </nav>
      <div className="mt-auto flex flex-col gap-sm">
      <a className="flex items-center gap-sm p-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="settings">settings</span>
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      <a className="flex items-center gap-sm p-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="account_circle">account_circle</span>
      <span className="font-label-md text-label-md">Profile</span>
      </a>
      </div>
      </aside>
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-64 w-full min-h-screen">
      {/* TopNavBar (Mobile) */}
      <header className="md:hidden flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="flex items-center gap-sm">
      <span className="material-symbols-outlined text-on-surface-variant cursor-pointer active:opacity-80" data-icon="menu">menu</span>
      <span className="font-h2 text-h2 text-primary tracking-tight">BioControl Console</span>
      </div>
      <div className="flex items-center gap-md">
      <span className="material-symbols-outlined text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 p-xs rounded-full" data-icon="notifications">notifications</span>
      <img alt="Operator Profile" className="w-8 h-8 rounded-full border border-outline cursor-pointer" data-alt="A close up professional headshot of a facility operator in a dark sleek environment. Cool blue and grey tones dominating the sophisticated corporate setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXrOT4BZpC7HikhNiSqANhH09aY5ilM8vbOkvC-aW-L1PVt375gj3udY0rRymuOl9ojFo1pA7fbxpo7gNIGA6BJXrdDkAYrtFdFbUPyXkR7AsfaSrb0_jmQ87Q8VxNponyDxapBNIQAAwhLr16fvvZBGO1w4CaJdNfNclguOAVTnrryktOEtc2ouf26peXg78fKOUA2CNbN54__wQd5Q5IP262MoOx7XO2EbOllZfb3FBZY60S07eXT3P4b9nYKNybDC8uPzy4vu4" />
      </div>
      </header>
      {/* TopNavBar (Web - Search & Actions) */}
      <header className="hidden md:flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="flex-1 flex items-center">
      <div className="relative w-64">
      <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">search</span>
      <input className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-xs pl-8 pr-sm font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary transition-colors" placeholder="Search tasks..." type="text" />
      </div>
      </div>
      <div className="flex items-center gap-md">
      <span className="material-symbols-outlined text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 p-xs rounded-full" data-icon="notifications">notifications</span>
      <span className="material-symbols-outlined text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 p-xs rounded-full" data-icon="help">help</span>
      <span className="material-symbols-outlined text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 p-xs rounded-full" data-icon="apps">apps</span>
      <div className="w-px h-6 bg-outline-variant mx-xs"></div>
      <img alt="Operator Profile" className="w-8 h-8 rounded-full border border-outline cursor-pointer hover:border-primary transition-colors" data-alt="A close up professional headshot of a facility operator in a dark sleek environment. Cool blue and grey tones dominating the sophisticated corporate setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCc-fy7vgLCy3Nhfc5wkf8lN9X0xVz1izyKJT-1-HJLLEm7VqV9G1Wk5PxWU6Z8-InAE7BmMcydYJwHjDX_FDctxw4jeyK-dFO3Nh8E6FwPSFTOkpUgMP78Z2ZYzfGLw9QrSEyFsiBirKQVWqrPCLn51to90v8KxGqiio7E7cwk-cc1BToI9SDkqm9l-9PMqCTQEoyFe0eSH58n3HoD_dkn-q79OIjMezCJrncngV_OqTsD15YjK3GOdWEnvc8LWoYOp-vmpKqKJE0" />
      </div>
      </header>
      {/* Canvas Area - Empty State */}
      <main className="flex-1 flex flex-col items-center justify-center p-container-margin bg-background relative overflow-hidden">
      {/* Subtle background grid/pattern for depth */}
      <div className="absolute inset-0 pointer-events-none opacity-10" style={{backgroundImage: "radial-gradient(circle at 2px 2px, #8d90a0 1px, transparent 0)", backgroundSize: "24px 24px"}}></div>
      <div className="relative z-10 flex flex-col items-center max-w-md text-center bg-surface-container p-xl rounded-xl border border-outline-variant shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
      <div className="w-24 h-24 mb-lg rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant relative">
      <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse"></div>
      <span className="material-symbols-outlined text-[48px] text-on-surface-variant" data-icon="rule" style={{fontVariationSettings: "'wght' 200"}}>rule</span>
      {/* Decorative floating elements */}
      <div className="absolute -top-2 -right-2 w-6 h-6 bg-surface border border-outline-variant rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined text-[14px] text-primary" data-icon="check">check</span>
      </div>
      </div>
      <h2 className="font-h1 text-h1 text-on-surface mb-sm">No Active Tasks</h2>
      <p className="font-body-lg text-body-lg text-on-surface-variant mb-xl">The task board is currently clear. Facility telemetry is operating within nominal parameters. Awaiting new operator assignments.</p>
      <div className="flex flex-col w-full gap-md">
      <button className="w-full bg-primary-container text-on-primary-container font-label-md text-label-md py-md px-lg rounded-lg flex items-center justify-center gap-sm hover:bg-inverse-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background">
      <span className="material-symbols-outlined text-[18px]" data-icon="add">add</span>
                              Create First Task
                          </button>
      <button className="w-full bg-transparent text-on-surface border border-outline-variant font-label-md text-label-md py-md px-lg rounded-lg flex items-center justify-center gap-sm hover:bg-surface-variant transition-colors focus:outline-none">
      <span className="material-symbols-outlined text-[18px]" data-icon="history">history</span>
                              View Completed Log
                          </button>
      </div>
      </div>
      {/* Contextual Hint/Status below main card */}
      <div className="mt-lg flex items-center gap-sm px-md py-sm bg-surface-container-low border border-outline-variant rounded-full">
      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
      <span className="font-mono-data text-mono-data text-on-surface-variant text-[12px]">SYSTEM STATUS: NOMINAL</span>
      </div>
      </main>
      </div>
    </>
  );
}
