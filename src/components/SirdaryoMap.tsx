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
      points: "140,60 155,50 175,45 195,43 215,45 230,48 245,52 240,75 245,95 235,115 225,125 215,126 195,128 165,120 140,110 145,90 138,75 140,60",
      color: "#e74c3c", // Vibrant Coral Red
      anchorX: 190,
      anchorY: 85,
      labelX: 190,
      labelY: 15,
      lineEndX: 190,
      lineEndY: 28,
      badgeValue: "253,1"
    },
    {
      id: "sayxunobod_tuman",
      name: "Sayxunobod tumani",
      points: "245,52 260,54 280,60 295,68 310,78 325,90 320,105 315,120 325,140 305,135 275,125 250,130 225,125 235,115 245,95 240,75 245,52",
      color: "#2ecc71", // Vibrant Grass Green
      anchorX: 275,
      anchorY: 95,
      labelX: 355,
      labelY: 30,
      lineEndX: 340,
      lineEndY: 45,
      badgeValue: "185,3"
    },
    {
      id: "guliston_shahar",
      name: "Guliston shahri",
      points: "235,150 255,145 265,160 245,170 235,150",
      color: "#2c3e50", // Dark Slate Blue / Navy
      anchorX: 248,
      anchorY: 156,
      labelX: 395,
      labelY: 205,
      lineEndX: 290,
      lineEndY: 185,
      badgeValue: "2 803,1"
    },
    {
      id: "guliston_tuman",
      name: "Guliston tumani",
      points: "225,125 250,130 275,125 305,135 325,140 335,160 345,175 345,190 305,205 275,200 245,205 215,195 225,175 220,150 225,125",
      color: "#9b59b6", // Vibrant Purple
      anchorX: 285,
      anchorY: 165,
      labelX: 375,
      labelY: 120,
      lineEndX: 325,
      lineEndY: 145,
      badgeValue: "230,8"
    },
    {
      id: "yangiyer_shahar",
      name: "Yangiyer shahri",
      points: "235,285 255,285 260,305 240,310 235,285",
      color: "#ffffff", // Pure White
      anchorX: 247,
      anchorY: 297,
      labelX: 145,
      labelY: 370,
      lineEndX: 195,
      lineEndY: 320,
      badgeValue: "1 633,2"
    },
    {
      id: "shirin_shahar",
      name: "Shirin shahri",
      points: "345,295 365,275 385,255 395,270 380,295 355,305 345,295",
      color: "#ffffff", // Pure White to match other city spots in reference image
      anchorX: 365,
      anchorY: 285,
      labelX: 365,
      labelY: 365,
      lineEndX: 350,
      lineEndY: 330,
      badgeValue: "1 448,8"
    },
    {
      id: "baxt_shahar",
      name: "Baxt shahri",
      points: "165,95 185,95 190,115 170,115 165,95",
      color: "#ffffff", // Pure White
      anchorX: 177,
      anchorY: 105,
      labelX: 110,
      labelY: 65,
      lineEndX: 155,
      lineEndY: 95,
      badgeValue: "752,4"
    },
    {
      id: "mirzaobod_tuman",
      name: "Mirzaobod tumani",
      points: "140,110 165,120 195,128 215,126 225,125 220,150 225,175 215,195 230,235 240,260 235,285 215,305 190,305 185,265 190,240 165,230 145,225 120,220 135,185 120,160 140,110",
      color: "#efa236", // Golden-Amber Yellow
      anchorX: 175,
      anchorY: 190,
      labelX: 105,
      labelY: 120,
      lineEndX: 145,
      lineEndY: 155,
      badgeValue: "128,7"
    },
    {
      id: "oqoltin_tuman",
      name: "Oqoltin tumani",
      points: "120,160 135,185 120,220 110,250 95,280 75,270 55,255 45,235 55,205 75,185 95,170 120,160",
      color: "#3da385", // Beautiful Medium Green/Teal
      anchorX: 85,
      anchorY: 220,
      labelX: 55,
      labelY: 195,
      lineEndX: 75,
      lineEndY: 210,
      badgeValue: "102,3"
    },
    {
      id: "sardoba_tuman",
      name: "Sardoba tumani",
      points: "120,220 145,225 165,230 190,240 185,265 190,305 185,325 155,320 125,315 105,305 95,280 110,250 120,220",
      color: "#1f3a93", // Royal Deep Blue
      anchorX: 145,
      anchorY: 275,
      labelX: 55,
      labelY: 315,
      lineEndX: 110,
      lineEndY: 290,
      badgeValue: "137,4"
    },
    {
      id: "boyovut_tuman",
      name: "Boyovut tumani",
      points: "215,195 245,205 275,200 305,205 345,190 360,210 380,230 385,255 365,275 345,295 315,290 285,290 255,285 235,285 240,260 230,235 215,195",
      color: "#7cedd4", // Bright Cyan/Mint
      anchorX: 300,
      anchorY: 245,
      labelX: 385,
      labelY: 285,
      lineEndX: 345,
      lineEndY: 260,
      badgeValue: "269,3"
    },
    {
      id: "xovos_tuman",
      name: "Xovos tumani",
      points: "235,285 240,310 260,305 255,285 285,290 315,290 345,295 330,320 315,340 295,360 275,375 255,385 235,375 215,360 195,345 185,325 190,305 215,305 235,285",
      color: "#e67e22", // Hot Orange/Coral
      anchorX: 260,
      anchorY: 340,
      labelX: 260,
      labelY: 420,
      lineEndX: 260,
      lineEndY: 390,
      badgeValue: "167,4"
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
      
      {/* Map Left Area */}
      <div className="flex-1 flex flex-col gap-3">
        {/* Svg Map Stage - Cleaned background to draw full focus onto the beautifully designed map */}
        <div 
          className="relative rounded-3xl p-6 border border-sky-400/40 min-h-[480px] flex items-center justify-center overflow-hidden shadow-2xl bg-gradient-to-b from-[#3ba3df] to-[#2481ba] flex-1"
        >
        
        {/* Layer Background Subtle Grid for premium map feels */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        {/* Ambient radial lighting center glow */}
        <div className="absolute w-[400px] h-[400px] rounded-full bg-sky-200/20 blur-3xl pointer-events-none" />

        <svg 
          viewBox="0 0 460 450" 
          className="w-full max-w-[460px] h-auto select-none overflow-visible relative z-10"
        >
          <defs>
            <filter id="soft-map-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="3" dy="5" stdDeviation="5" floodColor="#0f2b48" floodOpacity="0.45" />
            </filter>
          </defs>

          {/* 1. LAYER ONE: Soft Drop Shadow Layer for organic 3D float depth */}
          <g filter="url(#soft-map-shadow)" opacity="0.8">
            {mapRegions.map((region) => (
              <polygon
                key={`shadow-${region.id}`}
                points={region.points}
                fill="#112942"
                stroke="#112942"
                strokeWidth="4"
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* 2. LAYER TWO: Bluish Slate Extrusion Layer to build realistic side bevel lips */}
          <g transform="translate(3, 4.5)">
            {mapRegions.map((region) => (
              <polygon
                key={`extrusion-${region.id}`}
                points={region.points}
                fill="#71869d"
                stroke="#71869d"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* 3. LAYER THREE: Main Colored Map Layer on Top */}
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
                  <polygon
                    points={region.points}
                    strokeLinejoin="round"
                    className="transition-all duration-300"
                    style={{
                      fill: region.color,
                      stroke: isSelected 
                        ? "#f1c40f" // brilliant gold for selected
                        : isHovered 
                          ? "#34495e" // clean contrast dark slate for hover
                          : "#ffffff", // pristine white boundaries exactly like the reference image
                      strokeWidth: isSelected ? "3.5px" : isHovered ? "2.2px" : "1.8px",
                      filter: isSelected 
                        ? "drop-shadow(0 4px 8px rgba(0,0,0,0.25))" 
                        : isHovered 
                          ? "brightness(1.05) drop-shadow(0 2px 5px rgba(0,0,0,0.15))" 
                          : "none",
                      transition: "all 0.3s ease-out"
                    }}
                    onClick={() => onSelectDistrict(districtMetric)}
                    onMouseMove={(e) => handleMouseMove(e, region.id)}
                    onMouseLeave={handleMouseLeave}
                  />
                </g>
              );
            })}

          {/* 4. LAYER FOUR: Premium high-legibility leaders and glass-morphic text indicators */}
          {mapRegions.map((region) => {
            const districtMetric = districtsData.find(d => d.id === region.id) || districtsData[0];
            const isSelected = selectedDistrict?.id === region.id;
            const isHovered = hoveredDistrict?.id === region.id;
            const isAnySelected = !!selectedDistrict;
            const opacityClass = isAnySelected ? (isSelected ? "opacity-100" : "opacity-45") : "opacity-100";
            
            return (
              <g 
                key={`label-${region.id}`}
                className={`pointer-events-none transition-all duration-300 ${opacityClass}`}
              >
                {/* Clean white pointer line */}
                <line
                  x1={region.anchorX}
                  y1={region.anchorY}
                  x2={region.lineEndX}
                  y2={region.lineEndY}
                  stroke="#ffffff"
                  strokeOpacity="0.55"
                  strokeWidth={isSelected || isHovered ? "1.6" : "1.1"}
                  strokeDasharray="3,3"
                  className="transition-all duration-300"
                />
                
                {/* Center marker anchor dot inside the district */}
                <circle
                  cx={region.anchorX}
                  cy={region.anchorY}
                  r={isSelected ? "4.5" : isHovered ? "4" : "3.2"}
                  fill={isSelected ? "#f1c40f" : "#ffffff"}
                  stroke="#1a5276"
                  strokeWidth="1"
                  className="transition-all duration-300"
                />
                
                {/* Small target ending dot at the turn/label */}
                <circle
                  cx={region.lineEndX}
                  cy={region.lineEndY}
                  r="1.8"
                  fill="#ffffff"
                />

                {/* Highly readable text labels with a soft glowing back-shadow */}
                <text
                  x={region.labelX}
                  y={region.labelY}
                  textAnchor="middle"
                  className="text-[10px] font-bold tracking-tight transition-all duration-300"
                  style={{
                    fill: isSelected ? "#f1c40f" : "#ffffff",
                    fontFamily: "Georgia, Garamond, serif",
                    textShadow: "0 1px 3px rgba(0,0,0,0.85), 0 0 5px rgba(0,0,0,0.5)",
                    transform: isHovered || isSelected ? "scale(1.03)" : "none",
                    transformOrigin: `${region.labelX}px ${region.labelY}px`
                  }}
                >
                  {region.name}
                </text>

                {/* Clean premium pill badges showing the value */}
                <g 
                  style={{
                    transform: isHovered || isSelected ? "scale(1.05)" : "none",
                    transformOrigin: `${region.labelX}px ${region.labelY + 12}px`
                  }}
                  className="transition-all duration-300"
                >
                  <rect
                    x={region.labelX - 27}
                    y={region.labelY + 5}
                    width="54"
                    height="15"
                    rx="7.5"
                    fill="rgba(255, 255, 255, 0.95)"
                    stroke="rgba(0, 0, 0, 0.05)"
                    strokeWidth="1"
                    style={{
                      filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.15))"
                    }}
                  />
                  <text
                    x={region.labelX}
                    y={region.labelY + 16}
                    textAnchor="middle"
                    className="text-[9px] font-bold fill-[#1b4f72] font-mono"
                  >
                    {region.badgeValue}
                  </text>
                </g>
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
                <span className="font-bold text-slate-800">
                  {hoveredDistrict.schoolsCount} ta
                  {hoveredDistrict.privateSchoolsCount !== undefined && hoveredDistrict.privateSchoolsCount > 0 && (
                    <span className="text-[9px] font-medium text-slate-500 block leading-none mt-0.5">
                      (D: {hoveredDistrict.publicSchoolsCount} | X: {hoveredDistrict.privateSchoolsCount})
                    </span>
                  )}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-400 font-semibold uppercase">Bog'chalar</span>
                <span className="font-bold text-slate-800">
                  {hoveredDistrict.kindergartensCount} ta
                  {hoveredDistrict.privateKindergartensCount !== undefined && hoveredDistrict.privateKindergartensCount > 0 && (
                    <span className="text-[9px] font-medium text-slate-500 block leading-none mt-0.5">
                      (D: {hoveredDistrict.publicKindergartensCount} | N: {hoveredDistrict.privateKindergartensCount})
                    </span>
                  )}
                </span>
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

                  {/* Public/Private schools breakdown */}
                  {selectedDistrict.schoolsCount > 0 && (
                    <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1.5">
                      <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block">Maktablar Taqsimoti</span>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-600 font-medium font-sans">Davlat maktablari:</span>
                        <span className="font-extrabold font-mono text-blue-600">{selectedDistrict.publicSchoolsCount ?? selectedDistrict.schoolsCount} ta</span>
                      </div>
                      <div className="flex justify-between items-center text-xs border-t border-slate-100 pt-1.5">
                        <span className="text-slate-600 font-medium font-sans">Xususiy maktablar:</span>
                        <span className="font-extrabold font-mono text-amber-600">{selectedDistrict.privateSchoolsCount ?? 0} ta</span>
                      </div>
                    </div>
                  )}

                  {/* Public/Private kindergartens breakdown */}
                  {selectedDistrict.kindergartensCount > 0 && (
                    <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1.5">
                      <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block">Bog'chalar Taqsimoti</span>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-600 font-medium font-sans">Davlat bog'chalari:</span>
                        <span className="font-extrabold font-mono text-pink-600">{selectedDistrict.publicKindergartensCount ?? selectedDistrict.kindergartensCount} ta</span>
                      </div>
                      <div className="flex justify-between items-center text-xs border-t border-slate-100 pt-1.5">
                        <span className="text-slate-600 font-medium font-sans">Nodavlat (Xususiy/Oilaviy):</span>
                        <span className="font-extrabold font-mono text-purple-600">{selectedDistrict.privateKindergartensCount ?? 0} ta</span>
                      </div>
                    </div>
                  )}

                  {/* Pedagoglar breakdown */}
                  {selectedDistrict.teachersCount > 0 && (
                    <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1.5">
                      <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block">Kadrlar Salohiyati</span>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-600 font-medium font-sans">Jami pedagoglar:</span>
                        <span className="font-extrabold font-mono text-indigo-600">{selectedDistrict.teachersCount} ta</span>
                      </div>
                      <div className="flex justify-between items-center text-xs border-t border-slate-100 pt-1.5">
                        <span className="text-slate-600 font-medium font-sans">Sertifikatli ustozlar:</span>
                        <span className="font-extrabold font-mono text-emerald-600">{selectedDistrict.certifiedTeachersCount} ta</span>
                      </div>
                      {selectedDistrict.id === "guliston_shahar" && (
                        <div className="text-[10px] text-indigo-700 bg-indigo-50/70 p-2 rounded-lg font-medium mt-1 leading-snug">
                          Shaharda 1,500 nafardan ortiq malakali pedagog-o'qituvchilar faoliyat yuritadi.
                        </div>
                      )}
                    </div>
                  )}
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
