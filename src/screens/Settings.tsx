// AUTO-GENERATED from Stitch HTML — preserve visual intent, refine when needed
// Screen: Settings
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

export interface SettingsProps {
  onClose?: () => void;
  onBack?: () => void;
  onNavigate?: ScreenCallback;
  onAction?: ScreenCallback;
  state?: unknown;
}

export function Settings(_props: SettingsProps = {}) {
  return (
    <>
      {/* Shared Component: SideNavBar */}
      <nav className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col p-md z-50 bg-surface-container-low dark:bg-surface-container-low border-r border-outline-variant flat no shadows">
      {/* Header */}
      <div className="flex items-center gap-md mb-xl px-sm">
      <div className="w-8 h-8 rounded-DEFAULT bg-primary-container flex items-center justify-center shrink-0">
      <span className="material-symbols-fill text-on-primary-container" style={{fontSize: "20px"}}>compost</span>
      </div>
      <div className="flex flex-col">
      <span className="font-h1 text-h1 font-black text-primary tracking-tight">BioControl</span>
      <span className="font-label-md text-label-md text-on-surface-variant">V2.4 Active</span>
      </div>
      </div>
      {/* Navigation Links */}
      <ul className="flex flex-col gap-xs flex-1">
      {/* Overview (Inactive) */}
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer" href="#">
      <span className="material-symbols-outlined text-[20px]">dashboard</span>
      <span className="font-label-md text-label-md">Overview</span>
      </a>
      </li>
      {/* Task Board (Inactive) */}
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer" href="#">
      <span className="material-symbols-outlined text-[20px]">assignment</span>
      <span className="font-label-md text-label-md">Task Board</span>
      </a>
      </li>
      {/* Equipment (Inactive) */}
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer" href="#">
      <span className="material-symbols-outlined text-[20px]">precision_manufacturing</span>
      <span className="font-label-md text-label-md">Equipment</span>
      </a>
      </li>
      {/* Maintenance Log (Inactive) */}
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer" href="#">
      <span className="material-symbols-outlined text-[20px]">history</span>
      <span className="font-label-md text-label-md">Maintenance Log</span>
      </a>
      </li>
      {/* Settings (ACTIVE) */}
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-primary bg-secondary-container dark:bg-secondary-container font-bold hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer" href="#">
      <span className="material-symbols-outlined text-[20px]">settings</span>
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      </li>
      {/* Profile (Inactive) */}
      <li className="mt-auto">
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100 cursor-pointer" href="#">
      <span className="material-symbols-outlined text-[20px]">account_circle</span>
      <span className="font-label-md text-label-md">Profile</span>
      </a>
      </li>
      </ul>
      </nav>
      {/* Main Content Wrapper */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
      {/* Shared Component: TopNavBar */}
      <header className="flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface dark:bg-surface border-b border-outline-variant flat no shadows">
      {/* Left Side: Brand/Search */}
      <div className="flex items-center gap-lg">
      <span className="font-h2 text-h2 text-primary tracking-tight">BioControl Console</span>
      <div className="hidden lg:flex items-center bg-surface-container border border-outline-variant rounded-DEFAULT px-md py-sm h-10 w-64 focus-within:border-primary transition-colors">
      <span className="material-symbols-outlined text-on-surface-variant mr-sm text-[18px]">search</span>
      <input className="bg-transparent border-none outline-none text-on-surface font-body-sm text-body-sm w-full placeholder-on-surface-variant/50 focus:ring-0 p-0" placeholder="Search telemetry..." type="text" />
      </div>
      </div>
      {/* Right Side: Actions & Profile */}
      <div className="flex items-center gap-sm">
      {/* Notifications */}
      <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80 relative">
      <span className="material-symbols-outlined">notifications</span>
      <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
      </button>
      {/* Help */}
      <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80">
      <span className="material-symbols-outlined">help</span>
      </button>
      {/* Apps */}
      <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-variant transition-colors cursor-pointer active:opacity-80">
      <span className="material-symbols-outlined">apps</span>
      </button>
      {/* Profile Image */}
      <div className="ml-sm w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant overflow-hidden cursor-pointer shrink-0">
      <img alt="Operator Profile" className="w-full h-full object-cover" data-alt="A close-up, dimly lit portrait of a serious male professional looking slightly off-camera, wearing a dark technical jacket. The lighting is cool and desaturated, fitting a high-tech, utilitarian environment. The background is a blurred dark slate grey." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDilC8YzlEcc8_wAUFi-Qdl7OYQc1PDXDOVKSoF8UEX9Qaw70TqaV69lsviQRjEFBHu7sa3xZ59E3D8gB1gVw1puO-ueXY0PSudPF7z3g3dIpRi_wp_8UyiH7VVhXBKJYN2HlGaorWU4qrx1hOBYmiT-SlVivZC-NF4xZAwwDjgjNDq0BSrtUjaCyK-04SwJD6MH354EWi_TCuaIDxbfI_QH39mFVP07EvgoXs_oGFdoReT_Q-j1fJstDDvO18jgZqQlgTo0QRPmcY" />
      </div>
      </div>
      </header>
      {/* Canvas Area */}
      <main className="flex-1 p-container-margin w-full max-w-[1200px] mx-auto flex flex-col gap-lg">
      {/* Page Header */}
      <div className="flex flex-col gap-xs mb-md">
      <h1 className="font-display text-display text-on-surface tracking-tight">System Configuration</h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">Manage global operational parameters, notification thresholds, and external integration endpoints for the BioControl ecosystem.</p>
      </div>
      {/* Custom Tabs (Settings specific) */}
      <div className="flex items-center border-b border-outline-variant w-full gap-lg px-sm">
      {/* Active Tab */}
      <button className="pb-sm border-b-2 border-primary text-primary font-label-md text-label-md uppercase tracking-wider relative top-[1px]">
                          General
                      </button>
      {/* Inactive Tabs */}
      <button className="pb-sm border-b-2 border-transparent text-on-surface-variant hover:text-on-surface transition-colors font-label-md text-label-md uppercase tracking-wider">
                          Notifications
                      </button>
      <button className="pb-sm border-b-2 border-transparent text-on-surface-variant hover:text-on-surface transition-colors font-label-md text-label-md uppercase tracking-wider">
                          Storage
                      </button>
      <button className="pb-sm border-b-2 border-transparent text-on-surface-variant hover:text-on-surface transition-colors font-label-md text-label-md uppercase tracking-wider">
                          System Integration
                      </button>
      </div>
      {/* Bento Grid Settings Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg mt-sm">
      {/* Left Column (Wider for primary settings) */}
      <div className="lg:col-span-8 flex flex-col gap-lg">
      {/* Card 1: Operational Modes */}
      <section className="bg-surface-container border border-outline-variant rounded-xl flex flex-col overflow-hidden">
      <div className="px-lg py-md border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
      <h2 className="font-h2 text-h2 text-on-surface">Climate Operational Modes</h2>
      <span className="font-mono-data text-mono-data text-on-surface-variant bg-surface px-sm py-xs rounded-DEFAULT border border-outline-variant">ZONE_ALL</span>
      </div>
      <div className="flex flex-col divide-y divide-outline-variant/50">
      {/* Setting Row */}
      <div className="px-lg py-md flex items-center justify-between hover:bg-surface-container-highest transition-colors">
      <div className="flex flex-col gap-xs pr-lg">
      <span className="font-label-md text-label-md text-on-surface">Autonomous Ventilation</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">Allow system to actuate roof vents based on dynamic CO2 and thermal thresholds without manual confirmation.</span>
      </div>
      {/* Custom Toggle (Active) */}
      <label className="relative inline-flex items-center cursor-pointer shrink-0">
      <input checked={true} className="sr-only peer" type="checkbox" value="" />
      <div className="w-10 h-5 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-outline after:border-outline after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container peer-checked:after:bg-on-primary-container"></div>
      </label>
      </div>
      {/* Setting Row */}
      <div className="px-lg py-md flex items-center justify-between hover:bg-surface-container-highest transition-colors">
      <div className="flex flex-col gap-xs pr-lg">
      <span className="font-label-md text-label-md text-on-surface">Emergency Humidity Override</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">Automatically engage heavy dehumidification protocols if relative humidity exceeds 85% for &gt;10 minutes.</span>
      </div>
      {/* Custom Toggle (Active) */}
      <label className="relative inline-flex items-center cursor-pointer shrink-0">
      <input checked={true} className="sr-only peer" type="checkbox" value="" />
      <div className="w-10 h-5 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-outline after:border-outline after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container peer-checked:after:bg-on-primary-container"></div>
      </label>
      </div>
      {/* Setting Row */}
      <div className="px-lg py-md flex items-center justify-between hover:bg-surface-container-highest transition-colors">
      <div className="flex flex-col gap-xs pr-lg">
      <span className="font-label-md text-label-md text-on-surface">Strict Photoperiod Enforcement</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">Lock out manual lighting controls during designated 'Dark Phase' schedules.</span>
      </div>
      {/* Custom Toggle (Inactive) */}
      <label className="relative inline-flex items-center cursor-pointer shrink-0">
      <input className="sr-only peer" type="checkbox" value="" />
      <div className="w-10 h-5 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-outline after:border-outline after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container peer-checked:after:bg-on-primary-container"></div>
      </label>
      </div>
      </div>
      </section>
      {/* Card 2: Telemetry Standards */}
      <section className="bg-surface-container border border-outline-variant rounded-xl flex flex-col overflow-hidden">
      <div className="px-lg py-md border-b border-outline-variant bg-surface-container-low">
      <h2 className="font-h2 text-h2 text-on-surface">Telemetry Standards</h2>
      </div>
      <div className="p-lg grid grid-cols-1 md:grid-cols-2 gap-md">
      {/* Input Field */}
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant">Temperature Scale</label>
      <select className="bg-surface border border-outline-variant rounded-DEFAULT px-md py-sm text-on-surface font-body-md text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none w-full">
      <option value="celsius">Celsius (°C)</option>
      <option value="fahrenheit">Fahrenheit (°F)</option>
      <option value="kelvin">Kelvin (K)</option>
      </select>
      </div>
      {/* Input Field */}
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant">Liquid Volume Measurement</label>
      <select className="bg-surface border border-outline-variant rounded-DEFAULT px-md py-sm text-on-surface font-body-md text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none w-full">
      <option value="liters">Liters (L)</option>
      <option value="gallons">Gallons (Gal)</option>
      </select>
      </div>
      {/* Input Field */}
      <div className="flex flex-col gap-xs md:col-span-2">
      <label className="font-label-md text-label-md text-on-surface-variant">Data Aggregation Interval</label>
      <select className="bg-surface border border-outline-variant rounded-DEFAULT px-md py-sm text-on-surface font-body-md text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none w-full">
      <option value="1m">1 Minute (High Density)</option>
      <option selected={true} value="5m">5 Minutes (Standard)</option>
      <option value="15m">15 Minutes (Low Bandwidth)</option>
      <option value="1h">1 Hour (Archival)</option>
      </select>
      </div>
      </div>
      </section>
      </div>
      {/* Right Column (Narrow for supplementary settings) */}
      <div className="lg:col-span-4 flex flex-col gap-lg">
      {/* Card 3: Security & Access */}
      <section className="bg-surface-container border border-outline-variant rounded-xl flex flex-col overflow-hidden">
      <div className="px-lg py-md border-b border-outline-variant bg-surface-container-low">
      <h2 className="font-h2 text-h2 text-on-surface">Terminal Security</h2>
      </div>
      <div className="flex flex-col p-lg gap-md">
      {/* Toggle */}
      <div className="flex items-center justify-between">
      <span className="font-label-md text-label-md text-on-surface">Strict Terminal Lock</span>
      <label className="relative inline-flex items-center cursor-pointer shrink-0">
      <input checked={true} className="sr-only peer" type="checkbox" value="" />
      <div className="w-10 h-5 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-outline after:border-outline after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container peer-checked:after:bg-on-primary-container"></div>
      </label>
      </div>
      {/* Input */}
      <div className="flex flex-col gap-xs pt-sm border-t border-outline-variant/50">
      <label className="font-label-md text-label-md text-on-surface-variant">Session Timeout (Minutes)</label>
      <input className="bg-surface border border-outline-variant rounded-DEFAULT px-md py-sm text-on-surface font-mono-data text-mono-data focus:border-primary focus:ring-1 focus:ring-primary outline-none w-full" type="number" value="15" />
      </div>
      </div>
      </section>
      {/* Card 4: Hardware Maintenance */}
      <section className="bg-surface-container border border-outline-variant rounded-xl flex flex-col overflow-hidden">
      <div className="px-lg py-md border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
      <h2 className="font-h2 text-h2 text-on-surface">Hardware Diagnostics</h2>
      <span className="material-symbols-outlined text-outline">memory</span>
      </div>
      <div className="p-lg flex flex-col gap-md">
      <p className="font-body-sm text-body-sm text-on-surface-variant">Run a full low-level diagnostic on connected PLCs and sensor arrays. This process may interrupt active data logging for up to 2 minutes.</p>
      <button className="w-full py-sm border border-outline-variant rounded-DEFAULT font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors flex items-center justify-center gap-xs">
      <span className="material-symbols-outlined text-[18px]">play_circle</span>
                                      Initialize Scan
                                  </button>
      </div>
      </section>
      </div>
      </div>
      {/* Action Footer */}
      <div className="mt-md pt-lg border-t border-outline-variant flex justify-end gap-md">
      <button className="px-lg py-sm rounded-DEFAULT border border-outline-variant text-on-surface font-label-md text-label-md hover:bg-surface-variant transition-colors">
                          Discard Changes
                      </button>
      <button className="px-lg py-sm rounded-DEFAULT bg-primary-container text-on-primary-container font-label-md text-label-md hover:bg-primary hover:text-on-primary transition-colors flex items-center gap-xs">
      <span className="material-symbols-outlined text-[18px]">save</span>
                          Apply Configuration
                      </button>
      </div>
      </main>
      </div>
    </>
  );
}
