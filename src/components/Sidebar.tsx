/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Building2, 
  Map, 
  ShieldCheck, 
  HeartHandshake, 
  BookOpen, 
  Coins, 
  FolderLock, 
  Users, 
  BrainCircuit, 
  Info,
  GraduationCap,
  Sparkles
} from "lucide-react";
import { userRoles } from "../mockData";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUserRole: string;
  setCurrentUserRole: (role: string) => void;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  currentUserRole, 
  setCurrentUserRole 
}: SidebarProps) {
  const currentRoleObj = userRoles.find(r => r.code === currentUserRole) || userRoles[1];

  const menuItems = [
    { id: "gis_map", label: "Interaktiv GIS Xarita", icon: Map, color: "text-blue-500", roles: ["*"] },
    { id: "dashboard", label: "Viloyat Boshqaruv Paneli", icon: Building2, color: "text-indigo-500", roles: ["*"] },
    { id: "schools", label: "Maktablar Pasporti", icon: GraduationCap, color: "text-emerald-500", roles: ["*"] },
    { id: "kindergartens", label: "Bog'chalar Pasporti", icon: HeartHandshake, color: "text-pink-500", roles: ["*"] },
    { id: "teachers", label: "Pedagoglar & Kadirlar", icon: Users, color: "text-amber-500", roles: ["*"] },
    { id: "library_psychology", label: "Kutubxona & Psixologiya", icon: BookOpen, color: "text-teal-500", roles: ["*"] },
    { id: "finance_parents", label: "Moliya & Jamoatchilik", icon: Coins, color: "text-cyan-500", roles: ["*"] },
    { id: "ai_center", label: "Sun'iy Intellekt Markazi", icon: BrainCircuit, color: "text-purple-500", roles: ["*"] },
    { id: "archives", label: "Hujjatlar Arxivi (PDF)", icon: FolderLock, color: "text-rose-500", roles: ["*"] }
  ];

  return (
    <aside 
      id="main-sidebar"
      className="w-full lg:w-80 bg-white border-r border-slate-200 text-slate-800 flex flex-col shrink-0"
    >
      {/* Platform Brand Title */}
      <div className="p-6 border-b border-slate-200 bg-slate-50 flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl border border-blue-250">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              SIRDARYO TA'LIM
            </h1>
            <p className="text-[10px] uppercase tracking-wider font-mono text-slate-500 font-bold">
              Monitoring va Analitika
            </p>
          </div>
        </div>
        <div className="mt-4 p-2 bg-blue-50 rounded-lg border border-blue-105 text-center">
          <p className="text-[10px] text-blue-700 font-bold">
            O'zbekiston Respublikasi Davlat Tizimi
          </p>
        </div>
      </div>

      {/* Role Switcher */}
      <div className="p-4 border-b border-slate-200 bg-slate-105/50">
        <label className="block text-xs font-mono text-slate-500 mb-2 uppercase tracking-wider font-bold">
          Foydalanuvchi Roli:
        </label>
        <div className="relative">
          <select 
            id="role-selector"
            value={currentUserRole}
            onChange={(e) => setCurrentUserRole(e.target.value)}
            className="w-full py-2 px-3 bg-white border border-slate-200 rounded-lg text-sm text-blue-600 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
          >
            {userRoles.map((role) => (
              <option key={role.code} value={role.code}>
                {role.name}
              </option>
            ))}
          </select>
        </div>
        
        {/* Active Role Rights Bubble */}
        <div className="mt-3 p-3 bg-slate-100 rounded-lg border border-slate-200 flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-widest font-mono">
              Ruxsatlar Huquqi
            </h4>
            <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium">
              {currentRoleObj.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Panel Navigation Options */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto bg-white">
        <p className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase px-3 py-1 mb-2">
          Asosiy Bo'limlar
        </p>

        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isSelected = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-left transition-all group ${
                isSelected 
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-md shadow-blue-500/20" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-3">
                <IconComponent 
                  className={`w-5 fill-none stroke-current stroke-2 ${
                    isSelected ? "text-white" : item.color
                  } group-hover:scale-105 transition-transform`} 
                />
                <span className="text-sm tracking-wide font-medium">{item.label}</span>
              </div>
              {item.id === "ai_center" && (
                <span className="flex items-center gap-1 py-0.5 px-2 bg-purple-100 text-purple-700 border border-purple-200 text-[10px] rounded-full font-mono font-bold animate-pulse">
                  <Sparkles className="w-3 h-3 text-purple-650" />
                  AI
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* System info footer */}
      <div className="p-4 border-t border-slate-200 bg-slate-50 text-slate-500 text-xs font-mono flex items-center gap-2">
        <Info className="w-4 h-4 text-blue-600" />
        <div className="leading-tight text-[11px]">
          <div>Tizim versiyasi: v2.5-Digital</div>
          <div className="text-[10px] text-slate-500">Sirdaryo Viloyati MMTB © 2026</div>
        </div>
      </div>
    </aside>
  );
}
