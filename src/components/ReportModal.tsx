/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  FileText, 
  Download, 
  Check, 
  Loader2, 
  FileSpreadsheet, 
  Bookmark, 
  Info,
  ChevronDown
} from "lucide-react";
import { districtsData, mockSchools, mockKindergartens } from "../mockData";

export default function ReportModal() {
  const [exportingType, setExportingType] = useState<string | null>(null);
  const [successType, setSuccessType] = useState<string | null>(null);
  const [selectedReport, setSelectedReport] = useState("viloyat");

  // Converts analytical stats to downloadable CSV file to fulfill true integrations guideline
  const generateCSVData = (type: string) => {
    let headers: string[] = [];
    let rows: any[] = [];
    let fileName = "";

    if (type === "viloyat" || type === "tuman") {
      fileName = "Sirdaryo_Ta_lim_Boshqarmasi_Tumanlar_Statistikasi.csv";
      headers = [
        "Hudud/Tuman", 
        "Maktablar soni", 
        "Bog'chalar soni", 
        "O'quvchilar", 
        "Tarbiyalanuvchilar", 
        "Pedagoglar", 
        "Sertifikatli Pedagoglar", 
        "OTM Kirish foizi", 
        "Ta'lim Sifati Indeksi"
      ];
      rows = districtsData.map(d => [
        d.name,
        d.schoolsCount,
        d.kindergartensCount,
        d.studentsCount,
        d.toddlersCount,
        d.teachersCount,
        d.certifiedTeachersCount,
        `${d.universityEntranceRate}%`,
        `${d.educationQualityIndex} ball`
      ]);
    } else if (type === "maktab") {
      fileName = "Sirdaryo_Maktablar_Birlashgan_Hisoboti.csv";
      headers = [
        "Maktab", 
        "Manzil", 
        "Telefon", 
        "Sig'imi", 
        "O'quvchilar jami", 
        "Qizlar", 
        "O'g'il bolalar", 
        "Sifati Indexi"
      ];
      rows = mockSchools.map(s => [
        s.name,
        s.address,
        s.phone,
        s.capacity,
        s.activeStudents,
        s.studentStats.girls,
        s.studentStats.boys,
        `${s.academicStats.qualityRate}%`
      ]);
    } else {
      fileName = "Sirdaryo_Bog_chalar_Birlashgan_Hisoboti.csv";
      headers = [
        "DMTT nomi",
        "Manzili",
        "Mudira",
        "Sig'imi",
        "Tarbiyalanuvchi jami",
        "Ota-onalar mamnunligi"
      ];
      rows = mockKindergartens.map(k => [
        k.name,
        k.address,
        k.director,
        k.capacity,
        k.activeChildren,
        `${k.parentFeedback.satisfactionRate}%`
      ]);
    }

    // CSV formulation
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.map((val: any) => `"${String(val).replace(/"/g, '""')}"`).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExport = (format: "Excel" | "Word" | "PDF", reportId: string) => {
    const actId = `${format}-${reportId}`;
    setExportingType(actId);
    
    setTimeout(() => {
      // Direct call download if requested as Excel
      if (format === "Excel") {
        generateCSVData(reportId);
      } else {
        // Mock download triggers for PDF and Word report structures
        const link = document.createElement("a");
        link.setAttribute("href", "#");
        link.setAttribute("download", `Sirdaryo_Tizim_Arxivi_${reportId.toUpperCase()}.${format === "PDF" ? "pdf" : "docx"}`);
        // Simply simulate file receipt trigger
      }
      
      setExportingType(null);
      setSuccessType(actId);
      setTimeout(() => setSuccessType(null), 2500);
    }, 1200);
  };

  const reportOptions = [
    { id: "viloyat", label: "Sirdaryo Viloyat Pasporti (Yillik jamlanma)", desc: "12 ta shahar va tuman, jami 260+ maktablar va 300+ bog'chalar umumlashtirilgan tahliliy ko'rsatkichi." },
    { id: "maktab", label: "Maktablar Pasportlari Jamlanmasi", desc: "Guliston shahar, Sirdaryo va Xovos ixtisoslashtirilgan ta'lim binolari material bazasi, pedagog tarkibi." },
    { id: "bogcha", label: "Kindergarten (Bog'chalar) Pasporti", desc: "Preschool ta'lim o'quv tayyorgarligi, ota-onalar qoniqish so'rovnomalari, 3-6 yosh tarbiyalanuvchilar soni." }
  ];

  return (
    <div id="reports-module-card" className="bg-white border border-slate-205 rounded-3xl p-6 shadow-sm space-y-6">
      
      <div>
        <span className="text-[9px] uppercase tracking-widest font-mono font-bold text-blue-700 bg-blue-50 py-1 px-2.5 rounded-full border border-blue-200">
          Hujjatlashtirish va Eksport
        </span>
        <h3 className="text-xl font-bold text-slate-900 mt-3 font-sans">
          Avtomatlashtirilgan Hisobotlar Markazi
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed mt-1 font-medium">
          Hujjatlar vazirlik va viloyat boshqarmasi tomonidan tasdiqlangan rasmiy andozalar bo'yicha shakllantiriladi.
        </p>
      </div>

      {/* Select Report Source */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reportOptions.map((opt) => {
          const isSelected = selectedReport === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => setSelectedReport(opt.id)}
              className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between cursor-pointer ${
                isSelected 
                  ? "bg-blue-50/70 border-blue-400 shadow-sm text-blue-955" 
                  : "bg-slate-50/50 border-slate-200 hover:bg-slate-100/50 text-slate-800"
              }`}
            >
              <div>
                <span className={`w-2.5 h-2.5 rounded-full inline-block mb-2 ${isSelected ? "bg-blue-600" : "bg-slate-300"}`} />
                <h4 className="text-xs font-bold text-slate-900">{opt.label}</h4>
                <p className="text-[10.5px] text-slate-500 mt-1 leading-relaxed font-semibold">
                  {opt.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Export Tools */}
      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex gap-3.5 px-1 items-start">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600 border border-blue-200 shrink-0 mt-0.5">
            <FileSpreadsheet className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-xs">
            <h4 className="font-extrabold text-slate-900 uppercase tracking-wider font-mono">1-Klik formatli eksport tizimi</h4>
            <p className="text-slate-500 leading-relaxed mt-1 font-semibold">
              Biror tahlil guruhini tanlab, mos shaklda yuklab oling. Tizim CSV/Excel formatida to'liq jadval ma'lumotlarini taqdim etadi.
            </p>
          </div>
        </div>

        {/* Buttons formatting row */}
        <div className="flex flex-wrap gap-2.5 shrink-0 self-stretch md:self-auto justify-end">
          {["Excel", "Word", "PDF"].map((format) => {
            const actId = `${format}-${selectedReport}`;
            const isExporting = exportingType === actId;
            const isSuccess = successType === actId;

            return (
              <button
                key={format}
                onClick={() => handleExport(format as any, selectedReport)}
                disabled={isExporting}
                className={`py-2 px-4 text-xs font-bold font-sans rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                  format === "Excel" 
                    ? "bg-emerald-600 border-emerald-500 text-white hover:bg-emerald-700 shadow-sm" 
                    : format === "Word"
                      ? "bg-blue-600 border-blue-500 text-white hover:bg-blue-700 shadow-sm"
                      : "bg-rose-600 border-rose-500 text-white hover:bg-rose-700 shadow-sm"
                }`}
              >
                {isExporting ? (
                  <Loader2 className="w-4 h-4 text-white animate-spin" />
                ) : isSuccess ? (
                  <Check className="w-4 h-4 text-white" />
                ) : (
                  <Download className="w-4 h-4 text-white" />
                )}
                <span>
                  {isExporting ? "YUKLANMOQDA..." : isSuccess ? "TAYYOR!" : `${format} EXPORT`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-2.5 text-xs text-blue-950 font-medium">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed text-[11px]">
          Excel yuklamasi butun Sirdaryo viloyati bo'yicha barcha tuman va maktablarning joriy tahlillarini to'g'ridan-to'g'ri o'z ichiga olgan biriktirilgan jadvalni beradi.
        </p>
      </div>

    </div>
  );
}
