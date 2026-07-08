/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { districtsData, getSchoolsForDistrict, getKindergartensForDistrict } from "../mockData";
import { DistrictMetric, SchoolPassport, KindergartenPassport } from "../types";
import { MapPin, Sparkles, Trophy, Backpack, Eye, GraduationCap, Building2, ChevronRight } from "lucide-react";

interface SirdaryoMapProps {
  onSelectDistrict: (district: DistrictMetric) => void;
  selectedDistrict: DistrictMetric | null;
  onSelectSchool?: (school: SchoolPassport) => void;
  onSelectKindergarten?: (kg: KindergartenPassport) => void;
}

export default function SirdaryoMap({ 
  onSelectDistrict, 
  selectedDistrict,
  onSelectSchool,
  onSelectKindergarten
}: SirdaryoMapProps) {
  const [hoveredDistrict, setHoveredDistrict] = useState<DistrictMetric | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [sidebarTab, setSidebarTab] = useState<"list" | "stats">("list");

  // Custom SVG coordinates for each of Sirdaryo's 12 districts for realistic polygon mesh rendering
  // Sirdaryo is historically divided into north (Sirdaryo district), middle (Guliston, Mirzaobod, Sayxunobod),
  // and south-west (Sardoba, Oqoltin, Xovos, Boyovut).
  const mapRegions = [
    {
      id: "sirdaryo_tuman",
      name: "Sirdaryo tumani",
      points: "150,40 230,40 260,100 210,130 140,110",
      color: "fill-blue-500/10 hover:fill-blue-500/30",
      hoverColor: "fill-blue-500/40",
      labelX: 190,
      labelY: 75
    },
    {
      id: "sayxunobod_tuman",
      name: "Sayxunobod tumani",
      points: "230,40 310,50 310,120 250,140 210,130 260,100",
      color: "fill-indigo-500/10 hover:fill-indigo-500/30",
      hoverColor: "fill-indigo-500/40",
      labelX: 260,
      labelY: 95
    },
    {
      id: "guliston_shahar",
      name: "Guliston shahri",
      points: "230,130 270,130 270,165 230,165",
      color: "fill-pink-500/15 hover:fill-pink-500/40",
      hoverColor: "fill-pink-500/50",
      labelX: 250,
      labelY: 152
    },
    {
      id: "guliston_tuman",
      name: "Guliston tumani",
      points: "250,140 310,120 330,180 280,210 210,210 210,185",
      color: "fill-teal-500/10 hover:fill-teal-500/30",
      hoverColor: "fill-teal-500/40",
      labelX: 275,
      labelY: 180
    },
    {
      id: "yangiyer_shahar",
      name: "Yangiyer shahri",
      points: "205,285 240,285 240,310 205,310",
      color: "fill-amber-500/15 hover:fill-amber-500/40",
      hoverColor: "fill-amber-500/50",
      labelX: 220,
      labelY: 302
    },
    {
      id: "shirin_shahar",
      name: "Shirin shahri",
      points: "305,270 335,270 335,295 305,295",
      color: "fill-cyan-500/15 hover:fill-cyan-500/40",
      hoverColor: "fill-cyan-500/50",
      labelX: 320,
      labelY: 285
    },
    {
      id: "baxt_shahar",
      name: "Baxt shahri",
      points: "165,95 200,95 200,120 165,120",
      color: "fill-emerald-500/15 hover:fill-emerald-500/40",
      hoverColor: "fill-emerald-500/50",
      labelX: 182,
      labelY: 110
    },
    {
      id: "mirzaobod_tuman",
      name: "Mirzaobod tumani",
      points: "140,110 210,130 210,185 190,240 120,220 120,160",
      color: "fill-emerald-500/10 hover:fill-emerald-500/30",
      hoverColor: "fill-emerald-500/40",
      labelX: 155,
      labelY: 175
    },
    {
      id: "oqoltin_tuman",
      name: "Oqoltin tumani",
      points: "120,160 120,220 100,280 40,240 60,180",
      color: "fill-rose-500/10 hover:fill-rose-500/30",
      hoverColor: "fill-rose-500/40",
      labelX: 90,
      labelY: 215
    },
    {
      id: "sardoba_tuman",
      name: "Sardoba tumani",
      points: "120,220 190,240 180,310 90,320 100,280",
      color: "fill-sky-500/10 hover:fill-sky-500/30",
      hoverColor: "fill-sky-500/40",
      labelX: 140,
      labelY: 275
    },
    {
      id: "boyovut_tuman",
      name: "Boyovut tumani",
      points: "280,210 330,180 390,210 360,300 280,310 280,250",
      color: "fill-orange-500/10 hover:fill-orange-500/30",
      hoverColor: "fill-orange-500/40",
      labelX: 320,
      labelY: 240
    },
    {
      id: "xovos_tuman",
      name: "Xovos tumani",
      points: "180,310 280,310 260,390 190,380 150,350 140,320",
      color: "fill-violet-500/10 hover:fill-violet-500/30",
      hoverColor: "fill-violet-500/40",
      labelX: 210,
      labelY: 345
    }
  ];

  const handleMouseMove = (e: React.MouseEvent, districtId: string) => {
    const parentContainer = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - parentContainer.left + 15,
      y: e.clientY - parentContainer.top + 15
    });
    
    const d = districtsData.find(dist => dist.id === districtId);
    if (d) setHoveredDistrict(d);
  };

  const handleMouseLeave = () => {
    setHoveredDistrict(null);
  };

  // Helper to color borders according to their Education Quality index (TSI)
  const getQualityBorderColor = (index: number) => {
    if (index >= 80) return "stroke-emerald-500";
    if (index >= 75) return "stroke-blue-500";
    if (index >= 70) return "stroke-amber-500";
    return "stroke-rose-500";
  };

  return (
    <div id="gis-interactive-map-panel" className="bg-[#fbfcfa] rounded-3xl p-6 border border-slate-200/90 flex flex-col xl:flex-row gap-6 relative shadow-sm">
      
      {/* Svg Map Stage with organic leaf background pattern to match the user's uploaded map design */}
      <div 
        className="flex-1 relative rounded-2xl p-4 border border-slate-200/80 min-h-[400px] flex items-center justify-center overflow-hidden shadow-sm"
        style={{
          backgroundColor: "#f7f9f5",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='%2314b8a6' fill-opacity='0.08'%3E%3Cpath d='M30 20c10-10 25-15 35-5s5 25-5 35S35 45 30 50c-5-5-15-5-25-15s-5-25 5-35c10-10 20 0 20 20zm0 10c-5-5-12-6-16-2s-2 12 3 16 12 2 16-3c2-2 1-11-3-11zm0 0c5-5 12-6 16-2s2 12-3 16c-5 5-12 2-16-3-2-2-1-11 3-11z'/%3E%3Cpath d='M90 80c10-10 25-15 35-5s5 25-5 35-25-5-30-10c-5-5-15-5-25-15s-5-25 5-35c10-10 20 0 20 20zm0 10c-5-5-12-6-16-2s-2 12 3 16 12 2 16-3c2-2 1-11-3-11zm0 0c5-5 12-6 16-2s2 12-3 16c-5 5-12 2-16-3-2-2-1-11 3-11z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '120px 120px'
        }}
      >
        
        {/* Absolute header overlay on the left mimicking the uploaded image */}
        <div className="absolute left-6 top-8 pointer-events-none z-10 hidden md:flex flex-col">
          <span className="font-sans font-black text-sm md:text-[15px] tracking-wider text-[#008c9e] border-l-[3.5px] border-[#0da1b5] pl-3 leading-snug uppercase">
            Sirdaryo Viloyati<br />Ma'muriy Hududiy<br />Tuzilishi
          </span>
        </div>

        {/* Layer Background Subtle Radial Grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#0e1b2f05_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        
        <svg 
          viewBox="0 0 420 400" 
          className="w-full max-w-[420px] h-auto select-none overflow-visible"
        >
          {[...mapRegions]
            .sort((a, b) => {
              const aIsCity = a.id.includes("shahar");
              const bIsCity = b.id.includes("shahar");
              
              let aPriority = aIsCity ? 10 : 0;
              let bPriority = bIsCity ? 10 : 0;
              
              if (a.id === hoveredDistrict?.id) aPriority += 1;
              if (b.id === hoveredDistrict?.id) bPriority += 1;
              
              if (a.id === selectedDistrict?.id) aPriority += 2;
              if (b.id === selectedDistrict?.id) bPriority += 2;
              
              return aPriority - bPriority;
            })
            .map((region) => {
              const districtMetric = districtsData.find(d => d.id === region.id) || districtsData[0];
              const isSelected = selectedDistrict?.id === region.id;
              const isHovered = hoveredDistrict?.id === region.id;
              
              return (
                <g 
                  key={region.id} 
                  className="cursor-pointer transition-all duration-300 ease-out"
                >
                  {/* SVG district boundaries drawing using beautiful unified solid turquoise/teal fills */}
                  <polygon
                    points={region.points}
                    strokeLinejoin="round"
                    className="transition-all duration-300"
                    style={{
                      fill: isSelected 
                        ? "#0284c7" 
                        : isHovered 
                          ? "#00c5e3" 
                          : "#0da1b5",
                      stroke: "#ffffff",
                      strokeWidth: isSelected ? "3px" : isHovered ? "2.5px" : "1.8px",
                      filter: isSelected 
                        ? "drop-shadow(0 4px 12px rgba(2,132,199,0.35))" 
                        : isHovered 
                          ? "drop-shadow(0 3px 8px rgba(0,197,227,0.25))" 
                          : "none"
                    }}
                    onClick={() => onSelectDistrict(districtMetric)}
                    onMouseMove={(e) => handleMouseMove(e, region.id)}
                    onMouseLeave={handleMouseLeave}
                  />
                  
                  {/* Center marker dot indicating high-fidelity location */}
                  <circle 
                    cx={region.labelX} 
                    cy={region.labelY - 5} 
                    r={isSelected ? 6.5 : 5} 
                    className="pointer-events-none transition-all duration-300"
                    style={{
                      fill: isSelected 
                        ? "#f59e0b" 
                        : districtMetric.educationQualityIndex >= 80 
                          ? "#10b981" 
                          : districtMetric.educationQualityIndex >= 75 
                            ? "#3b82f6" 
                            : districtMetric.educationQualityIndex >= 70 
                              ? "#f59e0b" 
                              : "#ef4444",
                      stroke: "#ffffff",
                      strokeWidth: "1.5px",
                      filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.15))"
                    }}
                  />
  
                  {/* Micro Label text with white text-shadow stroke overlay for high legibility */}
                  <text
                    x={region.labelX}
                    y={region.labelY + 14}
                    textAnchor="middle"
                    className="text-[10px] font-black font-sans pointer-events-none transition-all tracking-wide"
                    style={{
                      fill: isSelected ? "#0f172a" : "#1e293b",
                      textShadow: "1px 1px 0px #ffffff, -1px 1px 0px #ffffff, 1px -1px 0px #ffffff, -1px -1px 0px #ffffff"
                    }}
                  >
                    {districtMetric.name.split(" ")[0]}
                  </text>
                </g>
              );
            })}
        </svg>

        {/* Dynamic Hover Tooltip inside SVG sandbox boundary */}
        {hoveredDistrict && (
          <div 
            className="absolute z-50 bg-white/95 backdrop-blur-md text-slate-800 p-4 rounded-xl border border-slate-200/90 shadow-xl pointer-events-none max-w-[240px]"
            style={{ left: `${tooltipPos.x}px`, top: `${tooltipPos.y}px` }}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2 gap-2">
              <span className="font-bold text-sm text-blue-600 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-500" />
                {hoveredDistrict.name}
              </span>
              <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-bold font-mono">
                #{hoveredDistrict.rating}-o'rin
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs">
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-400 font-semibold uppercase">Maktablar</span>
                <span className="font-bold text-slate-800">{hoveredDistrict.schoolsCount} ta</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-400 font-semibold uppercase">Bog'chalar</span>
                <span className="font-bold text-slate-800">{hoveredDistrict.kindergartensCount} ta</span>
              </div>
              <div className="flex flex-col col-span-2">
                <span className="text-[9px] text-slate-400 font-semibold uppercase">O'quv/Tarbiyalanuvchi</span>
                <span className="font-bold text-slate-800">{hoveredDistrict.studentsCount.toLocaleString()} / {hoveredDistrict.toddlersCount.toLocaleString()}</span>
              </div>
              <div className="col-span-2 mt-1 border-t border-slate-100 pt-1 flex items-center justify-between text-blue-650">
                <span className="text-[10px] font-bold">Ta'lim Sifati (TSI):</span>
                <span className="font-extrabold font-mono text-emerald-600">{hoveredDistrict.educationQualityIndex} ball</span>
              </div>
            </div>
          </div>
        )}

        {/* Legend Panel Indicators */}
        <div className="absolute bottom-3 left-3 bg-white/95 border border-slate-200/80 p-3 rounded-xl flex flex-col gap-1.5 text-[10px] text-slate-600 shadow-sm">
          <span className="font-bold text-slate-700 uppercase tracking-wider font-mono mb-1 text-[9px]">Sifat Darajasi (TSI)</span>
          <div className="flex items-center gap-1.5 font-mono font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>&gt;= 80 ball (Yuqori)</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span>75-79 ball (Yaxshi)</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>70-74 ball (O'rtacha)</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span>&lt; 70 ball (Past)</span>
          </div>
        </div>
      </div>

      {/* Selected District Quick Summary Info Card */}
      <div className="w-full xl:w-80 bg-slate-50 border border-slate-200 text-slate-705 rounded-2xl p-5 flex flex-col justify-between shadow-sm min-h-[420px]">
        <div>
          <span className="text-[9px] uppercase tracking-widest font-mono font-bold text-blue-600 bg-blue-50 py-1.5 px-3 rounded-full">
            HUDUD MONITORINGI
          </span>
          
          <h3 className="text-xl font-bold font-sans text-slate-900 mt-4 flex items-center gap-2">
            {selectedDistrict ? selectedDistrict.name : "Viloyat Ko'rsatkichi"}
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-2 leading-relaxed">
            {selectedDistrict 
              ? `${selectedDistrict.name} muassasalari va ko'rsatkichlari tizimda yangilandi.`
              : "Xaritadan tuman yoki shaharni tanlang va u yerdagi tizim pasporti, maktablar va bog'chalar ro'yxatiga o'ting."}
          </p>

          {selectedDistrict ? (
            <>
              {/* Sidebar internal tab switcher */}
              <div className="flex border-b border-slate-200 mt-5 mb-3">
                <button
                  type="button"
                  onClick={() => setSidebarTab("list")}
                  className={`flex-1 pb-2 text-xs font-bold font-sans text-center border-b-2 transition-all cursor-pointer ${
                    sidebarTab === "list"
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  Muassasalar ({getSchoolsForDistrict(selectedDistrict.id).length + getKindergartensForDistrict(selectedDistrict.id).length})
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarTab("stats")}
                  className={`flex-1 pb-2 text-xs font-bold font-sans text-center border-b-2 transition-all cursor-pointer ${
                    sidebarTab === "stats"
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  Statistika
                </button>
              </div>

              {sidebarTab === "list" ? (
                <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin">
                  {/* Schools Section list */}
                  {getSchoolsForDistrict(selectedDistrict.id).length > 0 && (
                    <div>
                      <h4 className="text-[10px] uppercase font-mono font-bold text-emerald-600 mb-1.5 tracking-wider flex items-center gap-1">
                        <GraduationCap className="w-3.5 h-3.5" />
                        Maktablar ({getSchoolsForDistrict(selectedDistrict.id).length})
                      </h4>
                      <div className="space-y-1.5 animate-fade-in">
                        {getSchoolsForDistrict(selectedDistrict.id).map(sch => (
                          <button
                            type="button"
                            key={sch.id}
                            onClick={() => onSelectSchool?.(sch)}
                            className="w-full p-2 bg-white hover:bg-emerald-50/70 border border-slate-200 rounded-xl text-left transition-all hover:border-emerald-300 flex items-center justify-between group cursor-pointer"
                          >
                            <div className="min-w-0 pr-1">
                              <p className="text-[11px] font-bold text-slate-800 truncate group-hover:text-emerald-800">{sch.name}</p>
                              <div className="flex items-center gap-1.5 mt-0.5 text-[9px] text-slate-400 font-mono">
                                <span>Sig'im: {sch.capacity}</span>
                                <span>•</span>
                                <span>O'quvchi: {sch.activeStudents}</span>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Kindergartens Section list */}
                  {getKindergartensForDistrict(selectedDistrict.id).length > 0 && (
                    <div className="mt-3">
                      <h4 className="text-[10px] uppercase font-mono font-bold text-pink-600 mb-1.5 tracking-wider flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5" />
                        Bog'chalar ({getKindergartensForDistrict(selectedDistrict.id).length})
                      </h4>
                      <div className="space-y-1.5 animate-fade-in">
                        {getKindergartensForDistrict(selectedDistrict.id).map(kg => (
                          <button
                            type="button"
                            key={kg.id}
                            onClick={() => onSelectKindergarten?.(kg)}
                            className="w-full p-2 bg-white hover:bg-pink-50/70 border border-slate-200 rounded-xl text-left transition-all hover:border-pink-300 flex items-center justify-between group cursor-pointer"
                          >
                            <div className="min-w-0 pr-1">
                              <p className="text-[11px] font-bold text-slate-800 truncate group-hover:text-pink-800">{kg.name}</p>
                              <div className="flex items-center gap-1.5 mt-0.5 text-[9px] text-slate-400 font-mono">
                                <span>Sig'im: {kg.capacity}</span>
                                <span>•</span>
                                <span>Bola: {kg.activeChildren}</span>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 group-hover:text-pink-600 group-hover:translate-x-0.5 transition-all" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-3 animate-fade-in">
                  {/* Index Widget */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span className="text-xs font-bold text-slate-700">TSI Sifat Indeksi:</span>
                    </div>
                    <span className="text-base font-extrabold font-mono text-emerald-600">
                      {selectedDistrict.educationQualityIndex} <span className="text-[9px] text-slate-400">/100</span>
                    </span>
                  </div>

                  {/* University Admission widget */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-2">
                      <Backpack className="w-4 h-4 text-indigo-500" />
                      <span className="text-xs font-bold text-slate-700">OTMga Kirish Ko'rsatgichi:</span>
                    </div>
                    <span className="text-base font-extrabold font-mono text-indigo-600">
                      {selectedDistrict.universityEntranceRate}%
                    </span>
                  </div>

                  {/* Olympiad metric widget */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-amber-500" />
                      <span className="text-xs font-bold text-slate-700">Olimpiada/Sport:</span>
                    </div>
                    <span className="text-xs font-extrabold font-mono text-indigo-900">
                      {selectedDistrict.olympiadWinners} g'olib / {selectedDistrict.sportWinners} sport
                    </span>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="mt-5 space-y-3">
              {/* Index Widget */}
              <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold text-slate-700">TSI Sifat Indeksi:</span>
                </div>
                <span className="text-base font-extrabold font-mono text-emerald-600">
                  75.0 <span className="text-[9px] text-slate-400">/100</span>
                </span>
              </div>

              {/* University Admission widget */}
              <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <Backpack className="w-4 h-4 text-indigo-500" />
                  <span className="text-xs font-bold text-slate-700">OTMga Kirish Ko'rsatkichi:</span>
                </div>
                <span className="text-base font-extrabold font-mono text-indigo-600">
                  39.6%
                </span>
              </div>

              {/* Olympiad metric widget */}
              <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold text-slate-700">Olimpiada/Sport yutuqlari:</span>
                </div>
                <span className="text-xs font-extrabold font-mono text-indigo-900">
                  365 ta jami
                </span>
              </div>
            </div>
          )}
        </div>

        {selectedDistrict && (
          <button 
            type="button"
            onClick={() => onSelectDistrict(selectedDistrict)}
            className="w-full mt-6 py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 tracking-wide font-sans cursor-pointer transition-all shadow-md active:scale-[0.98]"
          >
            <Eye className="w-4 h-4 text-white" />
            Tahlil Panelini Ochish
          </button>
        )}
      </div>
    </div>
  );
}
