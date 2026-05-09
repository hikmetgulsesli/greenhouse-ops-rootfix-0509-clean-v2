// AUTO-GENERATED from Stitch HTML — preserve visual intent, refine when needed
// Screen: Storage Error State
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

export interface StorageErrorStateProps {
  onClose?: () => void;
  onBack?: () => void;
  onNavigate?: ScreenCallback;
  onAction?: ScreenCallback;
  state?: unknown;
}

export function StorageErrorState(_props: StorageErrorStateProps = {}) {
  return (
    <>
      <div className="flex h-screen w-full">
      {/* SideNavBar */}
      <nav className="fixed left-0 top-0 h-screen w-64 flex flex-col p-md z-50 bg-surface-container-low border-r border-outline-variant hidden md:flex">
      {/* Header */}
      <div className="flex items-center gap-sm mb-xl px-sm pt-sm">
      <div className="w-8 h-8 rounded-DEFAULT bg-primary-container flex items-center justify-center shrink-0">
      <span className="material-symbols-outlined text-on-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>eco</span>
      </div>
      <div className="flex flex-col">
      <span className="font-h1 text-h1 font-black text-primary leading-none">BioControl</span>
      <span className="font-label-md text-label-md text-on-surface-variant">V2.4 Active</span>
      </div>
      </div>
      {/* Tabs */}
      <div className="flex flex-col gap-unit flex-1">
      <a className="flex items-center gap-md px-md py-sm scale-98 active:scale-95 duration-100 hover:bg-surface-container-highest transition-all text-primary bg-secondary-container rounded-lg font-bold" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>dashboard</span>
      <span className="font-label-md text-label-md">Overview</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm scale-98 active:scale-95 duration-100 hover:bg-surface-container-highest transition-all text-on-surface-variant font-medium rounded-lg" href="#">
      <span className="material-symbols-outlined">assignment</span>
      <span className="font-label-md text-label-md">Task Board</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm scale-98 active:scale-95 duration-100 hover:bg-surface-container-highest transition-all text-on-surface-variant font-medium rounded-lg" href="#">
      <span className="material-symbols-outlined">precision_manufacturing</span>
      <span className="font-label-md text-label-md">Equipment</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm scale-98 active:scale-95 duration-100 hover:bg-surface-container-highest transition-all text-on-surface-variant font-medium rounded-lg" href="#">
      <span className="material-symbols-outlined">history</span>
      <span className="font-label-md text-label-md">Maintenance Log</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm scale-98 active:scale-95 duration-100 hover:bg-surface-container-highest transition-all text-on-surface-variant font-medium rounded-lg mt-auto" href="#">
      <span className="material-symbols-outlined">settings</span>
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm scale-98 active:scale-95 duration-100 hover:bg-surface-container-highest transition-all text-on-surface-variant font-medium rounded-lg" href="#">
      <span className="material-symbols-outlined">account_circle</span>
      <span className="font-label-md text-label-md">Profile</span>
      </a>
      </div>
      </nav>
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-64 h-full relative">
      {/* TopNavBar */}
      <header className="flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant shrink-0">
      <div className="flex items-center gap-md">
      <span className="md:hidden material-symbols-outlined cursor-pointer text-on-surface hover:text-primary transition-colors">menu</span>
      <h1 className="font-h2 text-h2 text-primary tracking-tight md:hidden">BioControl Console</h1>
      {/* Search Bar (on_left configuration) */}
      <div className="hidden md:flex items-center bg-surface-container-high border border-outline-variant rounded-DEFAULT px-sm py-unit w-64 focus-within:border-primary transition-colors">
      <span className="material-symbols-outlined text-on-surface-variant mr-xs text-[18px]">search</span>
      <input className="bg-transparent border-none outline-none text-on-surface font-body-sm text-body-sm w-full placeholder:text-on-surface-variant/50 focus:ring-0" placeholder="Search systems..." type="text" />
      </div>
      </div>
      <div className="flex items-center gap-sm">
      <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80">
      <span className="material-symbols-outlined">notifications</span>
      </button>
      <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80">
      <span className="material-symbols-outlined">help</span>
      </button>
      <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80">
      <span className="material-symbols-outlined">apps</span>
      </button>
      <div className="w-8 h-8 rounded-full bg-surface-variant border border-outline-variant ml-sm overflow-hidden flex items-center justify-center shrink-0">
      <span className="material-symbols-outlined text-on-surface-variant">person</span>
      </div>
      </div>
      </header>
      {/* Error State Canvas */}
      <main className="flex-1 overflow-y-auto flex items-center justify-center p-lg relative">
      {/* Subtle background glow behind the card */}
      <div className="absolute w-[600px] h-[600px] bg-error-container/10 rounded-full blur-[100px] pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
      {/* Glassmorphism/Bento-style Error Card */}
      <div className="relative bg-surface border border-outline-variant rounded-xl p-xl flex flex-col items-center max-w-md w-full text-center shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-md z-10 before:absolute before:inset-0 before:rounded-xl before:border before:border-error/20 before:pointer-events-none before:transition-all">
      {/* Non-alarming Illustration */}
      <div className="w-48 h-32 mb-xl rounded-lg overflow-hidden relative border border-outline-variant/50 bg-surface-container-lowest">
      <img alt="Abstract Data Storage Illustration" className="w-full h-full object-cover opacity-70 mix-blend-luminosity" data-alt="A sophisticated, minimalist 3D rendering of server hardware components gently floating in a dark, moody void. The palette consists of deep slate grays and midnight blues, adhering to a high-end dark mode aesthetic. A soft, subtle ember-colored light emanates from a disconnected port, signifying a mild interruption without conveying panic. The overall mood is precise, technical, and dependably calm." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcOBFxFImhQ2-TNKFXG-dFo6Z4DsuOTxCyQSSMBSp3cVbZxpXvzRrveUV9BSyD68raZpes_a2dXT0ywv_iHZd1tN-S1vE-M2SXjUkyxyIVRHXke04UA8243EmrbRInIRfiwIn-t33J8CO2r89soq7vRdGMS33tNSKcrAoiLqjoABK-1g04-hQgvvKFDH-xcSrlk_w_k0Pl0jZRJR-NusCTUWHiw2FPq18PalaVzVj5ETTYa8WrruOi1j1jLPJ17-b9mCDCl8HbjEk" />
      {/* Overlay icon for immediate semantic meaning */}
      <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-[2px]">
      <div className="w-12 h-12 rounded-full bg-surface/80 border border-outline-variant flex items-center justify-center shadow-lg">
      <span className="material-symbols-outlined text-error" style={{fontVariationSettings: "'wght' 300"}}>cloud_off</span>
      </div>
      </div>
      </div>
      {/* Typography */}
      <div className="mb-xl w-full">
      <div className="flex items-center justify-center gap-xs mb-sm">
      <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
      <span className="font-mono-data text-mono-data text-error tracking-widest uppercase text-[10px]">System Interrupt</span>
      </div>
      <h2 className="font-h1 text-h1 text-on-surface mb-xs">Persistence Failure</h2>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-[280px] mx-auto">
                                  Unable to sync with local storage.
                              </p>
      </div>
      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-md w-full justify-center">
      <button className="bg-primary-container text-on-primary-container font-label-md text-label-md px-lg py-sm rounded-DEFAULT hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-sm active:scale-95 duration-100 shadow-md">
      <span className="material-symbols-outlined text-[18px]">sync</span>
                                  Retry
                              </button>
      <button className="bg-transparent border border-outline text-on-surface font-label-md text-label-md px-lg py-sm rounded-DEFAULT hover:bg-surface-variant hover:border-outline-variant transition-colors flex items-center justify-center gap-sm active:scale-95 duration-100">
      <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
                                  Clear Cache &amp; Reset
                              </button>
      </div>
      {/* Technical details (Utilitarian touch) */}
      <div className="mt-lg pt-md border-t border-outline-variant w-full text-left">
      <p className="font-mono-data text-[10px] text-on-surface-variant/60 flex items-center gap-sm">
      <span className="material-symbols-outlined text-[12px]">info</span>
                                  ERR_IDX_DB_QUOTA_EXCEEDED | 0x8A002C
                              </p>
      </div>
      </div>
      </main>
      </div>
      </div>
    </>
  );
}
