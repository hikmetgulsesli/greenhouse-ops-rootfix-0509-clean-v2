// AUTO-GENERATED from Stitch HTML — preserve visual intent, refine when needed
// Screen: Task Board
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

export interface TaskBoardProps {
  onClose?: () => void;
  onBack?: () => void;
  onNavigate?: ScreenCallback;
  onAction?: ScreenCallback;
  state?: unknown;
}

export function TaskBoard(_props: TaskBoardProps = {}) {
  return (
    <>
      {/* SideNavBar (Shared Component) */}
      <nav className="fixed left-0 top-0 h-screen w-64 flex flex-col p-md z-50 bg-surface-container-low border-r border-outline-variant">
      {/* Header */}
      <div className="flex items-center gap-sm mb-xl px-sm">
      <div className="w-8 h-8 rounded bg-primary-container flex items-center justify-center shrink-0">
      <span className="material-symbols-outlined text-on-primary-container" data-icon="eco">eco</span>
      </div>
      <div className="flex flex-col">
      <span className="font-h1 text-h1 font-black text-primary leading-none tracking-tight">BioControl</span>
      <span className="font-label-md text-label-md text-outline leading-none mt-xs">V2.4 Active</span>
      </div>
      </div>
      {/* Navigation Links */}
      <div className="flex flex-col gap-xs flex-1">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
      <span className="font-label-md text-label-md">Overview</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-primary bg-secondary-container font-bold scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="assignment" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>assignment</span>
      <span className="font-label-md text-label-md">Task Board</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="precision_manufacturing">precision_manufacturing</span>
      <span className="font-label-md text-label-md">Equipment</span>
      </a>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" data-icon="history">history</span>
      <span className="font-label-md text-label-md">Maintenance Log</span>
      </a>
      </div>
      {/* Bottom Links */}
      <div className="flex flex-col gap-xs mt-auto pt-md border-t border-outline-variant">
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
      {/* Main Content Area */}
      <main className="ml-64 flex-1 flex flex-col h-screen relative">
      {/* TopNavBar (Shared Component) */}
      <header className="flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant shrink-0">
      {/* Left: Brand / Search */}
      <div className="flex items-center gap-xl">
      <span className="font-h2 text-h2 text-primary tracking-tight">BioControl Console</span>
      <div className="relative hidden lg:block w-64">
      <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline text-body-lg" data-icon="search">search</span>
      <input className="w-full bg-surface-container-high border border-outline-variant rounded py-sm pl-xl pr-sm font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="Search tasks, equipment ID..." type="text" />
      </div>
      </div>
      {/* Right: Actions */}
      <div className="flex items-center gap-sm">
      <button className="p-sm rounded-full text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 flex items-center justify-center">
      <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
      </button>
      <button className="p-sm rounded-full text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 flex items-center justify-center">
      <span className="material-symbols-outlined" data-icon="help">help</span>
      </button>
      <button className="p-sm rounded-full text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 flex items-center justify-center mr-sm">
      <span className="material-symbols-outlined" data-icon="apps">apps</span>
      </button>
      <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant overflow-hidden shrink-0 cursor-pointer">
      <img alt="Operator Profile" className="w-full h-full object-cover" data-alt="A close-up, professionally lit headshot of a male technician in a dark, high-tech control room environment. He wears a subtle, dark uniform. The lighting is cool, leaning into blues and crisp whites, reflecting off a digital console out of frame. Utilitarian, focused, and dependable aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvpbev2kC13Ho69MbmhTnDjdd2K-uT6Xl3EZYBiXDlYQr1lOUCDalZesNRrnLcKNQijqvm246kl847CIZooHh1b4i6NZoCuIawxUC8wpQBmu5ubQY-hFtJOOdMaXhEEG-_tZXM8cHHqZ2pI8qUkEkhU_Xdn-JeaWZno83RHwgtgIL5cJ_azR1kBYkjdE4k0jgC2SNfVgBj6XQjRwDVVOnPLBE63ZI88paJs6ZyMj-o0PLFi11GKj4DReWk5I8hbysUOAjjQI8UZdc" />
      </div>
      </div>
      </header>
      {/* Board Toolbar */}
      <div className="px-lg py-md flex items-center justify-between shrink-0 border-b border-outline-variant bg-surface-dim">
      <div className="flex items-center gap-md">
      <h1 className="font-h1 text-h1 text-on-surface">Operational Task Board</h1>
      <span className="bg-surface-container-high text-on-surface-variant font-mono-data text-mono-data px-sm py-xs rounded border border-outline-variant">Zone Alpha</span>
      </div>
      <div className="flex items-center gap-md">
      <div className="flex bg-surface-container border border-outline-variant rounded p-[2px]">
      <button className="px-md py-xs rounded bg-surface-variant text-on-surface font-label-md text-label-md shadow-sm">Board</button>
      <button className="px-md py-xs rounded text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors">List</button>
      </div>
      <button className="bg-primary text-on-primary font-label-md text-label-md px-md py-sm rounded flex items-center gap-xs hover:bg-primary-fixed transition-colors shadow-sm">
      <span className="material-symbols-outlined text-body-lg leading-none" data-icon="add">add</span>
                          New Task
                      </button>
      </div>
      </div>
      {/* Kanban Canvas */}
      <div className="flex-1 overflow-x-auto no-scrollbar bg-background p-lg">
      <div className="flex gap-md h-full min-w-max">
      {/* Column: To Do */}
      <div className="w-[340px] flex-none flex flex-col bg-surface-container-low rounded-lg border border-outline-variant overflow-hidden">
      <div className="p-md border-b border-outline-variant flex items-center justify-between shrink-0 bg-surface">
      <div className="flex items-center gap-sm">
      <span className="w-2 h-2 rounded-full bg-outline"></span>
      <h2 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">To Do</h2>
      </div>
      <span className="font-mono-data text-mono-data text-on-surface-variant bg-surface-container-highest px-xs py-[2px] rounded">3</span>
      </div>
      <div className="p-sm flex flex-col gap-sm overflow-y-auto task-column h-full">
      {/* Task Card: High Priority */}
      <div className="bg-surface p-md rounded border border-outline-variant flex flex-col gap-sm hover:border-primary transition-colors cursor-grab active:cursor-grabbing group shadow-sm">
      <div className="flex items-start justify-between">
      <div className="flex gap-xs">
      <span className="px-xs py-[2px] rounded bg-error-container text-on-error-container font-label-md text-[10px] uppercase leading-tight tracking-wider">High</span>
      <span className="px-xs py-[2px] rounded bg-surface-container-high text-on-surface-variant font-label-md text-[10px] uppercase leading-tight tracking-wider border border-outline-variant">Sensors</span>
      </div>
      <button className="text-outline hover:text-on-surface opacity-0 group-hover:opacity-100 transition-opacity"><span className="material-symbols-outlined text-body-lg" data-icon="more_horiz">more_horiz</span></button>
      </div>
      <div>
      <h3 className="font-h2 text-h2 text-on-surface leading-tight mb-xs">Recalibrate Nutrient Dosing Pumps</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">Pumps A and C in Sector 4 are reporting a 5% deviation from target EC levels. Requires manual override and flush sequence.</p>
      </div>
      <div className="mt-xs flex items-center justify-between pt-sm border-t border-outline-variant">
      <div className="flex items-center gap-xs">
      <span className="material-symbols-outlined text-outline text-body-sm" data-icon="calendar_today">calendar_today</span>
      <span className="font-mono-data text-body-sm text-error font-medium">Today 14:00</span>
      </div>
      <div className="flex -space-x-2">
      <div className="w-6 h-6 rounded-full bg-surface-container-highest border border-surface overflow-hidden">
      <img alt="Tech" className="w-full h-full object-cover" data-alt="A crisp, high-contrast headshot of a female engineer in a sterile, dark technological environment. Cool blue accent lighting highlights her focused expression. She wears a minimalist dark grey technical uniform. The aesthetic is modern corporate, precise, and utilitarian." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmiObG8nuUrZ9NCMg2bBlPgyxTyV9Khd7Vi4lflzWOwR_Fe19hA4VoCtWs96kITW3YzlwsQZYXcx2PXafPz1DaZ7ZSTfJV06AeOThzAKgQYhLOWOUVEqFbTm5lZ4XA6Brr5zDzwxghH1J9vriqDB66M6XanRMLHEy74Fi8TaN4NdM8EaSsFVa070lZ0Xbnl4o_61TqQsglViXW-bcpQ_TVvRk6w9Ki6DTAjYgmwbGiBCZDEbJl4efubkG2AD8GiirKkAgLu7LK4jw" />
      </div>
      </div>
      </div>
      </div>
      {/* Task Card: Medium Priority */}
      <div className="bg-surface p-md rounded border border-outline-variant flex flex-col gap-sm hover:border-primary transition-colors cursor-grab active:cursor-grabbing group shadow-sm">
      <div className="flex items-start justify-between">
      <div className="flex gap-xs">
      <span className="px-xs py-[2px] rounded bg-tertiary-container text-on-tertiary-container font-label-md text-[10px] uppercase leading-tight tracking-wider">Med</span>
      <span className="px-xs py-[2px] rounded bg-surface-container-high text-on-surface-variant font-label-md text-[10px] uppercase leading-tight tracking-wider border border-outline-variant">Lighting</span>
      </div>
      <button className="text-outline hover:text-on-surface opacity-0 group-hover:opacity-100 transition-opacity"><span className="material-symbols-outlined text-body-lg" data-icon="more_horiz">more_horiz</span></button>
      </div>
      <div>
      <h3 className="font-h2 text-h2 text-on-surface leading-tight mb-xs">Replace LED Array Array-B2</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">Spectrum analyzer shows a drop in deep red wavelengths. Swap out the modular unit and return the old one for diagnostics.</p>
      </div>
      <div className="mt-xs flex items-center justify-between pt-sm border-t border-outline-variant">
      <div className="flex items-center gap-xs">
      <span className="material-symbols-outlined text-outline text-body-sm" data-icon="calendar_today">calendar_today</span>
      <span className="font-mono-data text-body-sm text-on-surface-variant">Tomorrow</span>
      </div>
      <div className="flex -space-x-2">
      <div className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container border border-surface flex items-center justify-center font-label-md text-[10px]">
                                              JS
                                          </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Column: In Progress */}
      <div className="w-[340px] flex-none flex flex-col bg-surface-container-low rounded-lg border border-outline-variant overflow-hidden">
      <div className="p-md border-b border-outline-variant flex items-center justify-between shrink-0 bg-surface">
      <div className="flex items-center gap-sm">
      <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
      <h2 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">In Progress</h2>
      </div>
      <span className="font-mono-data text-mono-data text-on-surface-variant bg-surface-container-highest px-xs py-[2px] rounded">1</span>
      </div>
      <div className="p-sm flex flex-col gap-sm overflow-y-auto task-column h-full">
      {/* Task Card: Low Priority */}
      <div className="bg-surface p-md rounded border border-primary flex flex-col gap-sm hover:border-primary-fixed transition-colors cursor-grab active:cursor-grabbing shadow-sm relative overflow-hidden">
      {/* Active indicator strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
      <div className="flex items-start justify-between pl-xs">
      <div className="flex gap-xs">
      <span className="px-xs py-[2px] rounded bg-secondary-container text-on-secondary-container font-label-md text-[10px] uppercase leading-tight tracking-wider">Low</span>
      <span className="px-xs py-[2px] rounded bg-surface-container-high text-on-surface-variant font-label-md text-[10px] uppercase leading-tight tracking-wider border border-outline-variant">HVAC</span>
      </div>
      <button className="text-outline hover:text-on-surface"><span className="material-symbols-outlined text-body-lg" data-icon="more_horiz">more_horiz</span></button>
      </div>
      <div className="pl-xs">
      <h3 className="font-h2 text-h2 text-on-surface leading-tight mb-xs">Filter Replacement - Main Intake</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">Standard quarterly replacement of HEPA filters in the central circulation hub. Log the pressure differential post-swap.</p>
      {/* Subtasks / Progress */}
      <div className="mt-md flex flex-col gap-xs">
      <div className="flex items-center justify-between font-mono-data text-[10px] text-on-surface-variant">
      <span>Progress</span>
      <span>50%</span>
      </div>
      <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
      <div className="w-1/2 h-full bg-primary rounded-full"></div>
      </div>
      </div>
      </div>
      <div className="mt-xs flex items-center justify-between pt-sm border-t border-outline-variant pl-xs">
      <div className="flex items-center gap-xs">
      <span className="material-symbols-outlined text-outline text-body-sm" data-icon="schedule">schedule</span>
      <span className="font-mono-data text-body-sm text-primary">Working...</span>
      </div>
      <div className="flex -space-x-2">
      <div className="w-6 h-6 rounded-full bg-surface-container-highest border border-surface overflow-hidden">
      <img alt="Operator Profile" className="w-full h-full object-cover" data-alt="A close-up, professionally lit headshot of a male technician in a dark, high-tech control room environment. He wears a subtle, dark uniform. The lighting is cool, leaning into blues and crisp whites, reflecting off a digital console out of frame. Utilitarian, focused, and dependable aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSa4GfXf-uislbaXgn7fVc8atxH5_WCPJ93xOjxF-yZmjdTlkwCEZtO8Lqd9VCRehPFsXMi-Hv1yY87NOzRGa2IlChan_JDuBv_b6Qv9jSbwmtD5EgjEPoC4s_4cEcI4BckmdP1-cUWpbSPSluK5uvCnjggcfzWpTQGvbyESTvOE0DKR6H-TGLCKSmbr23P1UMs2n7DovOW0AE3rfLB8MpI52eOquB7kWrN166nlZJYpQoVO-wMG1ARJOuGIcGGfbKqilLjynHutA" />
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Column: Review */}
      <div className="w-[340px] flex-none flex flex-col bg-surface-container-low rounded-lg border border-outline-variant overflow-hidden">
      <div className="p-md border-b border-outline-variant flex items-center justify-between shrink-0 bg-surface">
      <div className="flex items-center gap-sm">
      <span className="w-2 h-2 rounded-full bg-tertiary"></span>
      <h2 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Review</h2>
      </div>
      <span className="font-mono-data text-mono-data text-on-surface-variant bg-surface-container-highest px-xs py-[2px] rounded">1</span>
      </div>
      <div className="p-sm flex flex-col gap-sm overflow-y-auto task-column h-full">
      {/* Task Card: Under Review */}
      <div className="bg-surface-container-high p-md rounded border border-outline-variant flex flex-col gap-sm opacity-90 hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing group shadow-sm">
      <div className="flex items-start justify-between">
      <div className="flex gap-xs">
      <span className="px-xs py-[2px] rounded bg-error-container text-on-error-container font-label-md text-[10px] uppercase leading-tight tracking-wider">High</span>
      <span className="px-xs py-[2px] rounded bg-surface-container-high text-on-surface-variant font-label-md text-[10px] uppercase leading-tight tracking-wider border border-outline-variant">Software</span>
      </div>
      <span className="material-symbols-outlined text-tertiary text-body-lg" data-icon="policy">policy</span>
      </div>
      <div>
      <h3 className="font-h2 text-h2 text-on-surface leading-tight mb-xs">Firmware Update v2.4.1 deployment</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">Awaiting supervisor sign-off before pushing the patch to the micro-climate controllers in Zone Beta.</p>
      </div>
      <div className="mt-xs flex items-center justify-between pt-sm border-t border-outline-variant">
      <div className="flex items-center gap-xs">
      <span className="material-symbols-outlined text-outline text-body-sm" data-icon="verified_user">verified_user</span>
      <span className="font-mono-data text-body-sm text-tertiary">Awaiting Auth</span>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Column: Done */}
      <div className="w-[340px] flex-none flex flex-col bg-surface-container-low rounded-lg border border-outline-variant overflow-hidden opacity-80">
      <div className="p-md border-b border-outline-variant flex items-center justify-between shrink-0 bg-surface">
      <div className="flex items-center gap-sm">
      <span className="w-2 h-2 rounded-full bg-outline"></span>
      <h2 className="font-label-md text-label-md text-outline uppercase tracking-wider">Done</h2>
      </div>
      <span className="font-mono-data text-mono-data text-outline bg-surface-container-highest px-xs py-[2px] rounded">12</span>
      </div>
      <div className="p-sm flex flex-col gap-sm overflow-y-auto task-column h-full">
      {/* Task Card: Completed */}
      <div className="bg-surface-container p-md rounded border border-outline-variant/50 flex flex-col gap-sm shadow-sm relative">
      {/* Overlay to make it look "done" */}
      <div className="absolute inset-0 bg-background/20 rounded pointer-events-none"></div>
      <div className="flex items-start justify-between">
      <div className="flex gap-xs">
      <span className="px-xs py-[2px] rounded bg-secondary-container/50 text-on-secondary-container/70 font-label-md text-[10px] uppercase leading-tight tracking-wider">Med</span>
      </div>
      <span className="material-symbols-outlined text-outline" data-icon="check_circle">check_circle</span>
      </div>
      <div>
      <h3 className="font-h2 text-h2 text-on-surface-variant line-through leading-tight mb-xs">Reseed Propagation Trays (Batch 402)</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant/70 line-clamp-1">Completed seeding protocol for basil varietals.</p>
      </div>
      <div className="mt-xs flex items-center justify-between pt-sm border-t border-outline-variant/50">
      <div className="flex items-center gap-xs">
      <span className="font-mono-data text-body-sm text-outline">Oct 24, 08:30</span>
      </div>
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
