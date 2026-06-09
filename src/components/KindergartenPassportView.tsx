/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { KindergartenPassport } from "../types";
import { getKindergartenImage } from "../mockData";
import { 
  Building2, 
  MapPin, 
  Phone, 
  Heart, 
  Users, 
  Utensils, 
  Sparkles, 
  ShieldAlert, 
  Smile,
  Coins,
  Globe,
  Mail,
  Clock,
  Briefcase,
  GraduationCap,
  Award,
  ChevronRight,
  TrendingUp,
  Apple,
  Activity,
  UserCheck,
  ShieldCheck,
  Zap,
  CheckCircle,
  AlertTriangle,
  FileSpreadsheet,
  FileDown,
  Download,
  Calendar,
  Image as ImageIcon,
  Flame,
  Search,
  BookOpen,
  PieChart as PieIcon,
  BarChart2 as BarIcon,
  Plus,
  Trophy
} from "lucide-react";
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  AreaChart, 
  Area,
  LineChart,
  Line
} from "recharts";

interface KindergartenPassportViewProps {
  kindergarten: KindergartenPassport;
}

export default function KindergartenPassportView({ kindergarten }: KindergartenPassportViewProps) {
  // Tabs for outstanding UI organization
  const [activeTab, setActiveTab] = useState<"passport" | "children" | "education" | "staff" | "infra" | "ai_reports">("passport");
  
  // States for sub-content interactivity
  const [selectedGroupTab, setSelectedGroupTab] = useState<"kichik" | "orta" | "katta" | "tayyorlov">("tayyorlov");
  const [selectedMenuDay, setSelectedMenuDay] = useState<"Mon" | "Tue" | "Wed" | "Thu" | "Fri">("Mon");
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Pre-calculate statistics
  const totalKidsByGender = useMemo(() => {
    const boys = Math.round(kindergarten.activeChildren * 0.53);
    const girls = kindergarten.activeChildren - boys;
    return { boys, girls };
  }, [kindergarten.activeChildren]);

  // Calculate dynamic safety & preparation ratings
  const prepIndexScore = useMemo(() => {
    const scoreSum = 
      kindergarten.schoolPreparationScore.speechDevelopment + 
      kindergarten.schoolPreparationScore.physicalDevelopment + 
      kindergarten.schoolPreparationScore.logicalThinking + 
      kindergarten.schoolPreparationScore.psychologicalReady;
    return Math.round(scoreSum / 4);
  }, [kindergarten.schoolPreparationScore]);

  // Compute mock rating values
  const districtRank = useMemo(() => {
    if (kindergarten.id.includes("1")) return 4;
    if (kindergarten.id.includes("2")) return 2;
    return 8;
  }, [kindergarten.id]);

  const regionRank = useMemo(() => {
    if (kindergarten.id.includes("1")) return 14;
    if (kindergarten.id.includes("2")) return 9;
    return 32;
  }, [kindergarten.id]);

  // Mock data for age group dynamics chart
  const ageDistributionData = [
    { name: "2 yosh", count: Math.round(kindergarten.activeChildren * 0.08), color: "#f43f5e" },
    { name: "3 yosh", count: kindergarten.ageGroups.age3, color: "#ec4899" },
    { name: "4 yosh", count: kindergarten.ageGroups.age4, color: "#8b5cf6" },
    { name: "5 yosh", count: kindergarten.ageGroups.age5, color: "#3b82f6" },
    { name: "6 yosh", count: kindergarten.ageGroups.age6, color: "#10b981" },
    { name: "7 yosh", count: Math.round(kindergarten.activeChildren * 0.05), color: "#f59e0b" }
  ];

  const genderPieData = [
    { name: "O'g'il bolalar", value: totalKidsByGender.boys, color: "#0ea5e9" },
    { name: "Qiz bolalar", value: totalKidsByGender.girls, color: "#f43f5e" }
  ];

  // 5 Year trend of enrollment and average attendance
  const trendData = [
    { year: "2022", enrolled: Math.round(kindergarten.capacity * 0.85), attendance: 91 },
    { year: "2023", enrolled: Math.round(kindergarten.capacity * 0.89), attendance: 93 },
    { year: "2024", enrolled: Math.round(kindergarten.capacity * 0.92), attendance: 94 },
    { year: "2025", enrolled: Math.round(kindergarten.capacity * 0.95), attendance: 95 },
    { year: "2026", enrolled: kindergarten.activeChildren, attendance: 96 }
  ];

  // Nutritional Daily Menu details
  const nutritionalMenus = {
    Mon: {
      breakfast: "Sutli guruch bo'tqasi, sariyog'li non, shirin choy, olma.",
      lunch: "Sabzavotli sho'rva, go'shtli teftel pyure bilan, kompot.",
      snack: "Kefir, pechenye, banan.",
      calories: 1450,
      proteins: "45g",
      fats: "38g",
      carbs: "180g"
    },
    Tue: {
      breakfast: "Sutli manniy bo'tqasi, pishloqli sendvich, kofe ichimligi.",
      lunch: "Parhezli tovuq sho'rva, dimlangan go'sht guruch bilan, mevali sharbat.",
      snack: "Sut, tvorogli bulochka, nok.",
      calories: 1510,
      proteins: "48g",
      fats: "40g",
      carbs: "195g"
    },
    Wed: {
      breakfast: "Tuxum quymog'i, sariyog' va yangi non, kakao sut bilan.",
      lunch: "Mastava, bug'da pishgan kotlet makaron bilan, kisel.",
      snack: "Yogurt, sushki pirogi, olma.",
      calories: 1480,
      proteins: "46g",
      fats: "42g",
      carbs: "178g"
    },
    Thu: {
      breakfast: "Sutli suli (gerkules) bo'tqasi, murabboli non, choy.",
      lunch: "Frikadelkali sho'rva, qovurilgan tovuq sabzavotli garnir bilan, kompot.",
      snack: "Ryajenka, pishirilgan olma, pryanik.",
      calories: 1465,
      proteins: "44g",
      fats: "37g",
      carbs: "185g"
    },
    Fri: {
      breakfast: "Sutli tariq bo'tqasi, pishloq, sariyog'li non, shakarli choy.",
      lunch: "No'xat sho'rva, go'shtli gushsht go'ja garnir bilan, na'matak damlamasi.",
      snack: "Sut, mevali shirinliklar, pechenye.",
      calories: 1520,
      proteins: "49g",
      fats: "41g",
      carbs: "200g"
    }
  };

  // Group Details mapping (Kichik, Ofta, Katta, Tayyorlov)
  const groupMonitoringDetails = {
    kichik: {
      name: '"Quyoshcha" kichik guruhi (3-4 yosh)',
      teacher: "Saidova Nilufar Erkinovna",
      assistant: "Kamilova Marhabo",
      kidsCount: 22,
      attendance: 94,
      development: {
        speech: "O'rtacha",
        math: "Past",
        logic: "Past",
        physical: "Yuqori",
        social: "O'rtacha",
        creative: "Yuqori"
      }
    },
    orta: {
      name: '"Kamalak" o\'rta guruhi (4-5 yosh)',
      teacher: "Inomova Gulchehra Rustamovna",
      assistant: "Karimova Umida",
      kidsCount: 26,
      attendance: 95,
      development: {
        speech: "O'rtacha",
        math: "O'rtacha",
        logic: "O'rtacha",
        physical: "Yuqori",
        social: "Yuqori",
        creative: "O'rtacha"
      }
    },
    katta: {
      name: '"Yulduzcha" katta guruhi (5-6 yosh)',
      teacher: "Azizova Nigora Baxtiyorovna",
      assistant: "Sultonova Dilorom",
      kidsCount: 28,
      attendance: 96,
      development: {
        speech: "Yuqori",
        math: "O'rtacha",
        logic: "Yuqori",
        physical: "Yuqori",
        social: "Yuqori",
        creative: "Yuqori"
      }
    },
    tayyorlov: {
      name: '"Zukko bolajon" tayyorlov guruhi (6-7 yosh)',
      teacher: "Yusupova Mahfuza Shavkatovna",
      assistant: "Sodiqova Guli Toshmatovna",
      kidsCount: 30,
      attendance: 98,
      development: {
        speech: "Yuqori",
        math: "Yuqori",
        logic: "Yuqori",
        physical: "Yuqori",
        social: "Yuqori",
        creative: "Yuqori"
      }
    }
  };

  // Report download stimulation
  const handleExport = (type: "pdf" | "excel" | "word") => {
    showToast(`${kindergarten.name} pasporti bo'yicha maxsus .${type} hisoboti tayyorlanmoqda va yuklab olinmoqda...`, "info");
    setTimeout(() => {
      showToast(`${kindergarten.name} bo'yicha to'liq monitoring hujjatlari muvaffaqiyatli yuklab olindi!`, "success");
    }, 1500);
  };

  return (
    <div id="kindergarten-passport-card" className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm space-y-6">
      
      {/* Dynamic Action Toasts */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 p-4 rounded-2xl shadow-xl flex items-center gap-3 border text-sm max-w-md animate-bounce ${
          toast.type === "success" 
            ? "bg-emerald-50 text-emerald-950 border-emerald-250" 
            : "bg-blue-50 text-blue-950 border-blue-250"
        }`}>
          <div className={`p-1.5 rounded-full ${toast.type === "success" ? "bg-emerald-500 text-white" : "bg-blue-500 text-white"}`}>
            <CheckCircle className="w-4 h-4" />
          </div>
          <span className="font-semibold leading-relaxed">{toast.message}</span>
        </div>
      )}

      {/* Top Banner & Title Profile */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-600 p-6 md:p-8 text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        
        <div className="relative flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="w-28 h-28 rounded-3xl overflow-hidden shadow-xl border-4 border-white/60 shrink-0 bg-slate-100 flex items-center justify-center relative group">
            <img 
              src={getKindergartenImage(kindergarten.id)} 
              alt={kindergarten.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Heart className="w-8 h-8 text-white fill-white animate-pulse" />
            </div>
          </div>
          
          <div className="flex-1 space-y-2 mt-2 md:mt-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-black bg-white/20 backdrop-blur-md text-white border border-white/30 py-1 px-3.5 rounded-full tracking-wider">
                RAQAMLI MTT PASPORTI — RAQAMLASHTIRILGAN TIZIM
              </span>
              <span className="text-[10px] uppercase font-mono font-black bg-emerald-500 text-white py-1 px-3.5 rounded-full tracking-wider animate-pulse">
                KPI ★ EXCELLENT
              </span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-black font-sans leading-tight tracking-tight">
              {kindergarten.name}
            </h2>
            
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-rose-50/90 font-medium">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-200 shrink-0" />
                {kindergarten.address}
              </span>
              <span className="flex items-center gap-2 font-mono">
                <Phone className="w-4 h-4 text-emerald-200 shrink-0" />
                {kindergarten.phone}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs Module */}
      <div className="px-6 md:px-8 border-b border-slate-100 bg-slate-50/50">
        <div className="flex flex-wrap gap-2 py-3">
          {[
            { id: "passport", label: "Bog'cha Pasporti & Rahbariyat", icon: Building2 },
            { id: "children", label: "Tarbiyalanuvchilar & Guruhlar", icon: Users },
            { id: "education", label: "Ta'lim & Rivojlanish Xaritasi", icon: GraduationCap },
            { id: "staff", label: "Pedagoglar & Yutuqlar", icon: Award },
            { id: "infra", label: "Infratuzilma, Ovqatlanish & Xavfsizlik", icon: Utensils },
            { id: "ai_reports", label: "AI Analitika & Hisobotlar", icon: Zap }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                type="button"
                className={`py-2 px-4 rounded-xl text-xs font-bold font-sans border flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected 
                    ? "bg-gradient-to-r from-pink-600 to-rose-600 text-white border-pink-500 shadow-md shadow-rose-500/10 font-black" 
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Render Grid Container */}
      <div className="p-6 md:p-8 pt-2">

        {/* ==================== TAB 1: PASSPORT & LEADERSHIP ==================== */}
        {activeTab === "passport" && (
          <div className="space-y-6">
            
            {/* Bento Grid (1: General Info, 2: Mudira Profile, 3: Rating indices) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* general information card */}
              <div className="bg-slate-50/50 border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-200 pb-2.5 flex items-center gap-2">
                  <Building2 className="w-4.5 h-4.5 text-pink-500" />
                  1. Umumiy Bog'cha Ma'lumotlari
                </h3>
                
                <div className="grid grid-cols-1 gap-3.5 text-xs">
                  <div className="flex justify-between items-center py-2 border-b border-slate-150">
                    <span className="text-slate-400 font-medium font-mono">Tashkilot nomi:</span>
                    <strong className="text-slate-800 text-right max-w-[180px] truncate">{kindergarten.name}</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-150">
                    <span className="text-slate-400 font-medium font-mono">Tashkil etilgan yili:</span>
                    <strong className="text-slate-800 font-mono">2018-yil</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-150">
                    <span className="text-slate-400 font-medium font-mono">Turi:</span>
                    <span className="py-0.5 px-2.5 bg-pink-50 text-pink-700 border border-pink-200 rounded-lg text-[10px] font-extrabold uppercase">
                      Davlat DMTT
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-150">
                    <span className="text-slate-400 font-medium font-mono">Quvvati (O'rin):</span>
                    <strong className="text-slate-800 font-mono">{kindergarten.capacity} nafar</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-150">
                    <span className="text-slate-400 font-medium font-mono">Tarbiyalanuvchi soni:</span>
                    <strong className="text-emerald-700 font-mono">{kindergarten.activeChildren} nafar</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-150">
                    <span className="text-slate-400 font-medium font-mono">Guruhlar soni:</span>
                    <strong className="text-indigo-700 font-mono">8 ta (Sog'lomlashtirish)</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-150">
                    <span className="text-slate-400 font-medium font-mono">Ish vaqti rejimi:</span>
                    <span className="flex items-center gap-1 font-mono font-bold text-slate-700">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      08:00 - 18:00
                    </span>
                  </div>
                </div>
              </div>

              {/* Leadership / Mudira card */}
              <div className="bg-slate-50/50 border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-200 pb-2.5 flex items-center gap-2">
                  <Briefcase className="w-4.5 h-4.5 text-rose-500" />
                  2. Mudira Jamoasi & Rahbariyat
                </h3>
                
                {/* Mudira main details */}
                <div className="flex items-center gap-4 border-b border-slate-200 pb-4">
                  <div className="w-14 h-14 rounded-full border border-slate-200 shadow-sm overflow-hidden shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150" 
                      alt="Mudira"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-mono font-black text-rose-600">MTT MUDIRASI</p>
                    <h4 className="text-sm font-black text-slate-800 leading-tight">{kindergarten.director}</h4>
                    <span className="text-[10px] font-bold text-slate-450">Mutaxassisligi: Maktabgacha Pedagogika</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-mono">Ma'lumoti:</span>
                    <strong className="text-slate-700">Oliy (Nizomiy nomidagi TDPU)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-mono">Ish staji:</span>
                    <strong className="text-slate-700 font-mono">18 yil umumta'lim</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-mono">Pedagogik staj:</span>
                    <strong className="text-indigo-700 font-mono">12 yil</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-mono">Telefon / Email:</span>
                    <strong className="text-slate-700 font-mono text-right max-w-[150px] truncate">{kindergarten.phone}</strong>
                  </div>
                </div>
              </div>

              {/* Rating rankings metrics & Geolocation links */}
              <div className="bg-slate-50/50 border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-200 pb-2.5 flex items-center gap-2">
                  <Award className="w-4.5 h-4.5 text-indigo-500" />
                  MTT Reytingi va Geolokatsiya
                </h3>

                <div className="space-y-4">
                  {/* Rating positions */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-white border border-slate-150 rounded-xl shadow-sm text-center">
                      <span className="text-[9px] text-slate-400 font-mono uppercase block">TUMAN REYTINGI</span>
                      <p className="text-2xl font-black text-rose-600 font-mono mt-0.5">{districtRank}-o'rin</p>
                      <span className="text-[9px] text-slate-400 font-bold font-sans">TOP 10 bog'cha ichida</span>
                    </div>
                    <div className="p-3 bg-white border border-slate-150 rounded-xl shadow-sm text-center">
                      <span className="text-[9px] text-slate-400 font-mono uppercase block">VILOYAT REYTINGI</span>
                      <p className="text-2xl font-black text-indigo-700 font-mono mt-0.5">{regionRank}-o'rin</p>
                      <span className="text-[9px] text-slate-400 font-bold font-sans">Sirdaryo viloyati bo'yicha</span>
                    </div>
                  </div>

                  {/* Geolocation & website links */}
                  <div className="bg-white p-3 rounded-xl border border-slate-150 text-xs flex flex-col gap-2">
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=40.4982,68.7845`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 text-blue-600 font-bold hover:underline"
                    >
                      <Globe className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                      Geolokatsiya: Goole Maps xaritasi
                    </a>
                    
                    <div className="flex items-center gap-2.5 text-slate-655 font-semibold">
                      <Mail className="w-4.5 h-4.5 text-slate-400 shrink-0" />
                      Email: info@mtb-shahar{kindergarten.id}.uz
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-655 font-semibold">
                      <BookOpen className="w-4.5 h-4.5 text-slate-400 shrink-0" />
                      Web sayt: <span className="hover:underline text-indigo-600 cursor-pointer">www.zukkochild-{kindergarten.id}.uz</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Masters / specialists row */}
            <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm">
              <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-3 mb-4">
                MAS'UL MUTAXASSIS VA RAHBAR XODIMLAR
              </h4>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { title: "Metodist", name: "Inoyatova Dilnoza", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150", exp: "12 yil staj" },
                  { title: "Psixolog", name: "Rahmatullayev Elyor", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", exp: "6 yil staj" },
                  { title: "Logoped", name: "To'raxo'jayeva Barno", photo: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=150", exp: "9 yil staj" },
                  { title: "Hamshira (Tibbiy mas'ul)", name: "Valiyeva Komila", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150", exp: "14 yil staj" },
                  { title: "Xo'jalik Mudiri", name: "Normatov Bahrom", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150", exp: "8 yil staj" }
                ].map((spec, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex flex-col items-center text-center space-y-2 hover:bg-slate-100/50 transition-colors">
                    <div className="w-11 h-11 rounded-full overflow-hidden border border-slate-200 shadow-sm shrink-0">
                      <img src={spec.photo} alt={spec.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] uppercase font-mono font-bold tracking-wider text-rose-500 leading-none mb-1">{spec.title}</p>
                      <h5 className="text-xs font-bold text-slate-800 leading-tight truncate">{spec.name}</h5>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{spec.exp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ==================== TAB 2: CHILDREN & GROUPS ==================== */}
        {activeTab === "children" && (
          <div className="space-y-6">
            
            {/* Split layout (Left: Stats and charts, Right: Groups and attendance) */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              
              {/* Stats column (lg:col-span-3) */}
              <div className="lg:col-span-3 bg-slate-50/50 border border-slate-150 rounded-2xl p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-150 pb-2 flex items-center gap-2">
                    <Users className="w-4.5 h-4.5 text-pink-500" />
                    3. Tarbiyalanuvchilar Statistikasi
                  </h3>
                  <p className="text-xs text-slate-450 mt-1">Guruhlar yosh kesimi, gender qiyofasi va maxsus ro'yxatlar hisoboti</p>
                </div>

                {/* Micro bento highlights */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="p-3.5 bg-white border border-slate-150 rounded-xl shadow-sm text-center">
                    <span className="text-[9px] text-slate-400 font-mono uppercase block">QIZLAR</span>
                    <p className="text-base font-black text-rose-600 font-mono mt-0.5">{totalKidsByGender.girls} nafar</p>
                    <span className="text-[9.5px] text-slate-400 font-bold">({((totalKidsByGender.girls / kindergarten.activeChildren) * 100).toFixed(0)}%)</span>
                  </div>
                  <div className="p-3.5 bg-white border border-slate-150 rounded-xl shadow-sm text-center">
                    <span className="text-[9px] text-slate-400 font-mono uppercase block">O'G'ILLAR</span>
                    <p className="text-base font-black text-sky-600 font-mono mt-0.5">{totalKidsByGender.boys} nafar</p>
                    <span className="text-[9.5px] text-slate-400 font-bold">({((totalKidsByGender.boys / kindergarten.activeChildren) * 100).toFixed(0)}%)</span>
                  </div>
                  <div className="p-3.5 bg-white border border-slate-150 rounded-xl shadow-sm text-center">
                    <span className="text-[9px] text-slate-400 font-mono uppercase block">NOGIRONLIGI BOR</span>
                    <p className="text-base font-black text-indigo-700 font-mono mt-0.5">2 nafar</p>
                    <span className="text-[9.5px] text-slate-400 font-bold">Ijtimoiy parvarishda</span>
                  </div>
                  <div className="p-3.5 bg-white border border-slate-150 rounded-xl shadow-sm text-center">
                    <span className="text-[9px] text-slate-400 font-mono uppercase block">KAM TA'MINLANGAN</span>
                    <p className="text-base font-black text-amber-500 font-mono mt-0.5">14 nafar</p>
                    <span className="text-[9.5px] text-emerald-600 font-bold">Bepul imtiyozli ovqat</span>
                  </div>
                </div>

                {/* Double Recharts plots in sub bento */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  
                  {/* Plot 1: Age Distributions */}
                  <div className="bg-white p-4 border border-slate-150 rounded-xl shadow-sm">
                    <h4 className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-3">YOSH GURUHLARI KESIMI</h4>
                    <div className="h-[200px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ageDistributionData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                          <XAxis dataKey="name" stroke="#64748b" fontSize={10} fontWeight="bold" />
                          <YAxis stroke="#64748b" fontSize={10} />
                          <Tooltip contentStyle={{ fontSize: "11px", borderRadius: "8px" }} />
                          <Bar dataKey="count" fill="#ec4899" radius={[4, 4, 0, 0]} barSize={22}>
                            {ageDistributionData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Plot 2: Gender Profile pie slice */}
                  <div className="bg-white p-4 border border-slate-150 rounded-xl shadow-sm flex flex-col justify-between">
                    <h4 className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">GENDER TAHSILOTI (JAMI BOLALAR)</h4>
                    
                    <div className="h-[155px] w-full relative flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={genderPieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={65}
                            paddingAngle={4}
                            dataKey="value"
                          >
                            {genderPieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                      
                      <div className="absolute text-center mt-[-4px]">
                        <p className="text-xs uppercase font-mono font-black text-slate-400 leading-none">JAMI</p>
                        <p className="text-xl font-black text-slate-800 font-mono mt-0.5">{kindergarten.activeChildren}</p>
                      </div>
                    </div>

                    <div className="flex justify-center gap-4 text-[10px] font-mono font-bold text-slate-500">
                      <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#0ea5e9] rounded-full" />O'g'il bolalar: {totalKidsByGender.boys}</span>
                      <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#f43f5e] rounded-full" />Qiz bolalar: {totalKidsByGender.girls}</span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Group monitoring & Health metrics (lg:col-span-2) */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* 4. GURUHLAR MONITORINGI */}
                <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                  <div>
                    <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-150 pb-2 flex items-center gap-2">
                      <Globe className="w-4.5 h-4.5 text-rose-500" />
                      4. Guruhlarni Nazorat Qilish
                    </h3>
                    <p className="text-[11px] text-slate-450 mt-1">Faol bolalar jamoasi va pedagogik mas'ullar ro'yxati</p>
                  </div>

                  <div className="space-y-3">
                    {Object.entries(groupMonitoringDetails).map(([key, group]) => {
                      const isSel = selectedGroupTab === key;
                      return (
                        <div 
                          key={key} 
                          onClick={() => setSelectedGroupTab(key as any)}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left relative overflow-hidden group ${
                            isSel 
                              ? "bg-pink-50/50 border-pink-500 ring-1 ring-pink-500/20" 
                              : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          <div className="flex justify-between items-start mb-1.5">
                            <h4 className="text-xs font-black text-slate-800 font-sans group-hover:text-pink-600 transition-colors">
                              {group.name}
                            </h4>
                            <span className="py-0.5 px-2 bg-pink-100 text-pink-700 rounded-lg text-[9px] font-extrabold font-mono">
                              {group.kidsCount} bola
                            </span>
                          </div>
                          
                          <div className="text-[11px] text-slate-500 space-y-1 font-medium">
                            <p>Tarbiyachi: <span className="text-slate-800 font-bold">{group.teacher}</span></p>
                            <p>Yordamchi: <span className="text-slate-700">{group.assistant}</span></p>
                          </div>

                          <div className="flex items-center justify-between border-t border-slate-200/60 pt-2 mt-2 text-[10px] uppercase font-mono font-bold text-slate-400">
                            <span>KUNLIK DAVOMAT INDEKSI:</span>
                            <span className="text-emerald-600">{group.attendance}%</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 11. TIBBIY MONITORING */}
                <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                  <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                    11. TIBBIY VA VAKSINATSIYA MONITORINGI
                  </h4>

                  <div className="space-y-3 text-xs font-semibold">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-500">Pediatrik Tibbiy Ko'rik Dan O'tganlik:</span>
                        <span className="text-emerald-700 font-mono">100% (To'liq)</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: "100%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-500">MilliY Emlash Kalendari (Vaksinatsiya):</span>
                        <span className="text-indigo-700 font-mono">98.2% (Ota-onalar roziligi bilan)</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-indigo-500 h-full rounded-full" style={{ width: "98.2%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-500">Mavsumiy Gripp profilaktikasi:</span>
                        <span className="text-amber-700 font-mono">92%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-amber-500 h-full rounded-full" style={{ width: "92%" }} />
                      </div>
                    </div>

                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px] text-slate-500 space-y-1">
                      <p className="font-bold text-slate-800">Bo'y va Vazn o'lchov dinamikasi:</p>
                      <p>Har chorak yakunida tibbiyot hamshirasi tomonidan antropometrik kartalar yangilanadi. Hozirgi kunda jismoniy rivojlanish normalariga 96.5% tarbiyalanuvchi mos keladi.</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* 16. FOTO VA MEDIA GALLERY */}
            <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                  16. FOTO VA MEDIA GALEREYA (KUNDALIK BOG'CHA HAYOTIDAN TADBIRLAR)
                </h4>
                <p className="text-[11px] text-slate-450 mt-1">Guruhlar dars mashg'ulotlari, ochiq darslar va bayram dasturlari hisoboti</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { title: "Sog'lom kelajak sport musobaqasi", date: "April 2026", img: "https://images.unsplash.com/photo-1576489922094-27859a82f63f?w=400" },
                  { title: "Rasm va ijodkorlik mashg'ulotlari", date: "May 2026", img: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400" },
                  { title: "Mental arifmetika ochiq dars", date: "May 2026", img: "https://images.unsplash.com/photo-1564424224827-cd24b8915874?w=400" },
                  { title: "Ona tilim g'ururim bayrami", date: "June 2026", img: "https://images.unsplash.com/photo-1464316325568-5222495d985c?w=400" }
                ].map((media, i) => (
                  <div key={i} className="group relative rounded-xl overflow-hidden border border-slate-200 shadow-sm aspect-video cursor-pointer">
                    <img 
                      src={media.img} 
                      alt={media.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-3 opacity-90 group-hover:opacity-100 transition-opacity">
                      <p className="text-[9px] uppercase font-mono font-bold text-rose-400">{media.date}</p>
                      <h5 className="text-[11px] font-bold text-white tracking-tight leading-tight mt-0.5">{media.title}</h5>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ==================== TAB 3: EDUCATION & CHARTS ==================== */}
        {activeTab === "education" && (
          <div className="space-y-6">
            
            {/* Upper row: 6. MAKTABGA TAYYORGARLIK INDEKSI */}
            <div className="bg-gradient-to-br from-indigo-50/50 to-pink-50/35 border border-slate-150 rounded-2xl p-6 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row justify-between md:items-center border-b border-slate-100 pb-4 gap-4">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase font-mono tracking-wider flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-indigo-600 animate-pulse" />
                    6. MAKTABGA TAYYORGARLIK INTEGRAL INDEKSI (METR)
                  </h3>
                  <p className="text-xs text-slate-550 mt-0.5">Savod, nutq, jismoniy, mantiqiy va psixologik tayyorgarlik ko'rsatkichi avtomatik umumlashtiriladi</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-500 uppercase font-mono">DMTT INTEGRAL INDEKSI:</span>
                  <div className="py-1 px-3 bg-indigo-600 text-white font-mono font-black rounded-lg text-sm shadow-md animate-pulse">
                    {prepIndexScore} / 100 ball
                  </div>
                </div>
              </div>

              {/* Progress gauges for six key indicators */}
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                {[
                  { title: "Savodga tayyorgarlik", val: Math.round(prepIndexScore * 0.98), color: "bg-pink-500", label: "A'lo" },
                  { title: "Nutq rivoji", val: kindergarten.schoolPreparationScore.speechDevelopment, color: "bg-rose-500", label: "A'lo" },
                  { title: "Mantiqiy fikrlash", val: kindergarten.schoolPreparationScore.logicalThinking, color: "bg-violet-500", label: "O'rta" },
                  { title: "Xotira monitoringi", val: Math.round(prepIndexScore * 1.02), color: "bg-blue-500", label: "A'lo" },
                  { title: "Diqqat jamlash", val: Math.round(prepIndexScore * 0.94), color: "bg-emerald-500", label: "O'rta" },
                  { title: "Psixologik tayyorgarlik", val: kindergarten.schoolPreparationScore.psychologicalReady, color: "bg-amber-500", label: "Yaxshi" }
                ].map((ind, i) => (
                  <div key={i} className="p-4 bg-white border border-slate-150 rounded-xl shadow-sm text-center flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-extrabold uppercase leading-tight line-clamp-1 h-3">{ind.title}</p>
                      <p className="text-2xl font-black font-mono text-slate-800 tracking-tight mt-1.5">{ind.val}%</p>
                    </div>
                    
                    <div className="mt-3 space-y-1">
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div className={`${ind.color} h-full rounded-full`} style={{ width: `${ind.val}%` }} />
                      </div>
                      <span className="text-[9px] font-mono font-extrabold tracking-wider text-slate-400 block uppercase pt-0.5">{ind.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Down columns: Left: 5. Rivojlanish xaritasi, Right: 9. To'garaklar */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              
              {/* Rivojlanish xaritasi (col-span-3) */}
              <div className="lg:col-span-3 bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider flex items-center gap-2">
                      <Activity className="w-4.5 h-4.5 text-pink-500" />
                      5. Bolalar Rivojlanish Xaritasi (Guruhlar bo'yicha)
                    </h3>
                    <p className="text-xs text-slate-450 mt-1">Tanlangan guruh bo'yicha muhim rivojlanish kriteriyalari</p>
                  </div>
                  
                  {/* Select interactive switcher */}
                  <div className="flex gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
                    {["kichik", "orta", "katta", "tayyorlov"].map(g => (
                      <button
                        key={g}
                        onClick={() => setSelectedGroupTab(g as any)}
                        type="button"
                        className={`py-1 px-2.5 rounded-lg text-[9px] font-mono font-extrabold uppercase tracking-widest cursor-pointer transition-all ${
                          selectedGroupTab === g 
                            ? "bg-white text-pink-600 shadow-sm" 
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sub narrative for selected group */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 space-y-4 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-slate-800">{groupMonitoringDetails[selectedGroupTab].name}</span>
                    <span className="py-0.5 px-2 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg text-[10px] font-extrabold font-mono uppercase">
                      Tarbiyachi: {groupMonitoringDetails[selectedGroupTab].teacher}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                    <div className="p-3 bg-white border border-slate-100 shadow-sn rounded-lg space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono block uppercase">Nutq rivojlanishi:</span>
                      <div className="flex justify-between items-center">
                        <strong className="text-slate-800 font-mono">Yuqorilik ulushi: 86%</strong>
                        <span className="py-0.5 px-1.5 bg-emerald-50 text-emerald-700 rounded text-[9px] font-extrabold font-mono">YUQORI</span>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-slate-100 shadow-sn rounded-lg space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono block uppercase">Matematik tasavvurlar:</span>
                      <div className="flex justify-between items-center">
                        <strong className="text-slate-800 font-mono">Yuqorilik ulushi: 78%</strong>
                        <span className="py-0.5 px-1.5 bg-blue-50 text-blue-700 rounded text-[9px] font-extrabold font-mono">O'RTACHA</span>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-slate-100 shadow-sn rounded-lg space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono block uppercase">Mantiqiy fikrlash:</span>
                      <div className="flex justify-between items-center">
                        <strong className="text-slate-800 font-mono">Yuqorilik ulushi: 82%</strong>
                        <span className="py-0.5 px-1.5 bg-emerald-50 text-emerald-700 rounded text-[9px] font-extrabold font-mono">YUQORI</span>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-slate-100 shadow-sn rounded-lg space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono block uppercase">Jismoniy rivojlanish:</span>
                      <div className="flex justify-between items-center">
                        <strong className="text-slate-800 font-mono">Yuqorilik ulushi: 92%</strong>
                        <span className="py-0.5 px-1.5 bg-emerald-100 text-emerald-800 rounded text-[9px] font-extrabold font-mono">YUQORI ★</span>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-slate-100 shadow-sn rounded-lg space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono block uppercase">Ijtimoiy-emotsional rivojlanish:</span>
                      <div className="flex justify-between items-center">
                        <strong className="text-slate-800 font-mono">Yuqorilik ulushi: 88%</strong>
                        <span className="py-0.5 px-1.5 bg-emerald-50 text-emerald-700 rounded text-[9px] font-extrabold font-mono">YUQORI</span>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-slate-100 shadow-sn rounded-lg space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono block uppercase">Ijodiy rivojlanish (Rasm, Musiqa):</span>
                      <div className="flex justify-between items-center">
                        <strong className="text-slate-800 font-mono">Yuqorilik ulushi: 85%</strong>
                        <span className="py-0.5 px-1.5 bg-emerald-50 text-emerald-700 rounded text-[9px] font-extrabold font-mono">YUQORI</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* To'garaklar (col-span-2) */}
              <div className="lg:col-span-2 bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-150 pb-2.5 flex items-center gap-2">
                  <Sparkles className="w-4.5 h-4.5 text-amber-500" />
                  9. AKTIV TOʻGARAKLAR MONITORINGI
                </h3>

                <div className="space-y-3.5">
                  {[
                    { cat: "Intellektual", name: "Ingliz tili (Zukko)", p: "24 nafar bola", lead: "Raimova Lobar", ach: "Suhbat darajasi zo'r" },
                    { cat: "Intellektual", name: "Mental arifmetika", p: "18 nafar bola", lead: "Karimova Feruza", ach: "Tuman olimpiada 1-o'rin" },
                    { cat: "Ijodiy", name: "Rasm va loylash", p: "32 nafar bola", lead: "Yusupova Mahg'uza", ach: "Ko'rgazma g'oliblari" },
                    { cat: "Sport", name: "Gimnastika & Futbol", p: "45 nafar bola", lead: "Rahmonov Dilshod", ach: "Viloyat birinchiligi fanfar" }
                  ].map((tog, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 border border-slate-150 rounded-xl text-xs space-y-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="py-0.5 px-2 bg-slate-200 text-slate-800 rounded text-[9px] font-mono font-bold uppercase">{tog.cat}</span>
                        <span className="font-mono text-indigo-700 font-bold">{tog.p}</span>
                      </div>
                      <h4 className="font-extrabold text-slate-800">{tog.name}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">Mas'ul rahbar: <span className="font-bold text-slate-700">{tog.lead}</span></p>
                      <p className="text-[10px] text-emerald-700 font-mono">Erishilgan natija: ★ {tog.ach}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ==================== TAB 4: STAFF & AWARDS ==================== */}
        {activeTab === "staff" && (
          <div className="space-y-6">
            
            {/* Bento Grid: Left (7. Pedagoglar moduli), Right (8. Pedagoglar yutuqlari) */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              
              {/* Staff modular list (col-span-3) */}
              <div className="lg:col-span-3 bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                <div>
                  <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-150 pb-2 flex items-center gap-2">
                    <Users className="w-4.5 h-4.5 text-pink-500" />
                    7. PEDAGOGLAR MODULI & TAHSILOTI
                  </h3>
                  <p className="text-xs text-slate-450 mt-1">DMTT da faoliyat yurituvchi malakali tarbiyachilar va pedagogik xodimlar</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: "Saidova Nilufar Erkinovna", title: "Katta Tarbiyachi", spec: "Oliy (Maktabgacha Ta'lim)", exp: "14 yil", lvl: "Oliy toifali", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150" },
                    { name: "Inomova Gulchehra Rustamovna", title: "Guruh Tarbiyachisi", spec: "Oliy (Pedagogika)", exp: "8 yil", lvl: "Birinchi toifali", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150" },
                    { name: "Musiqa Rahbari (Rahmonov O.)", title: "Musiqa o'qituvchisi", spec: "Oliy (Konservatoriya)", exp: "12 yil", lvl: "Sertifikatlangan", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150" },
                    { name: "Xalilova Zamira G'ulomovna", title: "Logoped Tarbiyachi", spec: "Oliy (Defektologiya)", exp: "10 yil", lvl: "Oliy toifali", img: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=150" }
                  ].map((ped, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 border border-slate-150 rounded-xl flex gap-3.5 items-center">
                      <div className="w-13 h-13 rounded-full overflow-hidden border border-slate-205 shrink-0 shadow-sm">
                        <img src={ped.img} alt={ped.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] uppercase font-mono font-black text-rose-500 leading-none mb-1">{ped.title}</p>
                        <h4 className="text-xs font-black text-slate-800 leading-tight truncate">{ped.name}</h4>
                        <p className="text-[11px] text-slate-500 font-medium truncate mt-0.5">{ped.spec}</p>
                        
                        <div className="flex items-center gap-2 text-[10px] font-bold font-mono text-indigo-700 mt-1">
                          <span>Staj: {ped.exp}</span>
                          <span>•</span>
                          <span className="text-emerald-700">{ped.lvl}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Staff achievements modular list (col-span-2) */}
              <div className="lg:col-span-2 bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-5">
                <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-150 pb-2.5 flex items-center gap-2">
                  <Award className="w-4.5 h-4.5 text-indigo-500" />
                  8. PEDAGOGLAR YUTUQLARI VA TOIFALARI
                </h3>

                <div className="space-y-4 text-xs font-semibold">
                  <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-2">
                    <p className="font-bold text-indigo-950 uppercase font-mono text-[10px]">Tarbiyachilar Toifalari bo'yicha ulush:</p>
                    
                    <div className="space-y-1.5 font-sans font-bold">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-655">Oliy toifali:</span>
                        <span className="font-mono text-slate-800">4 nafar (33%)</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-655">Birinchi toifali:</span>
                        <span className="font-mono text-slate-800">5 nafar (41%)</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-655">Ikkinchi toifali:</span>
                        <span className="font-mono text-slate-800">3 nafar (25%)</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-[10px] font-mono font-extrabold text-slate-400 uppercase tracking-widest leading-none">TANLOVLAR VA SERTIFIKATLAR:</h4>
                    
                    {[
                      { ach: `"Yilning eng yaxshi tarbiyachisi" tanlovi g'olibi`, cat: "Respublika bosqichi" },
                      { ach: `Tarbiyachi-metodistlar xalqaro malaka sertifikati`, cat: "6 nafar faxriy sertifikat" },
                      { ach: `Maktabgacha ta'lim klasteri innovatsion g'oyalari`, cat: "Iqtidorli loyihalar" }
                    ].map((yut, i) => (
                      <div key={i} className="flex gap-2.5 items-start">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-slate-800 leading-snug">{yut.ach}</p>
                          <span className="text-[10px] text-indigo-600 font-mono">{yut.cat}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ==================== TAB 5: INFRA METRICS (FOOD, SAFETY, CLIMA) ==================== */}
        {activeTab === "infra" && (
          <div className="space-y-6">
            
            {/* 10. OVQATLANISH MODULI */}
            <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row justify-between md:items-center border-b border-slate-100 pb-4 gap-4">
                <div>
                  <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider flex items-center gap-2">
                    <Apple className="w-5 h-5 text-emerald-600" />
                    10. BOG‘CHA TAOMNOMA VA OVQATLANISH SIFATI
                  </h3>
                  <p className="text-xs text-slate-450 mt-0.5">Bolalarning kunlik kaloriya me'yorlari va taom tahlili tahrirriyatchi</p>
                </div>

                {/* Day Selector */}
                <div className="flex gap-1 bg-slate-150 p-1.5 rounded-xl border border-slate-205">
                  {["Mon", "Tue", "Wed", "Thu", "Fri"].map(d => (
                    <button
                      key={d}
                      onClick={() => setSelectedMenuDay(d as any)}
                      type="button"
                      className={`py-1 px-3 rounded-lg text-[10px] font-mono font-extrabold uppercase transition-all cursor-pointer ${
                        selectedMenuDay === d 
                          ? "bg-white text-emerald-600 shadow-sm" 
                          : "text-slate-550 hover:text-slate-900"
                      }`}
                    >
                      {d === "Mon" ? "DUSH" : d === "Tue" ? "SESH" : d === "Wed" ? "CHOR" : d === "Thu" ? "PAY" : "JUM"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid split: Menu details vs product stock gauges */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                
                {/* Day Menu Card (col-span-3) */}
                <div className="lg:col-span-3 p-5 bg-emerald-50/40 border border-emerald-150 rounded-2xl space-y-4">
                  <div className="flex justify-between items-center border-b border-emerald-200 pb-2">
                    <h4 className="text-xs font-black text-emerald-950 uppercase font-mono">
                      Bugungi parhez ruxsatnomasi: {selectedMenuDay === "Mon" ? "Dushanba" : selectedMenuDay === "Tue" ? "Seshanba" : selectedMenuDay === "Wed" ? "Chorshanba" : selectedMenuDay === "Thu" ? "Payshanba" : "Juma"} kunlik menyu
                    </h4>
                    <span className="py-0.5 px-2.5 bg-emerald-100 text-emerald-800 rounded-lg text-[10px] font-black font-mono">
                      {nutritionalMenus[selectedMenuDay].calories} kkal
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 text-xs font-semibold">
                    <div className="p-3 bg-white border border-emerald-100/50 shadow-sm rounded-xl">
                      <p className="text-[10px] font-mono font-bold uppercase text-emerald-600 mb-1">Nonushta (08:30):</p>
                      <p className="text-slate-800 leading-relaxed">{nutritionalMenus[selectedMenuDay].breakfast}</p>
                    </div>

                    <div className="p-3 bg-white border border-emerald-100/50 shadow-sm rounded-xl">
                      <p className="text-[10px] font-mono font-bold uppercase text-emerald-600 mb-1">Tushlik (12:30):</p>
                      <p className="text-slate-800 leading-relaxed">{nutritionalMenus[selectedMenuDay].lunch}</p>
                    </div>

                    <div className="p-3 bg-white border border-emerald-100/50 shadow-sm rounded-xl">
                      <p className="text-[10px] font-mono font-bold uppercase text-emerald-600 mb-1">Peshshin (Kallatlik) (16:00):</p>
                      <p className="text-slate-800 leading-relaxed">{nutritionalMenus[selectedMenuDay].snack}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-emerald-200/60 text-[10.5px] font-mono text-emerald-800">
                    <span>Oqsillar: <strong className="text-slate-800">{nutritionalMenus[selectedMenuDay].proteins}</strong></span>
                    <span>•</span>
                    <span>Yog'lar: <strong className="text-slate-800">{nutritionalMenus[selectedMenuDay].fats}</strong></span>
                    <span>•</span>
                    <span>Uglevodlar: <strong className="text-slate-800">{nutritionalMenus[selectedMenuDay].carbs}</strong></span>
                  </div>
                </div>

                {/* Stock Gauges column (col-span-2) */}
                <div className="lg:col-span-2 bg-slate-50 border border-slate-150 rounded-2xl p-5 space-y-4">
                  <div>
                    <h4 className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                      MAHSULOTLAR ZAXIRASI VA SANITARIYA
                    </h4>
                    <p className="text-[10.5px] text-slate-450">Tashkilot omborxonasi monitoringi</p>
                  </div>

                  <div className="space-y-3 font-semibold text-xs text-slate-655">
                    <div>
                      <div className="flex justify-between items-center text-[11px] mb-1">
                        <span>Go'sht va sut oziq-ovqatlari:</span>
                        <span className="text-emerald-700 font-mono">92% (Tandir zaxira)</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: "92%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-[11px] mb-1">
                        <span>Meva-sabzavotlar (Yangi):</span>
                        <span className="text-emerald-700 font-mono">88%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: "88%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-[11px] mb-1">
                        <span>Quruq mahsulotlar (un, guruch):</span>
                        <span className="text-blue-700 font-mono">95%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-blue-500 h-full rounded-full" style={{ width: "95%" }} />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200/60 flex justify-between items-center text-xs">
                      <span className="text-slate-450 font-mono">Sanitariya holati:</span>
                      <strong className="text-emerald-600 font-mono">98 ball (A toifa)</strong>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Bento triple rows: 13. Moddiy baza, 14. Xavfsizlik, 15. Kommunal holat */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* 13. MODDIY-TEXNIK BAZA */}
              <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-150 pb-2 flex items-center gap-2">
                  <Sparkles className="w-4.5 h-4.5 text-pink-500" />
                  13. MODDIY-TEXNIK BAZA INVENTARI
                </h3>

                <div className="space-y-2.5 text-xs font-semibold">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-500">Guruh xonalari / O'yin xonalari:</span>
                    <strong className="text-slate-800 font-mono">8/8 ta</strong>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-500">Yotoqxonalar (Alohida):</span>
                    <strong className="text-slate-800 font-mono">8 ta</strong>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-500">O'yin maydonchalari (Shinam):</span>
                    <strong className="text-slate-800 font-mono">4 ta</strong>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-500">Musiqa va Sport zali:</span>
                    <strong className="text-emerald-600 font-bold">Mavjud (To'liq)</strong>
                  </div>
                  
                  <div className="pt-2 border-t border-slate-150 space-y-2">
                    <p className="text-[10px] font-mono font-bold uppercase text-slate-400">AKT Jihozlari soni:</p>
                    <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-bold">
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <span className="text-slate-400 block font-mono">Komp.</span>
                        <strong className="text-slate-700 font-mono">3 ta</strong>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <span className="text-slate-400 block font-mono">Smart TV</span>
                        <strong className="text-slate-700 font-mono">8 ta</strong>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-lg">
                        <span className="text-slate-400 block font-mono">Inter. doska</span>
                        <strong className="text-slate-700 font-mono">2 ta</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 14. XAVFSIZLIK MODULI */}
              <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-150 pb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4.5 h-4.5 text-rose-500" />
                  14. XAVFSIZLIK VA MONITORTING INDEKSI
                </h3>

                <div className="space-y-4">
                  {/* Dynamic safety score index */}
                  <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-center">
                    <span className="text-[10px] text-rose-600 font-mono font-bold uppercase block">INTEGRAL XAVFSIZLIK INDEKSI</span>
                    <p className="text-2xl font-black text-rose-800 font-mono mt-0.5">96% (A'la Xavfsiz)</p>
                  </div>

                  <div className="space-y-2.5 text-xs font-semibold">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Videokuzatuv tizimi (Kameralar):</span>
                      <strong className="text-slate-800 font-mono">Mavjud (24 dona)</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Yong'in xavfsizligi datchiklari:</span>
                      <strong className="text-slate-800 font-mono">Mavjud (Faol)</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Milliy gvardiya (Qo'riqlash):</span>
                      <strong className="text-emerald-700 font-bold">Mavjud (Knopka)</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* 15. KOMMUNAL HOLAT */}
              <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-indigo-950 uppercase font-mono tracking-wider border-b border-slate-150 pb-2 flex items-center gap-2">
                  <Zap className="w-4.5 h-4.5 text-amber-500" />
                  15. RAQAMLI KOMMUNAL MONITORING
                </h3>

                <div className="space-y-3.5 text-xs font-semibold">
                  {[
                    { label: "Elektr energiyasi (Tarmoq)", status: "Mavjud (Uzluksiz)", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                    { label: "Ichimlik suv ta'minoti", status: "Mavjud (Sifatli)", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                    { label: "Issiqlik tizimi (Avtonom)", status: "Yaxshi (Komyun)", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                    { label: "Tabiiy gaz quvurlari", status: "Mavjud", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                    { label: "Yuqori tezlikdagi Internet", status: "Mavjud (FOC - 50 Mb/s)", color: "text-indigo-700 bg-indigo-50 border-indigo-200" }
                  ].map((comm, idx) => (
                    <div key={idx} className="flex justify-between items-center py-1 border-b border-slate-100 last:border-0">
                      <span className="text-slate-550">{comm.label}</span>
                      <span className={`py-0.5 px-2 rounded-lg border text-[10px] font-mono font-extrabold uppercase ${comm.color}`}>
                        {comm.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* 12. OTA-ONALAR BILAN ISHLASH */}
            <div className="bg-slate-50/50 border border-slate-150 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row gap-6 items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3.5 bg-pink-50 rounded-xl border border-pink-150 text-pink-500 shrink-0">
                  <Smile className="w-7 h-7 text-pink-550 fill-pink-100" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-800 uppercase font-sans tracking-wide">
                    12. OTA-ONALAR BILAN ISHLASH VA TAKLIFLAR MONITORINGI
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed max-w-2xl">
                    Choraklik ota-onalar yig'ilishi o'tkazish rejasi hamda oilaviy-ijtimoiy so'rovnomada jami olingan qoniqish darajasi monitoring tahlili.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 font-mono font-bold text-center">
                <div className="bg-white border border-slate-200 p-2.5 rounded-xl px-4 min-w-[100px] shadow-sm">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 block mb-0.5">Murojaat / Shikoyat</span>
                  <p className="text-base font-black text-slate-800">0 ta (E'tiroz yo'q)</p>
                </div>
                
                <div className="bg-white border border-slate-200 p-2.5 rounded-xl px-4 min-w-[102px] shadow-sm">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 block mb-0.5">Seminarlar soni</span>
                  <p className="text-base font-black text-indigo-700">4 ta (Choraklik)</p>
                </div>

                <div className="bg-pink-50 border border-pink-200 p-2.5 rounded-xl px-4 min-w-[100px] shadow-sm">
                  <span className="text-[9px] uppercase tracking-wider text-pink-400 block mb-0.5">Qoniqish Darajasi</span>
                  <p className="text-lg font-black text-pink-700">{kindergarten.parentFeedback.satisfactionRate}%</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ==================== TAB 6: AI ANALYTICS & EXPORT REPORTS ==================== */}
        {activeTab === "ai_reports" && (
          <div className="space-y-6">
            
            {/* Split layout: Left (18. AI analytics), Right (19. Hisobotlar yuklash) */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              
              {/* Sun'iy Intellekt Analitikasi (col-span-3) */}
              <div className="lg:col-span-3 bg-gradient-to-r from-slate-900 via-slate-850 to-indigo-950 p-6 md:p-8 rounded-3xl text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/10 rounded-full blur-2xl pointer-events-none" />
                
                <div className="relative space-y-6">
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                    <div className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg border border-indigo-400/30 animate-pulse">
                      <Zap className="w-5.5 h-5.5" />
                    </div>
                    <div>
                      <h3 className="text-base font-black font-sans uppercase tracking-wider flex items-center gap-2 text-indigo-100">
                        18. SUN'IY INTELLEKT (AI) INTERAKTIV ANALITIKASI
                      </h3>
                      <p className="text-[11px] text-slate-350 mt-0.5">Tizim avtomatik ravishda dars monitoringini baholaydi va bashorat qiladi</p>
                    </div>
                  </div>

                  {/* AI insights feed */}
                  <div className="space-y-4">
                    {[
                      { title: "Muammoli Guruhlarni Aniqlash", text: `MTT ning 3 yoshli Kichik guruhi uchun davomat me'yordan 2.5% pastroq, buni korreksiya qilish kerak.`, tag: "Ogohlantirish", tagColor: "bg-amber-500/20 text-amber-300 border-amber-500/30", icon: AlertTriangle },
                      { title: "Davomat Pasayishi Prognozi (Ob-Havo)", text: `Kuzgi gripp mavsumi boshlanishi bilan davomatda 4.5% gacha pasayish bo'lishi ehtimoli 85% tashkil etadi.`, tag: "Prognoz", tagColor: "bg-blue-500/20 text-blue-300 border-blue-500/30", icon: TrendingUp },
                      { title: "Pedagogik Tavsiya (Zukko AI)", text: `Nutq rivojlanishi darajasi a'lo ko'rsatkichda ({kindergarten.schoolPreparationScore.speechDevelopment}%). Matematik fikrlashni yaxshilash uchun qo'shimcha mental arifmetika o'yinlarini o'tkazish tavsiya etiladi.`, tag: "Tavsiya", tagColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30", icon: CheckCircle }
                    ].map((insight, idx) => {
                      const Icon = insight.icon;
                      return (
                        <div key={idx} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex gap-3.5 items-start">
                          <div className="p-2 bg-white/10 rounded-xl shrink-0 text-white/80 mt-0.5 shadow-sm">
                            <Icon className="w-4.5 h-4.5" />
                          </div>
                          <div className="space-y-1 text-slate-200">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-xs font-black font-sans tracking-tight">{insight.title}</h4>
                              <span className={`py-0.5 px-2 rounded-md border text-[8.5px] font-mono font-bold uppercase tracking-wider ${insight.tagColor}`}>
                                {insight.tag}
                              </span>
                            </div>
                            <p className="text-[11.5px] text-slate-300 leading-relaxed font-sans">{insight.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* PDF/Excel/Word reports (col-span-2) */}
              <div className="lg:col-span-2 bg-white border border-slate-150 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                      19. BOG‘CHA HISOBOTLARINI EVALUATSIYA EXPORT QILISH
                    </h3>
                    <p className="text-[11px] text-slate-450 mt-1">Ushbu bog'cha bo'yicha to'liq ma'lumotlarni bir klikda PDF, Excel yoki Word hisobot shaklida yuklab oling.</p>
                  </div>

                  <div className="bg-slate-50 p-4 border border-slate-150 rounded-xl space-y-2 text-xs">
                    <p className="font-bold text-slate-800 uppercase font-mono text-[9.5px]">YUKLANADIGAN HIZMAT RO'YXATI (1-KIRT BO'YICHA):</p>
                    <ul className="space-y-1 text-slate-600 font-medium list-disc list-inside">
                      <li>To'liq bog'cha pasporti</li>
                      <li>Tarbiyalanuvchilar va guruhlar hisoboti</li>
                      <li>Pedagoglar ma'lumotnomasi va yutuqlar</li>
                      <li>Moddiy baza inventari va xavfsizlik indeksi</li>
                      <li>Kommunal holat bayonnomasi</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-2.5 pt-4">
                  <button
                    onClick={() => handleExport("pdf")}
                    type="button"
                    className="w-full py-3 px-4 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors font-sans"
                  >
                    <FileDown className="w-4 h-4" />
                    BOG'CHA PASPORTINI YUKLASH (PDF REJIMI)
                  </button>

                  <button
                    onClick={() => handleExport("excel")}
                    type="button"
                    className="w-full py-3 px-4 bg-emerald-605 hover:bg-emerald-700 text-slate-800 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors border border-emerald-205 font-sans bg-emerald-50"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                    TARBIYALANUVCHILARNI YUKLASH (EXCEL JADVAL)
                  </button>

                  <button
                    onClick={() => handleExport("word")}
                    type="button"
                    className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors font-sans"
                  >
                    <Download className="w-4 h-4" />
                    PEDAGOGLAR HISOBOTINI YUKLASH (WORD DOCX)
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
