/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { 
  districtsData, 
  mockSchools, 
  mockKindergartens, 
  userRoles,
  getSchoolsForDistrict,
  getKindergartensForDistrict,
  getSchoolImage,
  getKindergartenImage
} from "./mockData";
import { DistrictMetric, SchoolPassport, KindergartenPassport } from "./types";
import Sidebar from "./components/Sidebar";
import SirdaryoMap from "./components/SirdaryoMap";
import AICenter from "./components/AICenter";
import SchoolPassportView from "./components/SchoolPassportView";
import KindergartenPassportView from "./components/KindergartenPassportView";
import GISModule from "./components/GISModule";
import ReportModal from "./components/ReportModal";

import { 
  Building2, 
  GraduationCap, 
  HeartHandshake, 
  Users, 
  Trophy, 
  Briefcase, 
  Sparkles, 
  BadgeHelp,
  BookOpen,
  Milestone,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  Sliders,
  BellRing,
  Download
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from "recharts";

export default function App() {
  const [activeTab, setActiveTab] = useState("gis_map");
  const [currentUserRole, setCurrentUserRole] = useState("viloyat");
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictMetric | null>(districtsData[0]);
  const [selectedSchool, setSelectedSchool] = useState<SchoolPassport | null>(mockSchools[0]);
  const [selectedKindergarten, setSelectedKindergarten] = useState<KindergartenPassport | null>(mockKindergartens[0]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const visibleSchoolsList = useMemo(() => {
    const list = [...mockSchools];
    if (selectedSchool && !mockSchools.some(s => s.id === selectedSchool.id)) {
      list.push(selectedSchool);
    }
    return list;
  }, [selectedSchool]);

  const visibleKindergartensList = useMemo(() => {
    const list = [...mockKindergartens];
    if (selectedKindergarten && !mockKindergartens.some(k => k.id === selectedKindergarten.id)) {
      list.push(selectedKindergarten);
    }
    return list;
  }, [selectedKindergarten]);

  // Aggregate stats across Sirdaryo Province
  const totalStats = useMemo(() => {
    let schools = 0;
    let kindergartens = 0;
    let students = 0;
    let toddlers = 0;
    let teachers = 0;
    let leaders = 0;
    let olympiad = 0;
    let sports = 0;
    let certified = 0;
    let qualitySum = 0;

    let publicKindergartens = 0;
    let privateKindergartens = 0;

    districtsData.forEach(d => {
      schools += d.schoolsCount;
      kindergartens += d.kindergartensCount;
      students += d.studentsCount;
      toddlers += d.toddlersCount;
      teachers += d.teachersCount;
      leaders += d.leadersCount;
      olympiad += d.olympiadWinners;
      sports += d.sportWinners;
      certified += d.certifiedTeachersCount;
      qualitySum += d.educationQualityIndex;
      publicKindergartens += d.publicKindergartensCount ?? d.kindergartensCount;
      privateKindergartens += d.privateKindergartensCount ?? 0;
    });

    return {
      schools,
      kindergartens,
      students,
      toddlers,
      teachers,
      leaders,
      olympiad,
      sports,
      certified,
      qualityAvg: (qualitySum / districtsData.length).toFixed(1),
      publicKindergartens,
      privateKindergartens
    };
  }, []);

  // Charts configuration
  const schoolTypesData = useMemo(() => {
    if (selectedDistrict) {
      const pvt = selectedDistrict.privateSchoolsCount || 0;
      const pub = selectedDistrict.schoolsCount - pvt;
      let specialized = Math.max(0, Math.round(pub * 0.2));
      if (pub > 0 && specialized === 0 && pub > pvt) {
        specialized = 1;
      }
      const general = Math.max(0, pub - specialized);
      return [
        { name: "Davlat umumta'lim", value: general, color: "#3b82f6" },
        { name: "Ixtisoslashtirilgan & IDUM", value: specialized, color: "#10b981" },
        { name: "Xususiy maktablar", value: pvt, color: "#f59e0b" }
      ];
    }

    let totalPrivate = 0;
    districtsData.forEach(d => {
      totalPrivate += d.privateSchoolsCount || 0;
    });
    return [
      { name: "Davlat umumta'lim", value: 241, color: "#3b82f6" },
      { name: "Ixtisoslashtirilgan & IDUM", value: 62, color: "#10b981" },
      { name: "Xususiy maktablar", value: totalPrivate, color: "#f59e0b" }
    ];
  }, [selectedDistrict]);

  const historicalAdmissionTrend = [
    { yil: "2021", kirishFoizi: 28.5 },
    { yil: "2022", kirishFoizi: 32.1 },
    { yil: "2023", kirishFoizi: 36.8 },
    { yil: "2024", kirishFoizi: 41.2 },
    { yil: "2025", kirishFoizi: 45.4 }
  ];

  const handleSelectSchoolById = (id: string) => {
    let found = mockSchools.find(s => s.id === id);
    if (!found && id.startsWith("school-dynamic-") && selectedDistrict) {
      found = getSchoolsForDistrict(selectedDistrict.id).find(s => s.id === id);
    }
    if (!found) {
      for (const d of districtsData) {
        const dynamicList = getSchoolsForDistrict(d.id);
        const f = dynamicList.find(s => s.id === id);
        if (f) {
          found = f;
          break;
        }
      }
    }
    if (found) setSelectedSchool(found);
  };

  const handleSelectKindergartenById = (id: string) => {
    let found = mockKindergartens.find(k => k.id === id);
    if (!found && id.startsWith("kg-dynamic-") && selectedDistrict) {
      found = getKindergartensForDistrict(selectedDistrict.id).find(k => k.id === id);
    }
    if (!found) {
      for (const d of districtsData) {
        const dynamicList = getKindergartensForDistrict(d.id);
        const f = dynamicList.find(k => k.id === id);
        if (f) {
          found = f;
          break;
        }
      }
    }
    if (found) setSelectedKindergarten(found);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      
      {/* Top Banner Alert Indicator */}
      <header className="bg-gradient-to-r from-blue-700 to-indigo-850 p-3.5 border-b border-blue-600 text-center flex items-center justify-between px-6 gap-4 shadow-sm text-white">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-mono font-extrabold tracking-wide text-blue-50">
            SIRDARYO VILOYATI MAKTABGACHA VA MAKTAB TA'LIMI BOSHQARMASI RAQAMLI PORTALI
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono bg-emerald-600/90 text-white py-1 px-3 rounded-md border border-emerald-500/50 font-extrabold uppercase shadow-sm flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
            Tizim Holati: Faol (Online)
          </span>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Navigation Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          currentUserRole={currentUserRole}
          setCurrentUserRole={setCurrentUserRole}
        />

        {/* Content Viewframe */}
        <main className="flex-1 p-6 lg:p-8 space-y-6 overflow-y-auto bg-slate-50/50">
          
          {/* Quick Informational Notifications Header */}
          <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Sliders className="w-5 h-5 text-blue-600 shrink-0" />
              <div className="text-xs text-slate-700">
                <span className="font-bold text-slate-900">Administrator burchagi:</span> Siz hozirda <span className="text-blue-600 font-bold">"{userRoles.find(r => r.code === currentUserRole)?.name}"</span> roli huquqlari bilan ishlamoqdasiz.
              </div>
            </div>
            
            {/* Direct quick stats search options */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500">Tezkor o'tish:</span>
              <button onClick={() => { setSelectedDistrict(districtsData[0]); setActiveTab("dashboard"); }} className="py-1 px-2.5 bg-white hover:bg-slate-50 rounded border border-slate-205 text-[10.5px] font-bold text-slate-705 cursor-pointer shadow-sm">
                Guliston Sh. Pasporti
              </button>
              <button onClick={() => { setSelectedDistrict(districtsData[11]); setActiveTab("dashboard"); }} className="py-1 px-2.5 bg-white hover:bg-slate-50 rounded border border-slate-205 text-[10.5px] font-bold text-slate-705 cursor-pointer shadow-sm">
                Xovos Tumani
              </button>
            </div>
          </div>

          {/* TAB 1: GIS INTERACTIVE MAP AND COORDINATES EXPLORER */}
          {activeTab === "gis_map" && (
            <div id="gis-tab-view" className="space-y-6">
              
              {/* Map Canvas */}
              <SirdaryoMap 
                selectedDistrict={selectedDistrict}
                onSelectDistrict={(district) => {
                  setSelectedDistrict(district);
                  setActiveTab("dashboard");
                }}
                onSelectSchool={(school) => {
                  setSelectedSchool(school);
                  setActiveTab("schools");
                }}
                onSelectKindergarten={(kg) => {
                  setSelectedKindergarten(kg);
                  setActiveTab("kindergartens");
                }}
              />

              {/* GIS Markers Overlay */}
              <GISModule 
                onSelectSchool={handleSelectSchoolById}
                onSelectKindergarten={handleSelectKindergartenById}
                changeTab={setActiveTab}
              />

            </div>
          )}

          {/* TAB 2: PROVINCE OR DISTRICT EDUCATION DASHBOARD */}
          {activeTab === "dashboard" && (
            <div id="dashboard-tab-view" className="space-y-6">
              
              {/* Heading or back filter buttons */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-500/10 py-0.5 px-3 rounded-full">
                    SIRDARYO RAQAMLI MONITORS
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 mt-1">
                    {selectedDistrict ? `${selectedDistrict.name} Boshqaruv Pasporti` : "Sirdaryo Viloyati Raqamli Tahlil Paneli"}
                  </h2>
                </div>
                {selectedDistrict && (
                  <button 
                    onClick={() => setSelectedDistrict(null)}
                    className="py-1.5 px-3.5 bg-white hover:bg-slate-50 border border-slate-205 text-xs font-bold font-sans rounded-xl text-slate-700 cursor-pointer shadow-sm"
                  >
                    Barcha Tumanlar Jamlanmasiga Qaytish
                  </button>
                )}
              </div>

              {/* Real-time Indicator Indicators widgets row */}
              <div id="indicator-cards-grid" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                
                {/* 1. Jami maktablar */}
                <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between hover:border-blue-50 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-350">
                  <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Jami Maktablar</span>
                  <div className="mt-2.5 flex items-end justify-between">
                    <span className="text-2xl font-black text-slate-900 font-mono">
                      {selectedDistrict ? selectedDistrict.schoolsCount : totalStats.schools}
                    </span>
                    <GraduationCap className="w-5 h-5 text-blue-600 shrink-0" />
                  </div>
                  <div className="mt-1.5 text-[10px] text-slate-500 font-semibold font-sans">
                    {selectedDistrict ? (
                      <span className="flex items-center gap-1">
                        Davlat: <span className="font-bold text-blue-600">{selectedDistrict.publicSchoolsCount ?? selectedDistrict.schoolsCount}</span> | 
                        Xususiy: <span className="font-bold text-amber-600">{selectedDistrict.privateSchoolsCount ?? 0}</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        Davlat: <span className="font-bold text-blue-600">303</span> | 
                        Xususiy: <span className="font-bold text-amber-600">24</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* 2. Jami Bog'chalar */}
                <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between hover:border-pink-500 hover:shadow-lg hover:shadow-pink-500/5 transition-all duration-350">
                  <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Jami Bog'chalar</span>
                  <div className="mt-2.5 flex items-end justify-between">
                    <span className="text-2xl font-black text-slate-900 font-mono">
                      {selectedDistrict ? selectedDistrict.kindergartensCount : totalStats.kindergartens}
                    </span>
                    <HeartHandshake className="w-5 h-5 text-pink-550 shrink-0" />
                  </div>
                  <div className="mt-1.5 text-[10px] text-slate-500 font-semibold font-sans">
                    {selectedDistrict ? (
                      <span className="flex items-center gap-1">
                        Davlat: <span className="font-bold text-pink-600">{selectedDistrict.publicKindergartensCount ?? selectedDistrict.kindergartensCount}</span> | 
                        Nodavlat: <span className="font-bold text-purple-600">{selectedDistrict.privateKindergartensCount ?? 0}</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        Davlat: <span className="font-bold text-pink-600">{totalStats.publicKindergartens}</span> | 
                        Nodavlat: <span className="font-bold text-purple-600">{totalStats.privateKindergartens}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* 3. Jami O'quvchilar */}
                <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between hover:border-teal-500 hover:shadow-lg hover:shadow-teal-500/5 transition-all duration-350">
                  <span className="text-[10px] uppercase font-mono font-bold text-slate-400">O'quvchilar Soni</span>
                  <div className="mt-2.5 flex items-end justify-between">
                    <span className="text-xl font-black text-slate-900 font-mono">
                      {selectedDistrict ? selectedDistrict.studentsCount.toLocaleString() : totalStats.students.toLocaleString()}
                    </span>
                    <Users className="w-5 h-5 text-teal-605 shrink-0" />
                  </div>
                </div>

                {/* 4. Tarbiyalanuvchilar */}
                <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-500/5 transition-all duration-350">
                  <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Tarbiyalanuvchi</span>
                  <div className="mt-2.5 flex items-end justify-between">
                    <span className="text-xl font-black text-slate-900 font-mono">
                      {selectedDistrict ? selectedDistrict.toddlersCount.toLocaleString() : totalStats.toddlers.toLocaleString()}
                    </span>
                    <Sparkles className="w-5 h-5 text-amber-550 shrink-0" />
                  </div>
                </div>

                {/* 5. Jami pedagoglar */}
                <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-350">
                  <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Faol Pedagoglar</span>
                  <div className="mt-2.5 flex items-end justify-between">
                    <span className="text-2xl font-black text-slate-900 font-mono">
                      {selectedDistrict ? selectedDistrict.teachersCount : totalStats.teachers}
                    </span>
                    <Users className="w-5 h-5 text-indigo-600 shrink-0" />
                  </div>
                  <div className="mt-1.5 text-[10px] text-slate-500 font-semibold font-sans">
                    {selectedDistrict ? (
                      selectedDistrict.id === "guliston_shahar" ? (
                        <span className="text-indigo-600 font-bold">1,500 nafardan ortiq malakali pedagoglar</span>
                      ) : (
                        <span className="text-slate-500">Malakali o'qituvchilar faoliyatda</span>
                      )
                    ) : (
                      <span className="text-slate-500">Viloyat bo'yicha jami o'qituvchilar</span>
                    )}
                  </div>
                </div>

                {/* 6. OTMga kirish foizi */}
                <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col justify-between hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-350">
                  <span className="text-[10px] uppercase font-mono font-bold text-slate-400">OTMga Kirish rate</span>
                  <div className="mt-2.5 flex items-end justify-between">
                    <span className="text-2xl font-black text-emerald-600 font-mono">
                      {selectedDistrict ? `${selectedDistrict.universityEntranceRate}%` : "39.6%"}
                    </span>
                    <TrendingUp className="w-5 h-5 text-emerald-600 shrink-0" />
                  </div>
                </div>

              </div>

              {/* Additional Indicators Bar for detailed lists */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 bg-white border border-slate-200 rounded-xl text-center shadow-sm">
                  <span className="text-[10px] text-slate-500 font-mono font-semibold">Xalqaro Sertifikatli Ustozlar</span>
                  <p className="text-base font-bold text-slate-800 mt-1">{selectedDistrict ? selectedDistrict.certifiedTeachersCount : totalStats.certified} nafar</p>
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-xl text-center shadow-sm font-semibold">
                  <span className="text-[10px] text-slate-500 font-mono">Olimpiada G'oliblari</span>
                  <p className="text-base font-bold text-slate-800 mt-1">{selectedDistrict ? selectedDistrict.olympiadWinners : totalStats.olympiad} o'quvchi</p>
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-xl text-center shadow-sm">
                  <span className="text-[10px] text-slate-500 font-mono font-semibold">Sport G'olibi Medallari</span>
                  <p className="text-base font-bold text-slate-800 mt-1">{selectedDistrict ? selectedDistrict.sportWinners : totalStats.sports} ta</p>
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-xl text-center shadow-sm">
                  <span className="text-[10px] text-slate-500 font-mono font-semibold">O'rtacha Sifat Indexi (TSI)</span>
                  <p className="text-base font-bold text-emerald-600 font-mono mt-1">{selectedDistrict ? selectedDistrict.educationQualityIndex : totalStats.qualityAvg} ball</p>
                </div>
              </div>

              {/* Graphic charts analysis division */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* 1. Bar chart: Schools and kindergartens across districts */}
                <div className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded-3xl space-y-4 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-900 font-sans flex items-center gap-2">
                    <Building2 className="w-4.5 h-4.5 text-blue-600" />
                    Hududlar Kesimida Ta'lim Muassasalari Sonining Solishtirma Taqsimoti
                  </h3>
                  
                  <div className="h-[220px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={districtsData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="name" stroke="#475569" fontSize={9} interval={0} angle={-15} textAnchor="end" />
                        <YAxis stroke="#475569" fontSize={9} />
                        <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0" }} />
                        <Legend wrapperStyle={{ fontSize: 10 }} />
                        <Bar dataKey="schoolsCount" name="Maktablar" fill="#2563eb" radius={[3, 3, 0, 0]} />
                        <Bar dataKey="kindergartensCount" name="Bog'chalar" fill="#db2777" radius={[3, 3, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* 2. Pie Chart: Types of schools inside Sirdaryo */}
                <div className="bg-white border border-slate-200 p-6 rounded-3xl flex flex-col justify-between shadow-sm">
                  <h3 className="text-sm font-bold text-slate-900 font-sans flex items-center gap-2">
                    <Sliders className="w-4.5 h-4.5 text-indigo-600" />
                    Turdoshligi Bo'yicha Maktablar split
                  </h3>
                  
                  <div className="h-[160px] w-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={schoolTypesData}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={65}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {schoolTypesData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", fontSize: 10 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-1 text-xs">
                    {(() => {
                      const totalSum = schoolTypesData.reduce((acc, curr) => acc + curr.value, 0);
                      return schoolTypesData.map((item) => (
                        <div key={item.name} className="flex justify-between items-center text-slate-600">
                          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} /> {item.name}:</span>
                          <span className="font-bold text-slate-900 font-mono">
                            {item.value} ta ({totalSum > 0 ? Math.round((item.value / totalSum) * 100) : 0}%)
                          </span>
                        </div>
                      ));
                    })()}
                  </div>
                </div>

              </div>

              {/* Ranking analysis table */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Sirdaryo Viloyati Shahar va Tumanlar Reyting Jadvali (Heatmap)</h3>
                    <p className="text-[10px] text-slate-500 font-mono font-medium">TSI (Ta'lim Sifati Indeksi), sertifikatli pedagog ulushlar va olimpiada g'oliblari jamlama asosi.</p>
                  </div>
                  <Milestone className="w-5 h-5 text-indigo-550" />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="text-[10.5px] text-slate-500 uppercase tracking-widest font-mono border-b border-slate-205 bg-slate-50">
                      <tr>
                        <th className="p-3">Reyting</th>
                        <th className="p-3">Tuman/Shahar nomi</th>
                        <th className="p-3">Sifat ko'rsatkichi (TSI)</th>
                        <th className="p-3">OTM Kirish Rate</th>
                        <th className="p-3">Pedagog jami</th>
                        <th className="p-3">Sertifikatli ustozi</th>
                        <th className="p-3">Sportchilar yutug'i</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-700">
                      {districtsData.map((dist) => (
                        <tr 
                          key={dist.id} 
                          className={`hover:bg-slate-105 cursor-pointer transition-all ${selectedDistrict?.id === dist.id ? "bg-blue-50 border-l border-blue-500" : ""}`}
                          onClick={() => setSelectedDistrict(dist)}
                        >
                          <td className="p-3 font-bold text-blue-600 font-mono">#{dist.rating}-o'ri</td>
                          <td className="p-3 font-bold text-slate-900">{dist.name}</td>
                          <td className="p-3 font-bold font-mono">
                            <span className="py-0.5 px-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded">
                              {dist.educationQualityIndex} ball
                            </span>
                          </td>
                          <td className="p-3 font-semibold font-mono">{dist.universityEntranceRate}%</td>
                          <td className="p-3 font-mono text-slate-500">{dist.teachersCount} ta</td>
                          <td className="p-3 font-mono text-slate-650">{dist.certifiedTeachersCount} ta</td>
                          <td className="p-3 text-amber-600 font-mono font-bold">★ {dist.sportWinners} ta</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: SCHOOL BOOKLETS */}
          {activeTab === "schools" && (
            <div id="schools-tab-view" className="space-y-6">
              
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-sans">
                    Umumiy Maktablar Hujjatlar Pasporti
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    Tizimda mavjud bo'lgan ixtisoslashtirilgan maktablar va umumta'lim maktablarini tanlang. Har bir maktabning to'liq pasportini ko'rish uchun kartani bosing.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {visibleSchoolsList.map(sch => {
                    const isSelected = selectedSchool?.id === sch.id;
                    return (
                      <button
                        key={sch.id}
                        type="button"
                        onClick={() => setSelectedSchool(sch)}
                        className={`p-4 rounded-2xl border text-left flex gap-4 transition-all cursor-pointer group relative overflow-hidden ${
                          isSelected 
                            ? "bg-emerald-50/40 border-emerald-500 shadow-md ring-1 ring-emerald-500/50" 
                            : "bg-slate-50/50 border-slate-200 hover:bg-slate-100/50 hover:border-slate-350"
                        }`}
                      >
                        {/* School image thumbnail */}
                        <div className="w-20 h-20 rounded-xl overflow-hidden shadow-sm shrink-0 bg-slate-200 border border-slate-200 relative">
                          <img 
                            src={getSchoolImage(sch.id)} 
                            alt={sch.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        
                        {/* Details */}
                        <div className="min-w-0 flex flex-col justify-between py-0.5 flex-1">
                          <div>
                            <h4 className={`text-sm md:text-base font-extrabold font-sans leading-tight transition-colors line-clamp-2 ${
                              isSelected ? "text-emerald-950 font-black" : "text-slate-800 group-hover:text-slate-950"
                            }`}>
                              {sch.name}
                            </h4>
                            <p className="text-[11px] text-slate-500 font-medium truncate mt-1">
                              Manzil: {sch.address}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-3 text-[10px] font-mono text-slate-400 font-bold mt-1">
                            <span>Sig'im: <strong className="text-slate-700">{sch.capacity}</strong></span>
                            <span>•</span>
                            <span>O'quvchi: <strong className="text-slate-700">{sch.activeStudents}</strong></span>
                          </div>
                        </div>

                        {isSelected && (
                          <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedSchool ? (
                <SchoolPassportView school={selectedSchool} />
              ) : (
                <p className="text-xs text-slate-500 text-center py-8">Maktabni tanlang.</p>
              )}

            </div>
          )}

          {/* TAB 4: KINDERGARTENS PASSPORTS */}
          {activeTab === "kindergartens" && (
            <div id="kindergartens-tab-view" className="space-y-6">
              
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-sans">
                    Davlat Maktabgacha Ta'lim Tashkilotlari Pasporti (DMTT)
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    Tizimda mavjud bo'lgan maktabgacha ta'lim tashkilotlarini tanlang. Har bir bog'chaning to'liq pedagogik tahlil pasportini ko'rish uchun kartani bosing.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {visibleKindergartensList.map(kg => {
                    const isSelected = selectedKindergarten?.id === kg.id;
                    return (
                      <button
                        key={kg.id}
                        type="button"
                        onClick={() => setSelectedKindergarten(kg)}
                        className={`p-4 rounded-2xl border text-left flex gap-4 transition-all cursor-pointer group relative overflow-hidden ${
                          isSelected 
                            ? "bg-pink-50/40 border-pink-500 shadow-md ring-1 ring-pink-500/50" 
                            : "bg-slate-50/50 border-slate-200 hover:bg-slate-100/50 hover:border-slate-350"
                        }`}
                      >
                        {/* Kindergarten image thumbnail */}
                        <div className="w-20 h-20 rounded-xl overflow-hidden shadow-sm shrink-0 bg-slate-200 border border-slate-200 relative">
                          <img 
                            src={getKindergartenImage(kg.id)} 
                            alt={kg.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        
                        {/* Details */}
                        <div className="min-w-0 flex flex-col justify-between py-0.5 flex-1">
                          <div>
                            <h4 className={`text-sm md:text-base font-extrabold font-sans leading-tight transition-colors line-clamp-2 ${
                              isSelected ? "text-pink-950 font-black font-sans" : "text-slate-800 group-hover:text-slate-950"
                            }`}>
                              {kg.name}
                            </h4>
                            <p className="text-[11px] text-slate-500 font-medium truncate mt-1">
                              Manzil: {kg.address}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-3 text-[10px] font-mono text-slate-400 font-bold mt-1">
                            <span>Sig'im: <strong className="text-slate-700">{kg.capacity}</strong></span>
                            <span>•</span>
                            <span>Bolalar: <strong className="text-slate-700">{kg.activeChildren}</strong></span>
                          </div>
                        </div>

                        {isSelected && (
                          <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-pink-500 animate-pulse" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedKindergarten ? (
                <KindergartenPassportView kindergarten={selectedKindergarten} />
              ) : (
                <p className="text-xs text-slate-500 text-center py-8">Bog'chani tanlang.</p>
              )}

            </div>
          )}          {/* TAB 5: TEACHERS MODULE & ADVANTAGES */}
          {activeTab === "teachers" && (
            <div id="teachers-tab-view" className="space-y-6">
              
              <div className="p-6 bg-white border border-slate-205 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-5">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Kadrolar Monitoring Integratsiyasi</h3>
                    <p className="text-xs text-slate-500 font-medium">Vazirlikning yagona malaka oshirish va attestatsiya ma'lumotlar bazasi.</p>
                  </div>
                  <Users className="w-5 h-5 text-amber-550" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <span className="text-slate-500 text-[10px] uppercase font-mono block font-bold">Magistrlar & PhD unvonlilar</span>
                    <p className="text-2xl font-black text-slate-900 mt-1 font-mono">14 nafar <span className="text-xs font-normal text-slate-500">(12.4% o'sish)</span></p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <span className="text-slate-500 text-[10px] uppercase font-mono block font-bold">Malaka oshirish muddati</span>
                    <p className="text-2xl font-black text-slate-900 mt-1 font-mono">94 % <span className="text-xs font-semibold text-emerald-600">Yaroqli muddat</span></p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <span className="text-slate-500 text-[10px] uppercase font-mono block font-bold">Yosh mutaxassislar integratsiyasi</span>
                    <p className="text-2xl font-black text-slate-900 mt-1 font-mono">18 ta <span className="text-xs font-normal text-slate-500">vakansiyalar to'ldirildi</span></p>
                  </div>
                </div>
              </div>

              {/* Attestation criteria diagram */}
              <div className="bg-white p-6 border border-slate-200 rounded-3xl shadow-sm">
                <h4 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-203 pb-3 mb-4">
                  Viloyat bo'yicha attestatsiya muvaffaqiyat taqsimoti
                </h4>
                <div className="text-xs space-y-4">
                  <p className="text-slate-705 leading-relaxed font-semibold">
                    Pedagog toifalarini tasdiqlash uchun o'tkazilgan joriy davlat attestatsiyasi tahlili shuni ko'rsatadiki, Sirdaryo viloyati bo'yicha imtihondan muvaffaqiyatli o'tish ko'rsatkichi <span className="text-emerald-600 font-bold">92.4%</span> ni tashkil etgan. 
                  </p>
                  
                  <div className="space-y-2 mt-4 p-4.5 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="flex justify-between font-medium">
                      <span>Kutilayotgan munitsipal attestatsiyalar (2026/2027):</span>
                      <span className="font-bold text-slate-900">412 nafar pedagog</span>
                    </div>
                    <div className="flex justify-between font-medium">
                      <span>Oliy toifa tasdiqlaganlar:</span>
                      <span className="font-bold text-emerald-600">88 ta toifa</span>
                    </div>
                    <div className="flex justify-between font-medium text-slate-700">
                      <span>Sertifikatli rus tili va ingliz tili dars beruvchilari:</span>
                      <span className="font-bold text-blue-600">312 nafar</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}          {/* TAB 6: LIBRARY AND PSYCHOLOGICAL SUPPORT */}
          {activeTab === "library_psychology" && (
            <div id="library-tab-view" className="space-y-6">
              
              <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-5">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Raqamli Kutubxonachilik va Psixologiya Monitoringi</h3>
                    <p className="text-xs text-slate-500 font-medium">Kitobxonlik reytinglari hamda xavf guruhidagi o'quvchilar diagnostik analitikasi.</p>
                  </div>
                  <BookOpen className="w-5 h-5 text-teal-600" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  
                  {/* Library statistics summary */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-205 space-y-3">
                    <span className="text-teal-650 font-mono font-bold uppercase block text-[10px] tracking-wider border-b border-slate-200 pb-1.5">Raqamli Kutubxonachilik</span>
                    <div className="space-y-2 text-slate-700 font-medium">
                      <div className="flex justify-between">
                        <span>Jami darslik va badiiy kitoblar:</span>
                        <span className="font-bold text-slate-900">450k jild</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Elektron darsliklar (QR-kodli):</span>
                        <span className="font-bold text-slate-900">120k ta</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Yillik o'rtacha kitobxonlik reytingi:</span>
                        <span className="text-emerald-700 font-bold font-mono">8.4 / 10.0</span>
                      </div>
                    </div>
                  </div>

                  {/* Psychologists assistance stats */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-205 space-y-3">
                    <span className="text-pink-600 font-mono font-bold uppercase block text-[10px] tracking-wider border-b border-slate-200 pb-1.5">Psixologik Diagnostika Tizimi</span>
                    <div className="space-y-2 text-slate-700 font-medium">
                      <div className="flex justify-between">
                        <span>Psixolog dars jadvali bog'langan:</span>
                        <span className="text-emerald-600 font-bold">HA (Sinf darajasida)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Diagnostikadan o'tgan o'quvchilar:</span>
                        <span className="font-bold text-slate-900">18,400 nafar</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Monitoring sessiyalari:</span>
                        <span className="font-bold text-slate-900">342 ta</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* TAB 7: FINANCE, PARENTS FEEDBACK & SURVEYS */}
          {activeTab === "finance_parents" && (
            <div id="finance-tab-view" className="space-y-6">
              
              <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-5">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Moliya, Investitsiya va Jamoatchilik So'rovnomasi</h3>
                    <p className="text-xs text-slate-500 font-medium">Ota-onalar murojaat shakli, maktab budjeti taqsimlanish smetasi.</p>
                  </div>
                  <HelpCircle className="w-5 h-5 text-cyan-600" />
                </div>

                <div className="text-xs text-slate-755 leading-relaxed p-4.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <p className="font-medium text-slate-700">
                    Sirdaryo viloyati bo'yicha joriy yilda ta'lim ob'ektlarini kapital rekonstruksiya qilish va jihozlash uchun jami <span className="font-bold text-slate-900">45.8 mlrd UZS</span> davlat budjeti mablag'lari ajratildi. Ota-onalarning ta'lim unumdorligi va shart-sharoitlardan qoniqish ko'rsatkichi so'nggi so'rovnomada <span className="text-emerald-650 font-bold font-mono">81.2%</span> qoniqarli deb belgilandi.
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* TAB 8: AI PRO MONITORING CENTER */}
          {activeTab === "ai_center" && (
            <AICenter 
              selectedSchool={selectedSchool}
              selectedDistrict={selectedDistrict}
            />
          )}

          {/* TAB 9: ARCHIVE INTEGRATIONS */}
          {activeTab === "archives" && (
            <div id="archives-tab-view" className="space-y-6">
              
              {/* Report export tools */}
              <ReportModal />

              {/* Archive lists */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                <h4 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-200 pb-3 mb-4">
                  Rasmiy Hujjatlar va Litsenziyalar Arxivi (PDF ko'ruvchi)
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: "Boshqarma Nizomi va Ustav mezonlari", date: "2025-05-12", code: "USTAV-2025" },
                    { title: "IDUM va Ixtisoslashgan Ta'lim Litsenziyalash Nizomi", date: "2024-11-20", code: "LIC-9426" },
                    { title: "Sirdaryo Isitish tizimlari qayta jihozlash buyruqlari", date: "2025-10-02", code: "ORDER-104" },
                    { title: "Yillik audit hisoboti - Sirdaryo Viloyati", date: "2025-12-30", code: "EX-AUDIT-25" }
                  ].map((doc) => (
                    <div key={doc.code} className="p-4 bg-slate-55 border border-slate-200 rounded-xl flex items-center justify-between">
                      <div className="text-xs">
                        <span className="text-[10px] text-slate-500 font-mono block">Hujjat kodi: {doc.code}</span>
                        <h4 className="text-slate-800 font-bold mt-1">{doc.title}</h4>
                        <span className="text-[10px] text-slate-500 font-mono">Sana: {doc.date}</span>
                      </div>
                      
                      {/* Trigger quick mockup receipt file */}
                      <button 
                        onClick={() => {
                          setToastMessage(`"${doc.title}" hujjati PDF shakliga keltirildi va yuklandi.`);
                          setTimeout(() => setToastMessage(null), 4000);
                        }}
                        className="p-2 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-slate-900 text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Download className="w-4 h-4" />
                        PDF
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </main>

      </div>

      {/* Floating interactive toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-slate-900 border border-slate-700 text-white py-3.5 px-5 rounded-2xl shadow-2xl z-50 flex items-center gap-2.5 animate-bounce font-medium text-xs font-sans">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
