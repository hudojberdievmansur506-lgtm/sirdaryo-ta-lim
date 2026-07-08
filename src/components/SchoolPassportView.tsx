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
  Briefcase,
  Search,
  Filter,
  CheckCircle2
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, ComposedChart, Line, Cell } from "recharts";

interface SchoolPassportViewProps {
  school: SchoolPassport;
}

export default function SchoolPassportView({ school }: SchoolPassportViewProps) {
  const [innerTab, setInnerTab] = useState<"general" | "leaders" | "students" | "teachers" | "material_finance">("general");
  const [activeGradYear, setActiveGradYear] = useState<number | null>(null);

  // State for student certificates section
  const [certSearch, setCertSearch] = useState("");
  const [certGradeFilter, setCertGradeFilter] = useState("all");
  const [certSubjectFilter, setCertSubjectFilter] = useState("all");

  // State for graduates list section (2024-2025)
  const [gradSearch, setGradSearch] = useState("");
  const [gradOutcomeFilter, setGradOutcomeFilter] = useState("all");
  const [gradPage, setGradPage] = useState(1);
  const itemsPerPage = 15;

  const graduatesList = school.graduatesList || [];

  const filteredGraduates = graduatesList.filter(g => {
    const searchLower = gradSearch.toLowerCase();
    const matchesSearch = g.fullName.toLowerCase().includes(searchLower) ||
                          g.pinfl.toLowerCase().includes(searchLower) ||
                          g.documentSeries.toLowerCase().includes(searchLower) ||
                          g.note.toLowerCase().includes(searchLower);
    
    if (!matchesSearch) return false;

    if (gradOutcomeFilter === "all") return true;
    const noteLower = g.note.toLowerCase();
    if (gradOutcomeFilter === "otm") {
      return noteLower.includes("universiteti") || 
             noteLower.includes("instituti") || 
             noteLower.includes("college") || 
             noteLower.includes("university") || 
             noteLower.includes("gdu") || 
             noteLower.includes("akademiyasi");
    }
    if (gradOutcomeFilter === "monomarkaz") {
      return noteLower.includes("monomarkaz");
    }
    if (gradOutcomeFilter === "working") {
      return noteLower.includes("ishchi") || 
             noteLower.includes("ishlaydi") || 
             noteLower.includes("sotuvchi") || 
             noteLower.includes("zavodda");
    }
    if (gradOutcomeFilter === "other") {
      const isOtm = noteLower.includes("universiteti") || noteLower.includes("instituti") || noteLower.includes("college") || noteLower.includes("university") || noteLower.includes("gdu") || noteLower.includes("akademiyasi");
      const isMono = noteLower.includes("monomarkaz");
      const isWork = noteLower.includes("ishchi") || noteLower.includes("ishlaydi") || noteLower.includes("sotuvchi") || noteLower.includes("zavodda");
      return !isOtm && !isMono && !isWork;
    }
    return true;
  });

  const totalGradPages = Math.ceil(filteredGraduates.length / itemsPerPage);
  const paginatedGraduates = filteredGraduates.slice((gradPage - 1) * itemsPerPage, gradPage * itemsPerPage);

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

  // Dynamically resolve certificate statistics and lists
  const certificateList = school.studentCertificates || [];
  const uniqueGrades = Array.from(new Set(certificateList.map(c => c.grade))).sort();
  const uniqueSubjects = Array.from(new Set(certificateList.map(c => c.subject))).sort();

  const filteredCerts = certificateList.filter(c => {
    const matchesSearch = c.fullName.toLowerCase().includes(certSearch.toLowerCase()) || 
                          c.seriesNumber.toLowerCase().includes(certSearch.toLowerCase());
    const matchesGrade = certGradeFilter === "all" || c.grade === certGradeFilter;
    const matchesSubject = certSubjectFilter === "all" || c.subject === certSubjectFilter;
    return matchesSearch && matchesGrade && matchesSubject;
  });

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
              {school.achievements && school.achievements.length > 0 && (
                <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-800 border border-amber-200 py-0.5 px-3 rounded-full uppercase font-semibold flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5 text-amber-600" />
                  YUTUQLAR: {school.achievements.length} TA
                </span>
              )}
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
                  {school.locationType && (
                    <div className="flex items-center gap-3 pt-2.5 border-t border-slate-100 mt-2">
                      <Building2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span className="text-slate-800 font-sans font-semibold">Joylashuv turi: <strong className="font-extrabold">{school.locationType}</strong></span>
                    </div>
                  )}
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
                    <span className="text-slate-500">Navbatlilik (Smena):</span>
                    <span className="font-bold text-slate-800 font-mono">{school.shiftsCount} navbat</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Jihozlanganlik foizi:</span>
                    <span className="font-bold text-emerald-600">{school.facilities.equippedRate}%</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Xavfsizlik darajasi indexi:</span>
                    <span className="font-bold text-blue-600">{school.security.securityIndex}%</span>
                  </div>

                  {school.detailedCameras && (
                    <div className="pt-2.5 border-t border-slate-100 mt-2">
                      <p className="text-[10px] text-slate-400 font-bold font-mono uppercase tracking-wider mb-2">Kameralar monitoringi:</p>
                      <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono text-slate-600">
                        <div className="bg-slate-50 p-1.5 rounded border border-slate-100">
                          PTZ: <strong className="text-slate-800 font-bold block">{school.detailedCameras.ptz} dona</strong>
                        </div>
                        <div className="bg-slate-50 p-1.5 rounded border border-slate-100">
                          Sinfda: <strong className="text-slate-800 font-bold block">{school.detailedCameras.classrooms} dona</strong>
                        </div>
                        <div className="bg-slate-50 p-1.5 rounded border border-slate-100">
                          Yo'lakda: <strong className="text-slate-800 font-bold block">{school.detailedCameras.corridor} dona</strong>
                        </div>
                        <div className="bg-slate-50 p-1.5 rounded border border-slate-100">
                          Tashqarida: <strong className="text-slate-800 font-bold block">{school.detailedCameras.outside} dona</strong>
                        </div>
                      </div>
                    </div>
                  )}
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

                  {school.specialClassroomsStatus && (
                    <div className="flex justify-between items-center text-xs pt-1.5 border-t border-slate-100 mt-1.5">
                      <span className="text-slate-500">Maxsus fan xonalari:</span>
                      <span className="font-bold text-slate-850 text-right">{school.specialClassroomsStatus}</span>
                    </div>
                  )}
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
            </div>            {/* Graduate graph tracking */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              
              {/* Card Header & Average Highlights */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-100 pb-5 gap-4">
                <div>
                  <h4 className="text-base font-extrabold text-slate-900 font-sans tracking-tight flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-indigo-600" />
                    {school.graduatesHistory.length > 1 
                      ? "Bitiruvchilar Dinamikasi va OTMga Kirish Tahlili" 
                      : "Bitiruvchilarning OTMga Kirish va Bandlik Tahlili"}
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
                      <p className="text-[9px] uppercase font-bold tracking-wider text-slate-400 font-mono">
                        {school.graduatesHistory.length > 1 ? "O'RTACHA KIRISH FOIZI" : "OTMga KIRISH ULUSHI"}
                      </p>
                      <p className="text-xs font-extrabold font-mono text-emerald-700">
                        {(school.graduatesHistory.reduce((sum, item) => sum + (item.universityEntered / item.totalGraduates * 100), 0) / school.graduatesHistory.length).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                  {school.graduatesHistory.length > 1 && (() => {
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

              {/* Interactive timeline switcher (Only shown if multiple years exist) */}
              {school.graduatesHistory.length > 1 && (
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
              )}

              {/* Grid content */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                
                {/* Chart Column (lg:col-span-3) */}
                <div className="lg:col-span-3 border border-slate-150 rounded-2xl p-4 bg-slate-50/30 flex flex-col justify-between">
                  {school.graduatesHistory.length === 1 ? (
                    <>
                      <div>
                        <h5 className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-1.5">BITIRUVCHILARNING YO'NALISHLARI TAHSILLARI (2025-YIL)</h5>
                        <p className="text-[10px] text-slate-400 font-medium mb-3">2025-yil bitiruvchilarining bandlik, oliy ta'lim va kasb-hunarga yo'naltirilganligi taqsimoti.</p>
                      </div>
                      
                      <div className="h-[230px] w-full mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart 
                            data={[
                              { name: "Jami", Soni: selectedYearData.totalGraduates, fill: "#4f46e5" },
                              { name: "OTMga Kirganlar", Soni: selectedYearData.universityEntered, fill: "#10b981" },
                              { name: "Kollej/Texnikum", Soni: selectedYearData.vocationalCount, fill: "#3b82f6" },
                              { name: "Ishchi (Band)", Soni: selectedYearData.employedCount, fill: "#8b5cf6" },
                              { name: "Boshqa / Band emas", Soni: selectedYearData.unemployedCount, fill: "#f59e0b" }
                            ]}
                            margin={{ top: 15, right: 10, left: -20, bottom: 5 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="name" stroke="#475569" fontSize={9} fontWeight={700} />
                            <YAxis stroke="#475569" fontSize={11} fontWeight={700} />
                            <Tooltip 
                              cursor={{ fill: '#f1f5f9', opacity: 0.8 }}
                              content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                  const item = payload[0].payload;
                                  return (
                                    <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-md text-xs font-sans font-semibold">
                                      <p className="text-slate-900">{item.name}: <strong className="text-indigo-600 font-mono font-black">{item.Soni} nafar</strong></p>
                                    </div>
                                  );
                                }
                                return null;
                              }}
                            />
                            <Bar dataKey="Soni" radius={[6, 6, 0, 0]} maxBarSize={35}>
                              {
                                [
                                  { fill: "#4f46e5" },
                                  { fill: "#10b981" },
                                  { fill: "#3b82f6" },
                                  { fill: "#8b5cf6" },
                                  { fill: "#f59e0b" }
                                ].map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))
                              }
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </>
                  ) : (
                    <>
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
                    </>
                  )}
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

              {/* BITIRUVCHILAR RO'YXATI (OTM, KOLLEJ, MONOMARKAZ VA ISHCHILAR) */}
              {graduatesList.length > 0 && (
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6 mt-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 font-sans tracking-tight flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-indigo-600" />
                        Bitiruvchilarning Kelgusi Ta'lim va Bandlik Ma'lumotlari (2024-2025 o'quv yili)
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 font-semibold">
                        Guliston shahar 7-sonli maktab bitiruvchilarining OTMga kirish, monomarkazda kasb o'rganish va bandlik ko'rsatkichlari ro'yxati
                      </p>
                    </div>
                    <div className="text-xs font-bold font-mono py-1 px-3 bg-slate-100 border border-slate-200 rounded-lg text-slate-700 shrink-0">
                      Bitiruvchilar soni: {filteredGraduates.length} / {graduatesList.length}
                    </div>
                  </div>

                  {/* Filters Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Search bar */}
                    <div className="relative">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Bitiruvchi ismi, JShShIR yoki izoh bo'yicha qidirish..."
                        value={gradSearch}
                        onChange={(e) => {
                          setGradSearch(e.target.value);
                          setGradPage(1);
                        }}
                        className="w-full pl-10 pr-4 py-2 bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-slate-800"
                      />
                    </div>

                    {/* Outcome dropdown */}
                    <div className="relative">
                      <select
                        value={gradOutcomeFilter}
                        onChange={(e) => {
                          setGradOutcomeFilter(e.target.value);
                          setGradPage(1);
                        }}
                        className="w-full px-4 py-2 bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-slate-800 appearance-none cursor-pointer"
                      >
                        <option value="all">Barcha bandlik / ta'lim statuslari (Barchasi)</option>
                        <option value="otm">Oliy ta'lim muassasalariga (OTM) kirganlar</option>
                        <option value="monomarkaz">Monomarkazda kasb o'rganayotganlar</option>
                        <option value="working">Ishchi sifatida band bo'lganlar</option>
                        <option value="other">Boshqa statusdagi bitiruvchilar</option>
                      </select>
                    </div>
                  </div>

                  {/* Table list */}
                  {paginatedGraduates.length > 0 ? (
                    <div className="space-y-4">
                      <div className="overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full text-xs text-left border-collapse">
                          <thead>
                            <tr className="bg-zinc-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-mono text-[10px]">
                              <th className="p-3.5 text-center">№</th>
                              <th className="p-3.5">F.I.O. (Full Name)</th>
                              <th className="p-3.5">Hudud / Maktab</th>
                              <th className="p-3.5">Xujjat (Passport / JShShIR)</th>
                              <th className="p-3.5">Yashash Manzili</th>
                              <th className="p-3.5">Telefon</th>
                              <th className="p-3.5">Kelgusi Yo'nalish / Izoh</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                            {paginatedGraduates.map((grad, idx) => {
                              const actualIdx = (gradPage - 1) * itemsPerPage + idx + 1;
                              const isOtm = grad.note.toLowerCase().includes("universiteti") || 
                                            grad.note.toLowerCase().includes("instituti") || 
                                            grad.note.toLowerCase().includes("college") || 
                                            grad.note.toLowerCase().includes("university") || 
                                            grad.note.toLowerCase().includes("gdu") || 
                                            grad.note.toLowerCase().includes("akademiyasi");
                              const isMono = grad.note.toLowerCase().includes("monomarkaz");
                              const isWork = grad.note.toLowerCase().includes("ishchi") || 
                                            grad.note.toLowerCase().includes("ishlaydi") || 
                                            grad.note.toLowerCase().includes("sotuvchi") || 
                                            grad.note.toLowerCase().includes("zavodda");

                              return (
                                <tr key={idx} className="hover:bg-slate-50/50">
                                  <td className="p-3.5 text-center font-mono text-slate-400">{actualIdx}</td>
                                  <td className="p-3.5 font-bold text-slate-900">{grad.fullName}</td>
                                  <td className="p-3.5">
                                    <div className="space-y-0.5">
                                      <p className="text-slate-800">{grad.city}</p>
                                      <p className="text-[10px] text-slate-400 font-normal">{grad.schoolName}</p>
                                    </div>
                                  </td>
                                  <td className="p-3.5 font-mono">
                                    <div className="space-y-0.5">
                                      <p className="text-slate-700">{grad.documentSeries}</p>
                                      <p className="text-[10px] text-slate-400 font-normal">PINFL: {grad.pinfl}</p>
                                    </div>
                                  </td>
                                  <td className="p-3.5 text-slate-600 font-normal max-w-[200px] truncate" title={grad.address}>
                                    {grad.address || "Kiritilmagan"}
                                  </td>
                                  <td className="p-3.5 font-mono text-slate-600">{grad.phone}</td>
                                  <td className="p-3.5">
                                    <span className={`inline-block py-1 px-2.5 rounded-lg text-[10px] font-bold border ${
                                      isOtm 
                                        ? "bg-emerald-50 text-emerald-800 border-emerald-200" 
                                        : isMono 
                                          ? "bg-blue-50 text-blue-800 border-blue-200"
                                          : isWork
                                            ? "bg-purple-50 text-purple-800 border-purple-200"
                                            : "bg-slate-100 text-slate-800 border-slate-200"
                                    }`}>
                                      {grad.note}
                                    </span>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      {/* Pagination Controls */}
                      {totalGradPages > 1 && (
                        <div className="flex items-center justify-between border-t border-slate-150 pt-4">
                          <p className="text-xs text-slate-500 font-semibold">
                            Jami {filteredGraduates.length} bitiruvchidan { (gradPage - 1) * itemsPerPage + 1 }-{ Math.min(gradPage * itemsPerPage, filteredGraduates.length) } oralig'i ko'rsatilmoqda
                          </p>
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              disabled={gradPage === 1}
                              onClick={() => setGradPage(prev => Math.max(prev - 1, 1))}
                              className="px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
                            >
                              Oldingi
                            </button>
                            {Array.from({ length: totalGradPages }).map((_, i) => {
                              const pageNum = i + 1;
                              const isCurrent = pageNum === gradPage;
                              return (
                                <button
                                  type="button"
                                  key={pageNum}
                                  onClick={() => setGradPage(pageNum)}
                                  className={`w-8 h-8 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                    isCurrent
                                      ? "bg-indigo-600 text-white shadow-sm"
                                      : "border border-slate-200 hover:bg-slate-50"
                                  }`}
                                >
                                  {pageNum}
                                </button>
                              );
                            })}
                            <button
                              type="button"
                              disabled={gradPage === totalGradPages}
                              onClick={() => setGradPage(prev => Math.min(prev + 1, totalGradPages))}
                              className="px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
                            >
                              Keyingi
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-12 text-center border border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
                      <p className="text-xs font-semibold text-slate-450">Kiritilgan qidiruv parametrlariga mos bitiruvchi ma'lumotlari topilmadi.</p>
                    </div>
                  )}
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

            {school.internalControlStudents && school.internalControlStudents.length > 0 && (
              <div className="bg-red-50/40 border border-red-200/60 p-5 rounded-2xl space-y-3 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse shrink-0" />
                  <h4 className="text-xs font-black font-mono text-slate-700 uppercase tracking-wider">
                    Profilaktika va Ichki Nazoratda Turuvchi O'quvchilar (Monitoring)
                  </h4>
                </div>
                <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                  Maktab ma'naviyat bo'limi, mahalla inspektori va psixologlar hamkorligida doimiy monitoringda turgan o'quvchilar:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {school.internalControlStudents.map((stud, idx) => (
                    <span key={idx} className="bg-white border border-red-150 text-rose-700 font-bold py-1 px-3 rounded-lg text-xs shadow-sm flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      {stud}
                    </span>
                  ))}
                </div>
              </div>
            )}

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

            {/* O'quvchilar yutuqlari section */}
            {school.achievements && school.achievements.length > 0 && (
              <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white p-6 rounded-3xl border border-indigo-950 shadow-md space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                  <Trophy className="w-48 h-48" />
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 relative z-10">
                  <div>
                    <span className="text-[9px] uppercase font-mono font-bold tracking-widest bg-amber-500/20 text-amber-300 py-1 px-3 rounded-full border border-amber-500/30">
                      MAKTAB FAHRLARI (YUTUQLAR)
                    </span>
                    <h3 className="text-lg font-extrabold font-sans mt-2 tracking-tight">
                      O'quvchilarimizning Fan va Sport Yo'nalishidagi Yutuqlari
                    </h3>
                  </div>
                  <div className="text-xs font-mono font-semibold text-slate-350">
                    Jami yutuqlar: {school.achievements.length} ta
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
                  {school.achievements.map((item, idx) => {
                    const isRank1 = item.rank === 1 || item.rank === "1";
                    const isRank2 = item.rank === 2 || item.rank === "2";
                    return (
                      <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col justify-between hover:bg-white/10 transition-colors">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-[10px] font-bold font-mono text-slate-300 uppercase tracking-wide bg-white/10 py-0.5 px-2.5 rounded">
                              {item.grade}
                            </span>
                            <span className={`text-[10px] font-bold font-mono py-0.5 px-2.5 rounded flex items-center gap-1 ${
                              isRank1 
                                ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" 
                                : isRank2
                                  ? "bg-slate-300/20 text-slate-200 border border-slate-300/30"
                                  : "bg-orange-500/20 text-orange-300 border border-orange-500/30"
                            }`}>
                              <Trophy className="w-3 h-3 text-amber-400 shrink-0" />
                              {item.rank}-o‘rin
                            </span>
                          </div>

                          <h4 className="text-sm font-black text-white tracking-tight">
                            {item.studentName}
                          </h4>
                          <p className="text-xs text-slate-300 mt-2 leading-relaxed font-semibold">
                            {item.achievement}
                          </p>
                        </div>

                        {item.date && (
                          <div className="mt-4 pt-2 border-t border-white/5 text-[9px] font-mono text-slate-400">
                            Sana: {item.date}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* O'quvchilar Sertifikatlari Monitoringi va Ro'yxati */}
            {school.graduateCertificateStats && school.graduateCertificateStats.length > 0 && (
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 font-sans tracking-tight flex items-center gap-2">
                    <FileSpreadsheet className="w-5 h-5 text-teal-600" />
                    Bitiruvchilarning Sertifikatlari To'g'risida Ma'lumot (7-11-sinflar)
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-semibold">
                    7-11-sinf o'quvchilarining milliy va xalqaro fan sertifikatlari olish ko'rsatkichlari tahlili
                  </p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-zinc-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-mono text-[10px]">
                        <th className="p-3.5 font-bold">Sinf</th>
                        <th className="p-3.5 text-center font-bold">O'quvchi soni</th>
                        <th className="p-3.5 text-center font-bold">OTMga topshirganlar</th>
                        <th className="p-3.5 text-center font-bold">Jami sertifikatlar</th>
                        <th className="p-3.5 text-center font-bold">Muddatidan oldin OTMga kirganlar</th>
                        <th className="p-3.5 text-center font-bold">1 ta sertifikatli</th>
                        <th className="p-3.5 text-center font-bold">2 ta sertifikatli</th>
                        <th className="p-3.5 text-center font-bold">3 ta sertifikatli</th>
                        <th className="p-3.5 text-center font-bold">4 ta sertifikatli</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                      {school.graduateCertificateStats.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="p-3.5 font-bold text-slate-900 font-mono text-xs">{row.grade}</td>
                          <td className="p-3.5 text-center font-mono">{row.totalGraduates}</td>
                          <td className="p-3.5 text-center font-mono text-slate-500">{row.appliedToOtm !== undefined ? row.appliedToOtm : "-"}</td>
                          <td className="p-3.5 text-center font-mono">
                            <span className="py-0.5 px-2 bg-teal-50 text-teal-700 border border-teal-150 rounded-md font-bold">
                              {row.totalCertificates} ta
                            </span>
                          </td>
                          <td className="p-3.5 text-center font-mono text-blue-600">{row.earlyOtmAdmissionCount !== undefined ? row.earlyOtmAdmissionCount : "-"}</td>
                          <td className="p-3.5 text-center font-mono text-slate-500">{row.certCount1}</td>
                          <td className="p-3.5 text-center font-mono text-slate-500">{row.certCount2 !== undefined ? row.certCount2 : "-"}</td>
                          <td className="p-3.5 text-center font-mono text-slate-500">{row.certCount3 !== undefined ? row.certCount3 : "-"}</td>
                          <td className="p-3.5 text-center font-mono text-slate-500">{row.certCount4 !== undefined ? row.certCount4 : "-"}</td>
                        </tr>
                      ))}
                      {/* Summary Row */}
                      <tr className="bg-slate-50 font-bold border-t border-slate-200">
                        <td className="p-3.5 text-slate-900 uppercase tracking-wider font-mono text-[10px]">Jami (Total)</td>
                        <td className="p-3.5 text-center font-mono">{school.graduateCertificateStats.reduce((acc, r) => acc + r.totalGraduates, 0)}</td>
                        <td className="p-3.5 text-center font-mono">{school.graduateCertificateStats.reduce((acc, r) => acc + (r.appliedToOtm || 0), 0)}</td>
                        <td className="p-3.5 text-center font-mono text-teal-800">
                          <span className="py-0.5 px-2 bg-teal-100 text-teal-800 rounded-md">
                            {school.graduateCertificateStats.reduce((acc, r) => acc + r.totalCertificates, 0)} ta
                          </span>
                        </td>
                        <td className="p-3.5 text-center font-mono text-blue-800">{school.graduateCertificateStats.reduce((acc, r) => acc + (r.earlyOtmAdmissionCount || 0), 0)}</td>
                        <td className="p-3.5 text-center font-mono">{school.graduateCertificateStats.reduce((acc, r) => acc + r.certCount1, 0)}</td>
                        <td className="p-3.5 text-center font-mono">{school.graduateCertificateStats.reduce((acc, r) => acc + (r.certCount2 || 0), 0)}</td>
                        <td className="p-3.5 text-center font-mono">{school.graduateCertificateStats.reduce((acc, r) => acc + (r.certCount3 || 0), 0)}</td>
                        <td className="p-3.5 text-center font-mono">{school.graduateCertificateStats.reduce((acc, r) => acc + (r.certCount4 || 0), 0)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* List of certified students */}
            {school.studentCertificates && school.studentCertificates.length > 0 && (
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 font-sans tracking-tight flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      Milliy va Xalqaro Sertifikatga Ega Bo'lgan O'quvchilar Ro'yxati
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 font-semibold">
                      Fanlardan milliy va xalqaro sertifikatga ega bo'lgan 7-11-sinf o'quvchilari to'liq ma'lumotlar bazasi
                    </p>
                  </div>
                  <div className="text-xs font-bold font-mono py-1 px-3 bg-slate-100 border border-slate-200 rounded-lg text-slate-700 shrink-0">
                    Sertifikatlar soni: {filteredCerts.length} / {school.studentCertificates.length}
                  </div>
                </div>

                {/* Filters Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* Search bar */}
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="O'quvchi ismi yoki seriyasi bo'yicha qidirish..."
                      value={certSearch}
                      onChange={(e) => setCertSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-slate-800"
                    />
                  </div>

                  {/* Grade dropdown */}
                  <div className="relative">
                    <select
                      value={certGradeFilter}
                      onChange={(e) => setCertGradeFilter(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-slate-800 appearance-none cursor-pointer"
                    >
                      <option value="all">Barcha sinflar (Barchasi)</option>
                      {uniqueGrades.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>

                  {/* Subject dropdown */}
                  <div className="relative">
                    <select
                      value={certSubjectFilter}
                      onChange={(e) => setCertSubjectFilter(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-xs font-semibold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-slate-800 appearance-none cursor-pointer"
                    >
                      <option value="all">Barcha fanlar (Barchasi)</option>
                      {uniqueSubjects.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Table list */}
                {filteredCerts.length > 0 ? (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="bg-zinc-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-mono text-[10px]">
                          <th className="p-3">№</th>
                          <th className="p-3">O'quvchi F.I.O.</th>
                          <th className="p-3">Sinf</th>
                          <th className="p-3">Sertifikat</th>
                          <th className="p-3">Fan</th>
                          <th className="p-3 text-center">Daraja (Ball)</th>
                          <th className="p-3">Hujjat Raqami</th>
                          <th className="p-3">Berilgan Sana</th>
                          <th className="p-3">Amal Qilish</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                        {filteredCerts.map((cert, idx) => {
                          const isHighLevel = cert.level === "C1" || cert.level === "C" || cert.level === "C+";
                          return (
                            <tr key={idx} className="hover:bg-slate-50/50">
                              <td className="p-3 font-mono text-slate-400">{idx + 1}</td>
                              <td className="p-3 font-bold text-slate-900">{cert.fullName}</td>
                              <td className="p-3 font-mono">{cert.grade}</td>
                              <td className="p-3">
                                <span className={`py-0.5 px-2 text-[10px] rounded border ${
                                  cert.type === "IELTS" 
                                    ? "bg-red-50 text-red-700 border-red-200" 
                                    : cert.type === "SAT"
                                      ? "bg-cyan-50 text-cyan-700 border-cyan-200"
                                      : "bg-blue-50 text-blue-700 border-blue-200"
                                }`}>
                                  {cert.type} ({cert.name})
                                </span>
                              </td>
                              <td className="p-3 text-slate-900">{cert.subject}</td>
                              <td className="p-3 text-center">
                                <span className={`py-1 px-2.5 rounded-full font-mono font-bold text-[10px] ${
                                  isHighLevel 
                                    ? "bg-amber-100 text-amber-800 border border-amber-200" 
                                    : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                }`}>
                                  {cert.level} ({cert.score})
                                </span>
                              </td>
                              <td className="p-3 font-mono text-slate-500">{cert.seriesNumber}</td>
                              <td className="p-3 font-mono text-slate-500">{cert.issueDate || "-"}</td>
                              <td className="p-3 font-mono">
                                {cert.validUntil ? (
                                  <span className="text-slate-500">{cert.validUntil}</span>
                                ) : (
                                  <span className="text-slate-400 font-normal">Muddatsiz</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-12 text-center border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                    <p className="text-xs font-semibold text-slate-450">Kiritilgan parametrlar bo'yicha birorta sertifikat topilmadi.</p>
                  </div>
                )}
              </div>
            )}

          </div>
        )}

        {/* TAB 4: TEACHERS (PEDAGOGLAR & CADRES) */}
        {innerTab === "teachers" && (
          <div id="school-tab-teachers-content" className="space-y-6">
            
            {/* Box summary cards for numbers */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold font-mono">Faol Pedagoglar</span>
                <p className="text-2xl font-black text-blue-600 mt-1 font-mono">{school.totalTeachersCount || school.teachers.length}</p>
              </div>
              {school.oliyTeachersCount && (
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold font-mono">Oliy Toifali</span>
                  <p className="text-2xl font-black text-indigo-600 mt-1 font-mono">{school.oliyTeachersCount}</p>
                </div>
              )}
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

                    {school.lastRepairedYear && (
                      <div className="pt-3.5 border-t border-slate-100 mt-3.5 space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span>Bino holati:</span>
                          <span className={`font-extrabold uppercase ${school.buildingStatus?.toLowerCase() === "ta'mirlanmoqda" ? "text-amber-600 animate-pulse" : "text-emerald-600"}`}>
                            {school.buildingStatus}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Oxirgi ta'mirlash:</span>
                          <span className="font-extrabold text-slate-900 font-mono">{school.lastRepairedYear}-yil ({school.lastRepairedType})</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-xl text-center text-rose-700 text-xs font-semibold">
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
