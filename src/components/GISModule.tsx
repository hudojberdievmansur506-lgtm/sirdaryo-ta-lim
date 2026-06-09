/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { gisMarkers } from "../mockData";
import { GISMarker } from "../types";
import { 
  Building2, 
  MapPin, 
  Search, 
  Cpu, 
  BookOpen, 
  Dribbble, 
  GraduationCap, 
  Eye,
  Info
} from "lucide-react";

interface GISModuleProps {
  onSelectSchool: (schoolId: string) => void;
  onSelectKindergarten: (kgId: string) => void;
  changeTab: (tab: string) => void;
}

export default function GISModule({ onSelectSchool, onSelectKindergarten, changeTab }: GISModuleProps) {
  const [filterType, setFilterType] = useState<string>("all");
  const [selectedPin, setSelectedPin] = useState<GISMarker | null>(gisMarkers[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPins = gisMarkers.filter(pin => {
    const matchesFilter = filterType === "all" || pin.type === filterType;
    const matchesSearch = pin.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pin.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Dynamically calculate non-overlapping visual coordinates for the map
  const positionedPins: { pin: GISMarker; x: number; y: number }[] = [];
  filteredPins.forEach((pin) => {
    let x = ((pin.longitude - 68.2) / 0.8) * 320 + 40;
    let y = 400 - (((pin.latitude - 40.1) / 0.8) * 320 + 40);

    const minDistance = 28; // Minimum spacing between circles in pixels (diameter + margin padding)
    let attempts = 0;
    let collided = true;
    
    while (collided && attempts < 100) {
      collided = false;
      for (const pos of positionedPins) {
        const dx = x - pos.x;
        const dy = y - pos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < minDistance) {
          collided = true;
          // Shift coordinates slightly in a golden angle spiral pattern
          const angle = (attempts * 0.6) + (attempts * Math.PI / 4);
          const radius = 24 + Math.floor(attempts / 3) * 6;
          x = pos.x + Math.cos(angle) * radius;
          y = pos.y + Math.sin(angle) * radius;
          break;
        }
      }
      attempts++;
    }

    positionedPins.push({ pin, x, y });
  });

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case "school": return <GraduationCap className="w-4 h-4 text-emerald-600 font-extrabold" />;
      case "kindergarten": return <Building2 className="w-4 h-4 text-pink-600 font-extrabold" />;
      case "it_center": return <Cpu className="w-4 h-4 text-purple-600 font-extrabold" />;
      case "library": return <BookOpen className="w-4 h-4 text-teal-600 font-extrabold" />;
      default: return <Dribbble className="w-4 h-4 text-amber-600 font-extrabold" />;
    }
  };

  const getMarkerColorClass = (type: string) => {
    switch (type) {
      case "school": return "bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm";
      case "kindergarten": return "bg-pink-50 text-pink-700 border-pink-200 shadow-sm";
      case "it_center": return "bg-purple-50 text-purple-700 border-purple-200 shadow-sm";
      case "library": return "bg-teal-50 text-teal-700 border-teal-205 shadow-sm";
      default: return "bg-amber-50 text-amber-700 border-amber-200 shadow-sm";
    }
  };

  const handleOpenDetailedPassport = (pin: GISMarker) => {
    if (pin.type === "school") {
      let schoolId = "school-1";
      if (pin.id === "m-2") schoolId = "school-2";
      if (pin.id === "m-3") schoolId = "school-3";
      
      onSelectSchool(schoolId);
      changeTab("schools");
    } else if (pin.type === "kindergarten") {
      let kgId = "kg-1";
      if (pin.id === "m-5") kgId = "kg-2";
      
      onSelectKindergarten(kgId);
      changeTab("kindergartens");
    }
  };

  return (
    <div id="gis-module-panel" className="bg-white rounded-3xl p-6 border border-slate-200 flex flex-col lg:flex-row gap-6 shadow-sm">
      
      {/* Left controls/lists panel */}
      <div className="w-full lg:w-96 flex flex-col gap-4 shrink-0">
        <div>
          <span className="text-[9px] uppercase tracking-widest font-mono font-bold text-teal-700 bg-teal-50 py-1 px-2.5 rounded-full border border-teal-200">
            GIS HUDUDIY AGGREGATOR
          </span>
          <h3 className="text-lg font-bold text-slate-900 mt-3 font-sans">
            Raqamli GIS Xarita Monitori
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed mt-1 font-medium">
            Sirdaryo viloyatidagi barcha muassasalar (Maktablar, Bog'chalar, IT-parklar) ning aniq GPS koordinatalari monitoringi.
          </p>
        </div>

        {/* Search layout */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            id="gis-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Muassasa yoki manzil bo'yicha qidirish..."
            className="w-full bg-slate-50 border border-slate-205 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-500 font-medium"
          />
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-3">
          {[
            { id: "all", label: "Hammasi" },
            { id: "school", label: "Maktablar" },
            { id: "kindergarten", label: "Bog'chalar" },
            { id: "it_center", label: "IT Markazlar" },
            { id: "sport", label: "Sport" }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setFilterType(btn.id)}
              className={`py-1.5 px-3 rounded-lg text-[10px] font-bold font-sans transition-all cursor-pointer ${
                filterType === btn.id 
                  ? "bg-teal-600 text-white shadow-sm" 
                  : "bg-slate-50 text-slate-550 border border-slate-200 hover:text-slate-800"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Lists showing items */}
        <div className="flex-1 max-h-[280px] overflow-y-auto space-y-2 pr-1.5 scrollbar-thin">
          {filteredPins.map(pin => {
            const isSelected = selectedPin?.id === pin.id;
            return (
              <button
                key={pin.id}
                onClick={() => setSelectedPin(pin)}
                className={`w-full p-3 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                  isSelected 
                    ? "bg-teal-50/50 border-teal-400 text-teal-955 shadow-sm" 
                    : "bg-slate-50/50 border-slate-200 hover:bg-slate-100/50 text-slate-700"
                }`}
              >
                <div className={`p-2 rounded-lg border shrink-0 ${getMarkerColorClass(pin.type)}`}>
                  {getMarkerIcon(pin.type)}
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate">{pin.name}</h4>
                  <p className="text-[10px] text-slate-500 truncate mt-0.5 font-medium">{pin.address}</p>
                </div>
              </button>
            );
          })}
          {filteredPins.length === 0 && (
            <p className="text-xs text-slate-400 text-center py-8 font-medium">Birorta ham muassasa topilmadi.</p>
          )}
        </div>
      </div>

      {/* Right map viewport */}
      <div className="flex-1 relative bg-slate-50 border border-slate-200 rounded-2xl h-[420px] flex items-center justify-center overflow-hidden shadow-inner">
        
        {/* Mock Geographic Grid canvas */}
        <div className="absolute inset-x-0 h-full w-full bg-slate-100/60" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b06_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-slate-350/20" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-slate-350/20" />

        {/* Floating geographic details overlay */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm border border-slate-200 shadow-sm px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-500 font-bold pointer-events-none">
          SIRDARYO GIS SATELLITE RADAR WGS-84
        </div>

        {/* Render markers as coordinates points */}
        {positionedPins.map(({ pin, x, y }) => {
          const isSelected = selectedPin?.id === pin.id;

          return (
            <div
              key={pin.id}
              onClick={() => setSelectedPin(pin)}
              className="absolute cursor-pointer group transition-all duration-300"
              style={{ left: `${x}px`, top: `${y}px`, transform: "translate(-50%, -50%)" }}
            >
              {/* Pulsing glow if selected */}
              {isSelected && (
                <span className="absolute -inset-2 rounded-full bg-teal-400/35 animate-ping" />
              )}
              
              <div className={`p-2.5 rounded-full border shadow-md flex items-center justify-center transition-all group-hover:scale-110 ${
                isSelected 
                  ? "bg-teal-600 text-white border-white scale-110" 
                  : "bg-white text-teal-600 border-teal-300"
              }`}>
                {getMarkerIcon(pin.type)}
              </div>
            </div>
          );
        })}

        {/* Selected Pin Details Dialog Overlay card */}
        {selectedPin && (
          <div className="absolute bottom-4 right-4 left-4 md:left-auto bg-white/95 backdrop-blur-md p-4 rounded-xl border border-teal-300 text-xs text-slate-700 max-w-sm shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2 gap-2">
              <span className="font-extrabold text-slate-900 flex items-center gap-1.5 truncate">
                {getMarkerIcon(selectedPin.type)}
                {selectedPin.name}
              </span>
              <span className="text-[10px] font-mono bg-teal-50 text-teal-800 border border-teal-200 px-1.5 py-0.5 rounded font-bold">
                {selectedPin.type.toUpperCase()}
              </span>
            </div>
            
            <p className="text-slate-600 leading-relaxed font-sans font-semibold">{selectedPin.details}</p>
            <p className="text-[10px] text-slate-400 font-mono mt-1 flex items-center gap-1 font-semibold">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              GPS: {selectedPin.latitude}, {selectedPin.longitude} | {selectedPin.address}
            </p>

            {/* Direct button actions based on pins */}
            {(selectedPin.type === "school" || selectedPin.type === "kindergarten") && (
              <button
                onClick={() => handleOpenDetailedPassport(selectedPin)}
                className="w-full mt-3 py-2 px-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-[10px] rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Eye className="w-4 h-4 text-white" />
                PASPORT MA'LUMOTI HARAKATINI BOSHLASH
              </button>
            )}
          </div>
        )}

      </div>

    </div>
  );
}
