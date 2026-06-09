/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { SchoolPassport } from "../types";
import { getSchoolImage } from "../mockData";
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Calendar, 
  Users, 
  UserSquare, 
  ShieldCheck, 
  FileSpreadsheet, 
  Zap, 
  BookOpen, 
  TrendingUp, 
  Trophy, 
  Wrench,
  Dna,
  Cpu,
  Bookmark,
  Activity,
  HeartPulse,
  Coins,
  ArrowDownToLine,
  GraduationCap,
  Award,
  Percent,
  Briefcase
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, ComposedChart, Line } from "recharts";

interface SchoolPassportViewProps {
  school: SchoolPassport;
}

export default function SchoolPassportView({ school }: SchoolPassportViewProps) {
  const [innerTab, setInnerTab] = useState<"general" | "leaders" | "students" | "teachers" | "material_finance">("general");
  const [activeGradYear, setActiveGradYear] = useState<number | null>(null);

  // Summing student counts for chart representation
  const gradeChartData = Object.entries(school.studentStats.gradeDistribution).map(([grade, count]) => ({
    name: `${grade}-sinf`,
    Oquvchilar: count
  }));

  const graduatesChartData = school.graduatesHistory.map(g => ({
    Yil: g.year,
    Jami: g.totalGraduates,
    OTM: g.universityEntered,
    Grant: g.grantCount
  }));

  // Resolve active grad year safely
  const sortedGradHistory = [...school.graduatesHistory].sort((a, b) => b.year - a.year);
  const selectedYear = activeGradYear && school.graduatesHistory.some(g => g.year === activeGradYear)
    ? activeGradYear
    : (sortedGradHistory[0]?.year || 2025);

  const selectedYearData = school.graduatesHistory.find(g => g.year === selectedYear) || school.graduatesHistory[0];

  return (
    <div id="school-passport-card" className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
      
      {/* Top Profile Header */}
      <div className="p-8 bg-gradient-to-r from-blue-50 via-slate-50 to-indigo-50 border-b border-slate-205 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        <div className="relative flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="w-28 h-24 rounded-2xl overflow-hidden shadow-lg border-4 border-white shrink-0 bg-slate-100 flex items-center justify-center relative group">
            <img 
              src={getSchoolImage(school.id)} 
              alt={school.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Building2 className="w-6 h-6 text-white" />
            </div>
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[10px] font-mono font-bold bg-blue-100 text-blue-800 border border-blue-200 py-0.5 px-3 rounded-full uppercase">
                ID: {school.id.toUpperCase()}
              </span>
              <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 py-0.5 px-3 rounded-full uppercase font-semibold">
                TA'LIM SIFATI INDEX (TSI): {school.academicStats.qualityRate}%
              </span>
            </div>
            
            <h2 className="text-2xl font-extrabold text-slate-900 mt-2 leading-tight">
              {school.name}
            </h2>
            
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-slate-500 text-xs mt-3.5 font-sans">
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-4 h-4 text-blue-500" />
                {school.address}
              </span>
              <span className="flex items-center gap-1.5 font-mono font-medium">
                <Calendar className="w-4 h-4 text-indigo-500" />
                Tashkil topgan yili: {school.establishedYear}
              </span>
            </div>
          </div>
        </div>

        {/* Sub Navigation Tabs */}
        <div className="flex flex-wrap gap-1 mt-8 border-b border-slate-200">
          {[
            { id: "general", label: "Umumiy Ma'lumot", icon: Bookmark },
            { id: "leaders", label: "Rahbariyat & Qabul", icon: UserSquare },
            { id: "students", label: "O'quvchilar & To'garaklar", icon: Users },
            { id: "teachers", label: "Pedagoglar & Attestatsiya", icon: ShieldCheck },
            { id: "material_finance", label: "Moliya & Sharoitlar", icon: Wrench }
          ].map(tab => {
            const Icon = tab.icon;
            const isSelected = innerTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`school-tab-${tab.id}`}
                onClick={() => setInnerTab(tab.id as any)}
                className={`py-2 px-4 text-xs font-bold font-sans rounded-t-lg flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                  isSelected 
                    ? "border-blue-600 text-blue-650 bg-white font-extrabold shadow-sm" 
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Core View Area */}
      <div className="p-8 bg-slate-50/40">

        {/* TAB 1: GENERAL PASSPORT STATS */}
        {innerTab === "general" && (
          <div id="school-tab-general-content" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Box 1: Quick details */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-100 pb-2">
                  Aloqa va Manzillar
                </h3>
                
                <div className="space-y-3.5 text-xs text-slate-655 font-sans font-medium">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                    <span className="text-slate-800">{school.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span className="truncate text-slate-800">{school.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-teal-650 shrink-0" />
                    <a href={school.website} target="_blank" rel="noreferrer" className="text-blue-600 underline hover:text-blue-700 font-bold">
                      Veb-saytga havola
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                    <span className="font-mono text-slate-800">Coordinates: {school.latitude}, {school.longitude}</span>
                  </div>
                </div>
              </div>

              {/* Box 2: Core capacity stats */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-100 pb-2">
                  Quvvat va Xavfsizlik
                </h3>
                
                <div className="space-y-3 font-medium">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Loyiha quvvati:</span>
                    <span className="font-bold text-slate-800">{school.capacity} o'rin</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Faol o'quvchilar:</span>
                    <span className="font-bold text-slate-800">{school.activeStudents} nafar</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Jihozlanganlik foizi:</span>
                    <span className="font-bold text-emerald-600">{school.facilities.equippedRate}%</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Xavfsizlik darajasi indexi:</span>
                    <span className="font-bold text-blue-600">{school.security.securityIndex}%</span>
                  </div>
                </div>
              </div>

              {/* Box 3: General ratings metrics */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-100 pb-2">
                  O'quv-Tarbiyaviy Ko'rsatkichlar
                </h3>
                
                <div className="space-y-3 font-medium">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">O'rtacha Davomat:</span>
                    <span className="font-bold text-emerald-600 font-mono">{school.academicStats.attendanceRate}%</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">O'rtacha baho (GPA):</span>
                    <span className="font-bold text-slate-800 font-mono">{school.academicStats.gpa} / 5.0</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Ma'naviy-tadbirlar (Yillik):</span>
                    <span className="font-bold text-slate-800">{school.academicStats.educationalEventsCount} ta</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Profilaktik hisobda:</span>
                    <span className="font-bold font-mono text-rose-600">{school.academicStats.preventionListCount} nafar</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Deep Subjects list of elements */}
            <div className="p-5 bg-gradient-to-r from-blue-50 to-slate-50 border border-slate-200 rounded-2xl">
              <h4 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-wider mb-3">
                Chuqurlashtirib O’tiladigan Fanlar:
              </h4>
              <div className="flex flex-wrap gap-2">
                {school.deepSubjects.map(sub => (
                  <span key={sub} className="py-1.5 px-3 bg-blue-100 text-blue-700 text-xs font-semibold rounded-lg border border-blue-200">
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            {/* Foreign languages stats */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-100 pb-2 mb-4">
                Xorijiy Tillar Bo'limi
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="text-[10px] text-slate-500 uppercase tracking-wider font-mono border-b border-slate-200 bg-slate-50">
                    <tr>
                      <th className="p-3">Xorijiy Til</th>
                      <th className="p-3">Guruhlar soni</th>
                      <th className="p-3">O'quvchilar soni</th>
                      <th className="p-3">Pedagoglar</th>
                      <th className="p-3">Sertifikatlanganlar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                    {school.languages.map(lang => (
                      <tr key={lang.name} className="hover:bg-slate-50/50">
                        <td className="p-3 font-bold text-slate-900">{lang.name} tili</td>
                        <td className="p-3 font-mono">{lang.groupsCount} ta</td>
                        <td className="p-3 font-mono">{lang.studentsCount} o'quvchi</td>
                        <td className="p-3 font-mono">{lang.teachersCount} o'qituvchi</td>
                        <td className="p-3">
                          <span className="py-0.5 px-2 bg-emerald-50 text-emerald-700 rounded border border-emerald-200 font-bold font-mono">
                            {lang.certificateCount} pedagog
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Graduate graph tracking (Last 5 years) */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              
              {/* Card Header & Average Highlights */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-100 pb-5 gap-4">
                <div>
                  <h4 className="text-base font-extrabold text-slate-900 font-sans tracking-tight flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-indigo-600" />
                    Oxirgi 5 Yillik Bitiruvchilar Dinamikasi va OTMga Kirish Tahlili
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Oliy ta'lim muassasalariga qabul ko'rsatkichlari, grantlar, shartnomalar va bandlik monitoringi
                  </p>
                </div>
                
                {/* Micro highlights widgets */}
                <div className="flex flex-wrap gap-2.5">
                  <div className="py-2 px-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2">
                    <Percent className="w-4 h-4 text-emerald-600" />
                    <div className="text-left">
                      <p className="text-[9px] uppercase font-bold tracking-wider text-slate-400 font-mono">5 YILLIK O'RTACHA</p>
                      <p className="text-xs font-extrabold font-mono text-emerald-700">
                        {(school.graduatesHistory.reduce((sum, item) => sum + (item.universityEntered / item.totalGraduates * 100), 0) / school.graduatesHistory.length).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                  {(() => {
                    const best = [...school.graduatesHistory].map(g => ({
                      year: g.year,
                      rate: (g.universityEntered / g.totalGraduates * 100)
                    })).sort((a, b) => b.rate - a.rate)[0];
                    return best ? (
                      <div className="py-2 px-3.5 bg-indigo-50/50 rounded-xl border border-indigo-100 flex items-center gap-2">
                        <Award className="w-4 h-4 text-indigo-600" />
                        <div className="text-left">
                          <p className="text-[9px] uppercase font-bold tracking-wider text-indigo-400 font-mono">ENG YAXSHI KO'RSATKICH</p>
                          <p className="text-xs font-extrabold font-mono text-indigo-700">
                            {best.year}-y. ({best.rate.toFixed(1)}%)
                          </p>
                        </div>
                      </div>
                    ) : null;
                  })()}
                </div>
              </div>

              {/* Interactive timeline switcher */}
              <div className="flex items-center justify-between bg-zinc-50/80 border border-slate-200 rounded-2xl p-2 max-w-full overflow-x-auto gap-2">
                <span className="text-[10px] uppercase font-mono font-bold text-slate-450 px-3 whitespace-nowrap shrink-0">TAHLIL YILINI TANLANG:</span>
                <div className="flex gap-1">
                  {school.graduatesHistory.map(item => {
                    const isSelected = item.year === selectedYear;
                    return (
                      <button
                        type="button"
                        key={item.year}
                        onClick={() => setActiveGradYear(item.year)}
                        className={`py-1.5 px-4 font-mono text-xs font-extrabold rounded-xl cursor-pointer transition-all ${
                          isSelected
                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md font-black"
                            : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                        }`}
                      >
                        {item.year}-yil
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Grid content */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                
                {/* Chart Column (lg:col-span-3) */}
                <div className="lg:col-span-3 border border-slate-150 rounded-2xl p-4 bg-slate-50/30 flex flex-col justify-between">
                  <div>
                    <h5 className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-1.5">GRAFIK TAHLIL (YILMA-YIL SOLISHTIRISH)</h5>
                    <p className="text-[10px] text-slate-400 font-medium mb-3">Ustunlardan birini bosing - o'sha yilning to'liq tahlili o'ng tarafdagi panelda yangilanadi.</p>
                  </div>
                  
                  {/* Styled bar chart */}
                  <div className="h-[230px] w-full mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart 
                        data={school.graduatesHistory} 
                        onClick={(data) => {
                          if (data && data.activeLabel) {
                            const y = Number(data.activeLabel);
                            if (school.graduatesHistory.some(g => g.year === y)) {
                              setActiveGradYear(y);
                            }
                          }
                        }}
                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="year" stroke="#475569" fontSize={11} fontWeight={700} />
                        <YAxis stroke="#475569" fontSize={11} fontWeight={700} />
                        <Tooltip 
                          cursor={{ fill: '#f1f5f9', opacity: 0.8 }}
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const item = payload[0].payload;
                              return (
                                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-md text-xs space-y-1.5 font-sans">
                                  <p className="font-extrabold text-slate-900 border-b border-slate-100 pb-1 mb-1 font-mono">{item.year}-yil</p>
                                  <p className="text-slate-600 flex justify-between gap-4 font-semibold">Jami bitiruvchi: <strong className="text-slate-800 font-mono font-black">{item.totalGraduates} o'quvchi</strong></p>
                                  <p className="text-emerald-700 flex justify-between gap-4 font-semibold">OTMga kirgan: <strong className="text-emerald-850 font-mono font-black">{item.universityEntered} o'quvchi</strong></p>
                                  <p className="text-indigo-700 flex justify-between gap-4 font-semibold">Kollej/Texnikum: <strong className="text-indigo-850 font-mono font-black">{item.vocationalCount} o'quvchi</strong></p>
                                  <p className="text-blue-700 flex justify-between gap-4 font-semibold">Ishchi (Band): <strong className="text-blue-850 font-mono font-black">{item.employedCount} o'quvchi</strong></p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', paddingTop: '10px' }} />
                        <Bar dataKey="totalGraduates" fill="#4f46e5" activeBar={{ fill: '#3730a3' }} radius={[6, 6, 0, 0]} name="Jami Bitiruvchilar" maxBarSize={30} />
                        <Bar dataKey="universityEntered" fill="#10b981" activeBar={{ fill: '#047857' }} radius={[6, 6, 0, 0]} name="OTMga Kirganlar" maxBarSize={30} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Selected Year Interactive Bento (lg:col-span-2) */}
                <div className="lg:col-span-2 space-y-3.5 flex flex-col justify-between">
                  
                  {/* Title card */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                    <div>
                      <h5 className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">YIL KO'RSATKICHLARI</h5>
                      <p className="text-base font-extrabold text-indigo-950 mt-0.5">{selectedYear}-yil Sarhisobi</p>
                    </div>
                    <span className="py-1 px-2.5 bg-indigo-50 text-indigo-700 rounded-lg text-[10px] font-extrabold font-mono border border-indigo-200">
                      TANLANGAN YIL
                    </span>
                  </div>

                  {/* Main admission KPI */}
                  <div className="p-4 bg-emerald-50 text-emerald-950 border border-emerald-200 rounded-2xl flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600 mb-1">OTMga qabul qilinganlar ulushi</p>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl font-black font-mono text-emerald-800 leading-none">
                          {((selectedYearData.universityEntered / selectedYearData.totalGraduates) * 100).toFixed(1)}%
                        </span>
                        <span className="text-xs text-emerald-600 font-bold">kirish</span>
                      </div>
                      <p className="text-xs text-emerald-700 mt-1.5 font-bold">
                        {selectedYearData.universityEntered} nafar  ({selectedYearData.totalGraduates} jami bitiruvchidan)
                      </p>
                    </div>
                    
                    <div className="w-12 h-12 bg-white border border-emerald-200 rounded-xl flex items-center justify-center text-emerald-600 shadow-sm shrink-0">
                      <GraduationCap className="w-7 h-7" />
                    </div>
                  </div>

                  {/* Budget Funding Distribution */}
                  <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm">
                    <div className="flex justify-between items-center text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      <span>moliyalashtirish shakli</span>
                      <span className="text-emerald-600">davlat granti ulushi</span>
                    </div>

                    <div className="flex gap-4 items-center">
                      <div className="text-center shrink-0">
                        <p className="text-2xl font-black font-mono text-slate-800">
                          {selectedYearData.grantCount}
                        </p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase">GRANT</p>
                      </div>

                      <div className="flex-1 space-y-1">
                        {/* Custom horizontal progress meter */}
                        <div className="w-full bg-slate-100 rounded-full h-3.5 overflow-hidden flex shadow-inner">
                          {selectedYearData.universityEntered > 0 ? (
                            <>
                              <div 
                                className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-full" 
                                style={{ width: `${(selectedYearData.grantCount / selectedYearData.universityEntered) * 100}%` }}
                                title="Davlat Granti"
                              />
                              <div 
                                className="bg-gradient-to-r from-indigo-500 to-indigo-400 h-full" 
                                style={{ width: `${(selectedYearData.contractCount / selectedYearData.universityEntered) * 100}%` }}
                                title="To'lov-kontrakt"
                              />
                            </>
                          ) : (
                            <div className="bg-slate-200 w-full h-full" />
                          )}
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-500 font-extrabold font-mono pt-0.5">
                          <span className="text-emerald-700">{selectedYearData.grantCount} grant ({selectedYearData.universityEntered > 0 ? ((selectedYearData.grantCount / selectedYearData.universityEntered) * 100).toFixed(0) : 0}%)</span>
                          <span className="text-indigo-700">{selectedYearData.contractCount} kontrakt ({selectedYearData.universityEntered > 0 ? ((selectedYearData.contractCount / selectedYearData.universityEntered) * 100).toFixed(0) : 0}%)</span>
                        </div>
                      </div>

                      <div className="text-center shrink-0">
                        <p className="text-2xl font-black font-mono text-slate-800">
                          {selectedYearData.contractCount}
                        </p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase">KONTRAKT</p>
                      </div>
                    </div>
                  </div>

                  {/* Activity after graduation stats */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                    <h6 className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 border-b border-slate-150 pb-1.5 mb-2.5">boshqa statuslar tahlili</h6>
                    
                    <div className="grid grid-cols-3 gap-2 font-medium">
                      
                      <div className="bg-white border border-slate-155 p-2.5 rounded-xl text-center shadow-sm">
                        <p className="text-[10px] text-slate-400 font-extrabold uppercase">Kollej / Tex.</p>
                        <p className="text-base font-extrabold font-mono text-slate-800 mt-1">{selectedYearData.vocationalCount} ta</p>
                        <p className="text-[9px] text-slate-450 font-bold font-mono leading-none mt-0.5">({((selectedYearData.vocationalCount / selectedYearData.totalGraduates) * 100).toFixed(0)}%)</p>
                      </div>

                      <div className="bg-white border border-slate-155 p-2.5 rounded-xl text-center shadow-sm">
                        <p className="text-[10px] text-slate-400 font-extrabold uppercase">Ishchi (Band)</p>
                        <p className="text-base font-extrabold font-mono text-indigo-700 mt-1">{selectedYearData.employedCount} ta</p>
                        <p className="text-[9px] text-indigo-400 font-bold font-mono leading-none mt-0.5">({((selectedYearData.employedCount / selectedYearData.totalGraduates) * 100).toFixed(0)}%)</p>
                      </div>

                      <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-center shadow-sm">
                        <p className="text-[10px] text-amber-600 font-extrabold uppercase">Band emaslar</p>
                        <p className="text-base font-extrabold font-mono text-amber-800 mt-1">{selectedYearData.unemployedCount} ta</p>
                        <p className="text-[9px] text-amber-500 font-bold font-mono leading-none mt-0.5">({((selectedYearData.unemployedCount / selectedYearData.totalGraduates) * 100).toFixed(0)}%)</p>
                      </div>

                    </div>
                  </div>

                </div>

              </div>

              {/* Dynamic explanations narrative block (Uzbek Text for human synthesis) */}
              {selectedYearData && (
                <div className="p-5 bg-gradient-to-r from-indigo-50/60 to-blue-50/60 border border-blue-150 rounded-2xl flex gap-3.5 items-start mt-2">
                  <div className="p-2.5 bg-blue-100 border border-blue-200 text-blue-700 rounded-xl shrink-0 mt-0.5">
                    <TrendingUp className="w-5 h-5 animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h6 className="text-xs font-black text-blue-950 font-sans uppercase tracking-wider">Tizim Tahliliy Sharhi ({selectedYear}-yil)</h6>
                    <p className="text-xs text-slate-705 font-medium leading-relaxed">
                      {selectedYearData.year}-yilda maktabni jami <strong className="text-slate-900 font-extrabold">{selectedYearData.totalGraduates} nafar</strong> o'quvchi bitirgan. Ulardan <strong className="text-emerald-800 font-extrabold">{selectedYearData.universityEntered} nafari (ulushi {((selectedYearData.universityEntered / selectedYearData.totalGraduates) * 100).toFixed(1)}%)</strong> oliy ta'lim muassasalariga (OTM) muvaffaqiyatli qabul qilindi. O'qishga kirganlarning <strong className="text-indigo-850 font-extrabold">{selectedYearData.grantCount} nafari</strong> davlat granti, <strong className="text-slate-800 font-extrabold">{selectedYearData.contractCount} nafari</strong> esa to'lov-kontrakt asosida tahsil olmoqda. Shuningdek, qolgan o'quvchilardan <strong className="text-slate-800 font-bold">{selectedYearData.vocationalCount} nafari</strong> professional kollejlarga yo'naltirildi hamda <strong className="text-slate-850 font-bold">{selectedYearData.employedCount} nafarining</strong> ish faoliyati va bandligi to'liq ta'minlandi.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: LEADERSHIP & OFFICE DETAILS */}
        {innerTab === "leaders" && (
          <div id="school-tab-leaders-content" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(school.leaders).map(([key, leader]) => (
              <div key={key} className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-5 items-start">
                <img 
                  src={leader.photo} 
                  alt={leader.fullName} 
                  className="w-24 h-24 rounded-xl object-cover shrink-0 border border-slate-200 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                
                <div className="space-y-2 text-xs flex-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 bg-blue-50 py-0.5 px-2.5 rounded-full inline-block">
                    {leader.role}
                  </span>
                  
                  <h4 className="text-sm font-bold text-slate-905">
                    {leader.fullName}
                  </h4>
                  
                  <div className="space-y-1 text-slate-600 font-medium">
                    <p><span className="text-slate-400 font-mono">Ma'lumoti:</span> {leader.education}</p>
                    <p><span className="text-slate-400 font-mono">Mutaxassisligi:</span> {leader.specialty}</p>
                    <p><span className="text-slate-400 font-mono">Ish staji:</span> {leader.experienceYear} yil</p>
                    <p><span className="text-slate-400 font-mono">Qabul vaqti:</span> {leader.receptionHours}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex justify-between gap-2">
                    <a href={`tel:${leader.phone}`} className="flex-1 py-1.5 px-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-center font-bold text-[10px] text-blue-600">
                      TEL: {leader.phone}
                    </a>
                    <a href={`mailto:${leader.email}`} className="flex-1 py-1.5 px-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-center font-bold text-[10px] text-slate-600 truncate">
                      EMAIL
                    </a>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: STUDENTS & CLUBS */}
        {innerTab === "students" && (
          <div id="school-tab-students-content" className="space-y-6">
            
            {/* Split cards: student types and diagram */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Category distribution */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 col-span-1">
                <h3 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-100 pb-2">
                  ijtimoiy-guruhlar monitoringi
                </h3>
                
                <div className="space-y-3.5 text-xs font-medium">
                  <div className="flex justify-between items-center text-slate-650">
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-pink-500" /> Qizlar jami:</span>
                    <span className="font-bold text-slate-800 font-mono">{school.studentStats.girls} nafar</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-650">
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> O'g'il bolalar:</span>
                    <span className="font-bold text-slate-800 font-mono">{school.studentStats.boys} nafar</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-700">
                    <span>Nogironligi bo'lganlar:</span>
                    <span className="font-bold text-rose-600 font-mono">{school.studentStats.disabled} o'quvchi</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-700">
                    <span>Kam ta'minlangan (Ijtimoiy himoya):</span>
                    <span className="font-bold text-amber-600 font-mono">{school.studentStats.sociallyNeedy} ta</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-700">
                    <span>Temir daftar:</span>
                    <span className="py-0.5 px-2 bg-red-50 text-rose-700 border border-red-200 text-[10px] rounded font-bold font-mono">
                      {school.studentStats.temirDaftar} o'quvchi
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-slate-700">
                    <span>Yoshlar daftari:</span>
                    <span className="py-0.5 px-2 bg-amber-50 text-amber-700 border border-amber-200 text-[10px] rounded font-bold font-mono">
                      {school.studentStats.yoshlarDaftar} o'quvchi
                    </span>
                  </div>
                </div>
              </div>

              {/* Attendance chart logic */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm col-span-1 lg:col-span-2 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold font-mono uppercase text-slate-500 border-b border-slate-100 pb-2 mb-4">
                    Sinflar Kesimida O'quvchi Taqsimoti
                  </h4>
                  <div className="h-[180px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={gradeChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="name" stroke="#64748b" fontSize={9} />
                        <YAxis stroke="#64748b" fontSize={9} />
                        <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e2e8f0", color: "#334155" }} />
                        <Bar dataKey="Oquvchilar" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

            </div>

            {/* Clubs and extracuricular fields */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-100 pb-3 mb-4">
                Maktab To’garaklari (IT, Sport, Fan to'garaklari)
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {school.clubs.map((club, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between">
                    <div>
                      <span className={`text-[9px] font-mono font-bold uppercase tracking-widest py-0.5 px-2 rounded ${
                        club.category === "it" 
                          ? "bg-purple-100 text-purple-700 border border-purple-200" 
                          : club.category === "sport"
                            ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                            : "bg-blue-100 text-blue-700 border border-blue-200"
                      }`}>
                        {club.category.toUpperCase()} TO'GARAK
                      </span>
                      
                      <h4 className="text-xs font-bold text-slate-900 mt-2.5">
                        {club.name}
                      </h4>
                      <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed font-semibold">
                        <span className="text-slate-400 font-mono font-medium">Rahbar:</span> {club.leader}
                      </p>
                      
                      {club.achievements && (
                        <div className="mt-2.5 p-2 bg-amber-50 rounded-lg border border-amber-200 text-[10px] text-amber-800 font-bold flex items-start gap-1">
                          <Trophy className="w-3.5 h-3.5 shrink-0 text-amber-600 mt-0.5" />
                          <span>{club.achievements}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-2 border-t border-slate-200 text-[11px] flex justify-between text-slate-500 font-semibold">
                      <span>Ishtirokchilar:</span>
                      <span className="font-bold text-slate-900 font-mono">{club.participantsCount} nafar</span>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: TEACHERS (PEDAGOGLAR & CADRES) */}
        {innerTab === "teachers" && (
          <div id="school-tab-teachers-content" className="space-y-6">
            
            {/* Box summary cards for numbers */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold font-mono">Faol Pedagoglar</span>
                <p className="text-2xl font-black text-blue-600 mt-1 font-mono">{school.teachers.length}</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold font-mono">Bo'sh ish o'rinlari</span>
                <p className="text-2xl font-black text-rose-600 mt-1 font-mono">{school.vacanciesCount}</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold font-mono">Ilmiy unvonlar (PhD/DSc)</span>
                <p className="text-2xl font-black text-emerald-600 mt-1 font-mono">{school.phdCount + school.dscCount}</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold font-mono">Pensiya yoshidagilar</span>
                <p className="text-2xl font-black text-amber-650 mt-1 font-mono">{school.retirementAgeCount}</p>
              </div>
            </div>

            {/* List pedagogical achievements */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-100 pb-3 mb-4">
                Pedagoglar Ro'yxati va Yutuqlari
              </h3>

              <div className="divide-y divide-slate-100">
                {school.teachers.map(teacher => (
                  <div key={teacher.id} className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row gap-4 items-start justify-between">
                    <div className="flex gap-4 items-start">
                      <img 
                        src={teacher.photo} 
                        alt={teacher.fullName} 
                        className="w-12 h-12 rounded-lg object-cover shrink-0 border border-slate-200"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{teacher.fullName}</h4>
                        <p className="text-[11px] text-slate-655 mt-0.5 font-medium">{teacher.specialty} | <span className="text-slate-400 font-mono">Toifasi:</span> {teacher.category}</p>
                        
                        {/* Awards & Certs */}
                        <div className="flex flex-wrap gap-1.5 mt-2 font-medium">
                          {teacher.certifications.map(c => (
                            <span key={c} className="py-0.5 px-2 bg-blue-50 border border-blue-200 text-[10px] text-blue-700 rounded font-semibold">
                              {c}
                            </span>
                          ))}
                          {teacher.awards.map(aw => (
                            <span key={aw} className="py-0.5 px-2 bg-amber-50 border border-amber-200 text-[10px] text-amber-850 rounded font-bold">
                              ★ {aw}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="text-left md:text-right text-[11px] text-slate-500 space-y-1 font-medium">
                      <p><span className="text-slate-400 font-mono">Staj (Pedagogik):</span> {teacher.experienceYear} ({teacher.pedagogicalExperienceYear}) yil</p>
                      <p><span className="text-slate-400 font-mono">Attestatsiya balli:</span> <span className="text-emerald-600 font-bold">{teacher.attestationScore} %</span></p>
                      <p><span className="text-slate-400 font-mono">Navbatdagi attestatsiya:</span> {teacher.nextAttestationDate}</p>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 5: FINANCIAL & INFRASTRUCTURE */}
        {innerTab === "material_finance" && (
          <div id="school-tab-finance-content" className="space-y-6">
            
            {/* Split cards for conditions, finance and hardware */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Box 1: Hardware items */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-100 pb-3 mb-4">
                  Moddiy-Texnika Jihozlari
                </h3>

                <div className="grid grid-cols-2 gap-4 text-xs text-slate-700 font-medium">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[10px] uppercase block">Kompyuterlar (Jami):</span>
                    <span className="text-lg font-bold text-slate-900 font-mono">{school.facilities.computers} ta</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[10px] uppercase block">Noutbuklar (O'qituvchilar):</span>
                    <span className="text-lg font-bold text-slate-900 font-mono">{school.facilities.laptops} ta</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[10px] uppercase block">Interaktiv Doskalar:</span>
                    <span className="text-lg font-bold text-slate-900 font-mono">{school.facilities.interactiveBoards} ta</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[10px] uppercase block">Server Qurilmalari:</span>
                    <span className="text-lg font-bold text-slate-900 font-mono">{school.facilities.serversCount} ta</span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-xl flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-550">Wi-Fi Internet mavjudligi:</span>
                  <span className={`font-bold ${school.facilities.hasWifi ? "text-emerald-600" : "text-rose-600"}`}>
                    {school.facilities.hasWifi ? "HA (WiFi barqaror)" : "YO'Q"}
                  </span>
                </div>
              </div>

              {/* Box 2: Finance modules */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-500 border-b border-slate-100 pb-3 mb-4">
                    Moliyaviy Ko'rsatkichlar
                  </h3>
                  
                  <div className="space-y-3.5 text-xs font-medium text-slate-650">
                    <div className="flex justify-between items-center">
                      <span>Yillik Davlat Budjeti:</span>
                      <span className="font-extrabold text-slate-900 font-mono">{(school.finance.budgetAnnualUzs / 1e9).toFixed(2)} mlrd UZS</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Xorijiy / Homiylik investitsiyalar:</span>
                      <span className="font-extrabold text-emerald-600 font-mono">{(school.finance.sponsorFundingUzs / 1e6).toFixed(0)} mln UZS</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Joriy yilda ishlatilgan xarajatlar:</span>
                      <span className="font-bold text-slate-900 font-mono">{(school.finance.expensesYtdUzs / 1e9).toFixed(2)} mlrd UZS</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Klass / Tomni ta'mirlash holati:</span>
                      <span className={`font-bold ${school.finance.needsRepair ? "text-rose-700 text-[10px] bg-rose-50 px-2.5 py-1 border border-rose-200" : "text-emerald-700 text-[10px] bg-emerald-50 px-2.5 py-1 border border-emerald-200"} rounded`}>
                        {school.finance.needsRepair ? "TA'MIRTALAB" : "YUQORI DARAJADA"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-3 bg-red-50 border border-red-100 rounded-xl text-center text-rose-700 text-xs font-semibold">
                  Smeta va xarajatlar real vaqtda vazirlikning moliya tizimi bilan bog'langan.
                </div>
              </div>

            </div>

            {/* Conditions details bar */}
            <div className="p-5 bg-white border border-slate-200 shadow-sm rounded-2xl">
              <h4 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Asosiy Sharoitlar va Kommunikatsiya
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-sans text-slate-700 font-medium">
                <div className="flex items-center gap-2.5">
                  <Zap className="w-5 h-5 text-amber-500" />
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">ELEKTR:</span>
                    <span className="font-bold text-slate-800">{school.conditions.electricityStatus}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-5 h-5 text-blue-500" />
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">ISSIQLIK:</span>
                    <span className="font-bold text-slate-800">{school.conditions.heatingStatus}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <HeartPulse className="w-5 h-5 text-pink-500" />
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono font-bold">MED-PUNKT:</span>
                    <span className="font-bold text-slate-800">{school.conditions.hasMedicalRoom ? "MAVJUD" : "YO'Q"}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="w-5 h-5 text-indigo-500" />
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">TEZLIK (INTERNET):</span>
                    <span className="font-bold font-mono text-slate-800">{school.conditions.internetSpeedMbps} Mbps</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
