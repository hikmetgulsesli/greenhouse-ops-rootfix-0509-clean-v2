// AUTO-GENERATED from Stitch HTML — preserve visual intent, refine when needed
// Screen: Profile/Account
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

export interface ProfileaccountProps {
  onClose?: () => void;
  onBack?: () => void;
  onNavigate?: ScreenCallback;
  onAction?: ScreenCallback;
  state?: unknown;
}

export function Profileaccount(_props: ProfileaccountProps = {}) {
  return (
    <>
      {/* SideNavBar (WEB) */}
      <nav className="hidden md:flex flex-col fixed left-0 top-0 h-screen w-64 p-md z-50 bg-surface-container-low border-r border-outline-variant">
      <div className="mb-xl px-sm">
      <h1 className="font-h1 text-h1 font-black text-primary">BioControl</h1>
      <p className="font-label-md text-label-md text-on-surface-variant mt-xs">V2.4 Active</p>
      </div>
      <ul className="flex flex-col gap-sm flex-1">
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>dashboard</span>
      <span className="font-label-md text-label-md">Overview</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>assignment</span>
      <span className="font-label-md text-label-md">Task Board</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>precision_manufacturing</span>
      <span className="font-label-md text-label-md">Equipment</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>history</span>
      <span className="font-label-md text-label-md">Maintenance Log</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant font-medium hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>settings</span>
      <span className="font-label-md text-label-md">Settings</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded-lg text-primary bg-secondary-container rounded-lg font-bold hover:bg-surface-container-highest transition-all scale-98 active:scale-95 duration-100" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>account_circle</span>
      <span className="font-label-md text-label-md">Profile</span>
      </a>
      </li>
      </ul>
      <div className="mt-auto px-sm flex items-center gap-md border-t border-outline-variant pt-md">
      <img alt="Operator Profile" className="w-8 h-8 rounded-full border border-outline" data-alt="A close-up portrait of a professional operator in a high-tech environment. The lighting is low-key with cool blue accents reflecting off the environment, establishing a sophisticated, utilitarian corporate minimalist aesthetic. The subject appears focused and dependable." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtFB6JCaDbQabvDNoIGQp_CshDa2fe88kSEwwlNgAzlv04MkM2-kXzzVOsi7Z69sWNd6ZayYi_ISydHlDds2-KBP-GCQdF2QMFFYc5YfAxrsTv4RoR0PhLcZ3lHeKRFzK4IxZom-Td5ITKtQUFZoDCjaYmNjJXJ7S97XKhdepmVRcafbFUzBS81eB_ev7BxVkqLgtgKKJeydNxJ7zG1iK9nEI3Xc7VdLE33U8RNOTWPjQY0yXwX6EvofnNKH-RsS2SwvFc7EM8tOg" />
      <div className="flex flex-col">
      <span className="font-label-md text-label-md text-on-surface">J. Doe</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">L3 Technician</span>
      </div>
      </div>
      </nav>
      {/* TopNavBar (MOBILE) */}
      <header className="md:hidden flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <h1 className="font-h2 text-h2 text-primary tracking-tight">BioControl Console</h1>
      <div className="flex items-center gap-md">
      <span className="material-symbols-outlined text-on-surface-variant cursor-pointer active:opacity-80 hover:bg-surface-variant transition-colors p-sm rounded-full">notifications</span>
      <img alt="Operator Profile" className="w-8 h-8 rounded-full border border-outline" data-alt="A close-up portrait of a professional operator in a high-tech environment. The lighting is low-key with cool blue accents reflecting off the environment, establishing a sophisticated, utilitarian corporate minimalist aesthetic. The subject appears focused and dependable." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPygfOTunHf54qacwf5rRp_eesNe5AQINIGc5aQbQVSacVG4YoENxbVUNmrxKIRq0aRrMYy83hR3kI_0DQENrryumb3CepmhK6Ek4JHAwyjljOUAvD82Na0_Gv5gYcn-EO2f3QTLFjueoV9Gzmm0EgKg_ecaXvFbaa_MMiiD-WK0WHcDolrYL6Wt7-ezA2gFMGG8k5xbyt7zGnmlhYLvljkjEA1F4rEkOWamPvlB1puHLOHCOL5MrT9prPsNpGmi3bWlFOnT93rlo" />
      </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-64 p-lg md:p-xl flex justify-center items-start">
      <div className="w-full max-w-3xl flex flex-col gap-xl">
      {/* Page Header */}
      <div>
      <h2 className="font-display text-display text-on-surface">Operator Profile</h2>
      <p className="font-body-lg text-body-lg text-on-surface-variant mt-sm">Manage your credentials, shift preferences, and console notifications.</p>
      </div>
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
      {/* Profile Identity Card (Spans 2 cols on md) */}
      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-lg md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-lg">
      <img alt="Operator Profile" className="w-24 h-24 rounded-full border-2 border-primary" data-alt="A close-up portrait of a professional operator in a high-tech environment. The lighting is low-key with cool blue accents reflecting off the environment, establishing a sophisticated, utilitarian corporate minimalist aesthetic. The subject appears focused and dependable." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxE1My5Kiop6RywJ1Ym14MPg5p3lYy0d_OvKOPCxYWoaUIR1Co5UUL227Mg8ph5zcuqfeuGVIKYXis3enZh6rAKJzjgrxzBqyB7sPKmrBWUFwqKK0NlRqPpgh0QbGJTpfUIwt_R8mE2QLdwgbOOwFa_dz2hbCaRjE0j621jjI_ZZqnUY7_1wikEgDGSb5DtRfwclVUvsGv22UDlV9voj0ArMlSI526Ce1gE-aQnyZMHk79YUfZw8BdSI3Uqdv9dmFNBYHIbyiGp58" />
      <div className="flex-1">
      <div className="flex items-center gap-sm mb-xs">
      <h3 className="font-h1 text-h1 text-on-surface">Johnathan Doe</h3>
      <span className="bg-primary-container/20 text-primary px-sm py-unit rounded font-label-md text-label-md border border-primary-container/30">L3 TECH</span>
      </div>
      <p className="font-mono-data text-mono-data text-on-surface-variant mb-md">ID: BIO-8924-X</p>
      <div className="flex gap-md">
      <button className="bg-primary hover:bg-primary-fixed text-on-primary px-md py-sm rounded-DEFAULT font-label-md text-label-md transition-colors flex items-center gap-xs">
      <span className="material-symbols-outlined text-[18px]">upload</span> Update Photo
                                  </button>
      </div>
      </div>
      </div>
      {/* Shift Status Card */}
      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-lg flex flex-col justify-between">
      <div>
      <h4 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-sm">Current Shift</h4>
      <div className="font-h2 text-h2 text-on-surface mb-xs">Alpha-04</div>
      <p className="font-mono-data text-mono-data text-on-surface-variant">08:00 - 18:00 Z</p>
      </div>
      <div className="mt-md flex items-center gap-sm bg-surface-variant/50 p-sm rounded border border-outline-variant">
      <span className="w-3 h-3 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]"></span>
      <span className="font-body-sm text-body-sm text-on-surface">On Duty</span>
      </div>
      </div>
      {/* Account Security */}
      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-lg md:col-span-3">
      <h4 className="font-h2 text-h2 text-on-surface mb-md pb-sm border-b border-outline-variant">Account Security</h4>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-md">
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant">Email Address</label>
      <input className="bg-surface text-on-surface font-mono-data text-mono-data p-sm rounded border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none w-full opacity-70 cursor-not-allowed" readOnly={true} type="email" value="j.doe@biocontrol.sys" />
      </div>
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant">Access Level</label>
      <input className="bg-surface text-on-surface font-body-md text-body-md p-sm rounded border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none w-full opacity-70 cursor-not-allowed" readOnly={true} type="text" value="Level 3 (Supervisory)" />
      </div>
      <div className="flex flex-col gap-xs md:col-span-2 mt-md">
      <label className="font-label-md text-label-md text-on-surface-variant">Change Password</label>
      <div className="flex gap-sm">
      <input className="bg-surface text-on-surface font-body-md text-body-md p-sm rounded border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none flex-1" placeholder="New Password" type="password" />
      <button className="border border-outline-variant text-on-surface hover:bg-surface-variant px-md py-sm rounded-DEFAULT font-label-md text-label-md transition-colors" type="button">Update</button>
      </div>
      </div>
      </form>
      </div>
      {/* Preferences */}
      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-lg md:col-span-3 flex flex-col gap-md">
      <h4 className="font-h2 text-h2 text-on-surface pb-sm border-b border-outline-variant">System Preferences</h4>
      <div className="flex items-center justify-between py-sm">
      <div>
      <p className="font-body-md text-body-md text-on-surface font-medium">Critical Alerts</p>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Push notifications for environmental anomalies.</p>
      </div>
      <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer flex items-center px-1">
      <div className="w-4 h-4 bg-on-primary rounded-full absolute right-1"></div>
      </div>
      </div>
      <div className="flex items-center justify-between py-sm border-t border-outline-variant/50">
      <div>
      <p className="font-body-md text-body-md text-on-surface font-medium">Routine Maintenance Digest</p>
      <p className="font-body-sm text-body-sm text-on-surface-variant">End of shift summary reports.</p>
      </div>
      <div className="w-10 h-6 bg-surface-variant border border-outline-variant rounded-full relative cursor-pointer flex items-center px-1">
      <div className="w-4 h-4 bg-outline rounded-full absolute left-1"></div>
      </div>
      </div>
      </div>
      {/* Actions */}
      <div className="md:col-span-3 flex justify-end gap-md mt-sm">
      <button className="bg-error-container hover:bg-error text-on-error-container hover:text-background px-lg py-sm rounded-DEFAULT font-label-md text-label-md transition-colors flex items-center gap-xs">
      <span className="material-symbols-outlined text-[18px]">logout</span> End Session
                          </button>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
