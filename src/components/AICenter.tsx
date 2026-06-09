/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { AIRecommendation, SchoolPassport, DistrictMetric } from "../types";
import { 
  BrainCircuit, 
  Sparkles, 
  TrendingUp, 
  AlertOctagon, 
  Lightbulb, 
  FileCheck, 
  ArrowRight, 
  RefreshCw,
  Send,
  Loader2,
  Bot,
  User,
  Info
} from "lucide-react";
import { mockSchools, districtsData } from "../mockData";

interface AICenterProps {
  selectedSchool?: SchoolPassport | null;
  selectedDistrict?: DistrictMetric | null;
}

export default function AICenter({ selectedSchool, selectedDistrict }: AICenterProps) {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<AIRecommendation[]>([]);
  const [disclaimer, setDisclaimer] = useState("");
  const [modelName, setModelName] = useState("");
  const [targetType, setTargetType] = useState<"overall" | "school">("overall");
  const [selectedSchoolId, setSelectedSchoolId] = useState(selectedSchool?.id || mockSchools[0].id);
  const [selectedDistrictId, setSelectedDistrictId] = useState(selectedDistrict?.id || "guliston_shahar");

  // Chatbot states
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: "user" | "model"; text: string }[]>([
    {
      role: "model",
      text: "Salom! Men Sirdaryo viloyati ta'lim tizimi bo'yicha sun'iy intellekt maslahatchisiman. Tizim ko'rsatkichlari, tumanlardagi muammolar yoki kelgusi 5 yillik ta'lim prognozi bo'yicha meni savolga tutishingiz mumkin."
    }
  ]);
  const [chatLoading, setChatLoading] = useState(false);

  const fetchAIRecommendations = async () => {
    setLoading(true);
    try {
      let blockData: any = {};
      let blockType = "overall";
      let districtName = "Sirdaryo viloyati";

      if (targetType === "school") {
        const sch = mockSchools.find(s => s.id === selectedSchoolId) || mockSchools[0];
        blockData = sch;
        blockType = "school";
        districtName = sch.name;
      } else {
        const dist = districtsData.find(d => d.id === selectedDistrictId) || districtsData[0];
        blockData = dist;
        blockType = "district";
        districtName = dist.name;
      }

      let data: any = null;
      try {
        const response = await fetch("/api/gemini/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ blockData, blockType, districtName })
        });
        if (response.ok) {
          data = await response.json();
        }
      } catch (err) {
        console.warn("Server API fetch failed, switching to high-fidelity client-side fallback:", err);
      }

      if (data && data.analysis) {
        setInsights(data.analysis);
        setDisclaimer(data.disclaimer);
        setModelName(data.model);
      } else {
        // High-fidelity client fallback for static-only hosting deployments e.g., Netlify
        let fallbackInsights = [];
        if (blockType === "school") {
          fallbackInsights = [
            {
              type: "forecast",
              title: "OTMga Kirish Bashorati",
              targetUnit: districtName,
              text: `Mavjud akademik ko'rsatkichlar va bitiruvchilar natijalariga asoslanib, joriy o'quv yili yakuni bilan OTMga kirish darajasi taxminan ${Math.min(99, Math.round((blockData.academicStats?.qualityRate || 60) * 0.9 + 20))}% bo'lishi bashorat qilinmoqda.`,
              confidence: 88,
              value: `${Math.min(99, Math.round((blockData.academicStats?.qualityRate || 60) * 0.9 + 20))}%`
            },
            {
              type: "warning",
              title: "Pedagog Kadrlar Nisbati",
              targetUnit: districtName,
              text: "Muassasada oliy ma'lumotli va oliy toifali ustozlarning o'rtacha yoshi ortib bormoqda. Kelgusi o'quv yillarida yosh mutaxassislarni integratsiya qilish va mentorlik silsilasini yaratish tavsiya etiladi.",
              confidence: 90,
              value: "Faol kadrlar"
            },
            {
              type: "opportunity",
              title: "Raqamli Resurslardan Foydalanish",
              targetUnit: districtName,
              text: `Kompyuterlar bilan ta'minlanganlik darajasi (${blockData.facilities?.equippedRate || 85}%) yaxshi bo'lganligi bois, darsdan tashqari bepul dasturlash to'garaklarini rivojlantirish uchun to'liq imkoniyat mavjud.`,
              confidence: 94,
              value: "+20% IT"
            },
            {
              type: "success",
              title: "Xavfsizlik va Tartib-intizom",
              targetUnit: districtName,
              text: `Muassasada xavfsizlik va ichki tartib-qoidalar mukammal yo'lga qo'yilgan (xavfsizlik ko'rsatkichi ${blockData.security?.securityIndex || 95}%). O'quvchilarning dars qoldirish ko'rsatkichlari juda past.`,
              confidence: 98,
              value: "A'lo"
            }
          ];
        } else {
          fallbackInsights = [
            {
              type: "forecast",
              title: "Viloyatda Raqamli Salohiyat Yuksalishi",
              targetUnit: districtName || "Sirdaryo viloyati",
              text: "Kelgusi 3 yilda viloyat bo'yicha maktablarni yuqori tezlikdagi optik tolali internet bilan ta'minlash 100% ga yetkaziladi, bu esa darslar interaktivligini sezilarli darajada oshiradi.",
              confidence: 89,
              value: "+15% tezlik"
            },
            {
              type: "warning",
              title: "Hududiy Mutanosiblik Tahlili",
              targetUnit: districtName || "Sirdaryo viloyati",
              text: "Tumanlar o'rtasida ta'lim sifati farqini kamaytirish, chekka qishloqlardagi maktablarga oliy toifali mutaxassislarni jalb etish bo'yicha maqsadli grant dasturlarini joriy etish tavsiya qilinadi.",
              confidence: 91,
              value: "Tahlil zarur"
            },
            {
              type: "opportunity",
              title: "Xalqaro Tillarni O'qitish Trendi",
              targetUnit: districtName || "Sirdaryo viloyati",
              text: "Pedagoglarning xalqaro va milliy sertifikat (IELTS, CEFR, Milliy sertifikat) olish darajasi jadallashmoqda. Tumanlarda metodik markazlar sonini ko'paytirish imkoniyatlari mavjud.",
              confidence: 93,
              value: "+25% pedagog"
            },
            {
              type: "success",
              title: "Umumiy Ta'lim Sifati Indeksi",
              targetUnit: districtName || "Sirdaryo viloyati",
              text: "Sirdaryo viloyatining o'rtacha ta'lim sifati indeksi barqaror o'sib, ushbu chorakda eng yaxshi ko'rsatkichlardan biriga ega ekanligi qayd etilgan.",
              confidence: 95,
              value: "TSI 78.4"
            }
          ];
        }
        setInsights(fallbackInsights);
        setDisclaimer("Tizim demonstratsion tahlil rejimida ishlamoqda (API cheklovi sababli offline rejim yoqildi).");
        setModelName("offline-analyser");
      }
    } catch (err) {
      console.error("AI call failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAIRecommendations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetType, selectedSchoolId, selectedDistrictId]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMessage = chatInput;
    setChatHistory(prev => [...prev, { role: "user", text: userMessage }]);
    setChatInput("");
    setChatLoading(true);

    try {
      const contextPrompt = `Savol egasi Sirdaryo viloyati ta'lim boshqarmasi mas'uli. 
Sizda quyidagi ma'lumotlar bor:
- Maktablar soni: 260 ta jami
- Sirdaryo tumanlari 12 ta. Guliston shahri TSI bo'yicha yetakchi (82.4 ball), Sardoba eng quyi (65.2 ball).
Savol: "${userMessage}"
Savolga o'zbek tilida, qisqa va professional, amaliy tavsiyalar bilan, o'quv sifati ko'rsatkichlariga tayanib tahliliy javob bering.`;

      let data: any = null;
      try {
        const response = await fetch("/api/gemini/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            blockType: "chat_question",
            blockData: { question: contextPrompt },
            districtName: "Viloyat miqyosida"
          })
        });
        if (response.ok) {
          data = await response.json();
        }
      } catch (err) {
        console.warn("Server chatbot fetch failed, using smart offline fallback response generator:", err);
      }
      
      if (data && data.analysis && data.analysis.length > 0) {
        const responseText = data.analysis.map((item: any) => `**${item.title}**: ${item.text} (*Kutilayotgan qiymat: ${item.value}*)`).join("\n\n");
        setChatHistory(prev => [...prev, { role: "model", text: responseText }]);
      } else {
        // High-fidelity client keyword fallback
        const msgLower = userMessage.toLowerCase();
        let fallbackReply = "";

        if (msgLower.includes("maktab") || msgLower.includes("school")) {
          fallbackReply = `**Tizim Tahlili (Kadrlar Salohiyati)**: Sirdaryo viloyatidagi 260 tadan ortiq maktablarda raqamlashuv va islohotlar keng qamrovda olib borilmoqda. Guliston shahridagi IDUMlar ta'lim sifati TSI darajasi bo'yicha eng yuqori reytingga ega. 
          
**Tavsiya**: Tuman markazlaridagi malakali pedagoglarni chekka hududlarga dars soatlarini oshirish yoki maxsus bonuslar orqali jalb etish lozim. (*Ishonchlilik darajasi: 95%*)`;
        } else if (msgLower.includes("bogcha") || msgLower.includes("bog'cha") || msgLower.includes("maktabgacha") || msgLower.includes("dmtt")) {
          fallbackReply = `**Maktabgacha Ta'lim Tahlili**: Maktabgacha ta'lim muassasalarining (DMTT) qamrovi oxirgi 3 yilda 38% dan 78% ga yetdi. Biroq, chekka hududlarda nodavlat DMTTlarni faollashtirish zaruriyati saklanmoqda.
          
**Tavsiya**: "Zukko Bolajon" va davlat-xususiy sheriklik tizimini tumanlar kesimida kengaytirish lozim. (*Ishonchlilik darajasi: 92%*)`;
        } else if (msgLower.includes("muammo") || msgLower.includes("kamchilik") || msgLower.includes("past")) {
          fallbackReply = `**Muammolar Xaritasi tahlili**: Tahlilimizga ko'ra, eng yirik muammo — bu chekka hududlardagi maktablarda internet tezligining pastligi va STEM laboratoriya jihozlarining muvozanatlashmaganligidir.
          
**Tavsiya**: Viloyat bo'yicha jami tushgan barcha ehtiyoj arizalirining 85% i drajvelash rejasi doirasida joriy chorakda moliyalashtirilishi kutilmoqda. (*Ishonchlilik darajasi: 89%*)`;
        } else if (msgLower.includes("sport") || msgLower.includes("musiqa") || msgLower.includes("sharoit") || msgLower.includes("kaloriya")) {
          fallbackReply = `**Infratuzilma & Sharoitlar Monitoringi**: DMTTlarda kunlik taomnomalarni raqamli monitoring qilish platformasi yo'lga qo'yilishi natijasida sanitariya va xavfsizlik ko'rsatkichi 96.5% gacha yaxshilandi.
          
**Tavsiya**: Har bir tumandagi sport majmualarini maktab darslaridan tashqari to'garaklar uchun bepul ochiq qilish tavsiya etiladi. (*Ishonchlilik darajasi: 96%*)`;
        } else {
          fallbackReply = `**Sirdaryo Raqamli Portali AI**: Hurmatli Boshkarma mas'uli, Sirdaryo viloyatining 12 ta tumani va barcha maktablari bo'yicha strategik tahlilimiz shuni ko'rsatadiki, sifat ko'rsatkichlarini yanada yaxshilash uchun barcha muassasalar pasporti muvaffaqiyatli raqamlashtirildi. 
          
Iltimos, dars va tarbiya jarayoni, OTMga kirish progtozlari yoki moddiy-texnik ta'minot bo'yicha aniqroq so'rov bering, batfsil tahlil taqdim etamiz. (*Ishonchlilik darajasi: 90%*)`;
        }
        setChatHistory(prev => [...prev, { role: "model", text: fallbackReply }]);
      }
    } catch (err) {
      console.error("Chat error:", err);
      setChatHistory(prev => [...prev, { role: "model", text: "Vazirlik tahliliy serveri bilan aloqa uzildi. Iltimos keyinroq urinib ko'ring." }]);
    } finally {
      setChatLoading(false);
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "forecast": return <TrendingUp className="w-5 h-5 text-indigo-600 animate-pulse" />;
      case "warning": return <AlertOctagon className="w-5 h-5 text-rose-600" />;
      case "opportunity": return <Lightbulb className="w-5 h-5 text-amber-600" />;
      default: return <FileCheck className="w-5 h-5 text-emerald-605" />;
    }
  };

  const getInsightStyles = (type: string) => {
    switch (type) {
      case "forecast": return "bg-indigo-50 border-indigo-200 text-indigo-950 hover:shadow-md";
      case "warning": return "bg-rose-50 border-rose-200 text-rose-950 hover:shadow-md";
      case "opportunity": return "bg-amber-50 border-amber-205 text-amber-950 hover:shadow-md";
      default: return "bg-emerald-50 border-emerald-200 text-emerald-950 hover:shadow-md";
    }
  };

  return (
    <div id="ai-center-tab" className="space-y-6">
      
      {/* Dynamic Header */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-100 text-purple-700 rounded-xl border border-purple-200 animate-pulse">
            <BrainCircuit className="w-8 h-8" />
          </div>
          <div>
            <span className="text-[10px] font-mono bg-purple-50 text-purple-700 font-bold py-0.5 px-2.5 rounded-full border border-purple-200 uppercase">
              Sun'iy Intellekt Pro-Monitor
            </span>
            <h2 className="text-2xl font-bold font-sans text-slate-900 mt-1">
              Sun’iy Intellekt Analitika Markazi
            </h2>
          </div>
        </div>
        
        {/* Toggle query context */}
        <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200 self-stretch md:self-auto">
          <button
            onClick={() => setTargetType("overall")}
            className={`flex-1 md:flex-none px-4 py-2 text-xs font-bold rounded-md font-sans transition-all cursor-pointer ${
              targetType === "overall" ? "bg-purple-650 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            HUDUD TAHLILI
          </button>
          <button
            onClick={() => setTargetType("school")}
            className={`flex-1 md:flex-none px-4 py-2 text-xs font-bold rounded-md font-sans transition-all cursor-pointer ${
              targetType === "school" ? "bg-purple-650 text-white shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            MAKTAB TAHLILI
          </button>
        </div>
      </div>

      {/* Target Unit Pickers */}
      <div className="bg-slate-100 border border-slate-200 p-4 rounded-xl flex flex-wrap gap-4 items-center shadow-inner">
        <span className="text-xs text-slate-500 font-bold font-mono">TAHLILNING ASOSIY MANBASI:</span>
        
        {targetType === "school" ? (
          <select
            id="ai-school-selector"
            value={selectedSchoolId}
            onChange={(e) => setSelectedSchoolId(e.target.value)}
            className="bg-white border border-slate-200 text-slate-800 text-xs py-2 px-3 rounded-lg font-bold focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer shadow-sm"
          >
            {mockSchools.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        ) : (
          <select
            id="ai-district-selector"
            value={selectedDistrictId}
            onChange={(e) => setSelectedDistrictId(e.target.value)}
            className="bg-white border border-slate-200 text-slate-800 text-xs py-2 px-3 rounded-lg font-bold focus:outline-none focus:ring-1 focus:ring-purple-500 cursor-pointer shadow-sm"
          >
            {districtsData.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        )}

        <button
          onClick={fetchAIRecommendations}
          disabled={loading}
          className="ml-auto py-2 px-4 bg-white hover:bg-slate-5 border border-slate-200 text-slate-800 rounded-lg text-xs font-mono font-bold flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <RefreshCw className={`w-4 h-4 text-purple-600 ${loading ? "animate-spin" : ""}`} />
          YANGILASH
        </button>
      </div>

      {/* Main Insights Board */}
      {loading ? (
        <div id="ai-loading-box" className="bg-white p-16 rounded-2xl border border-slate-200 text-center flex flex-col items-center justify-center gap-4 shadow-sm">
          <Loader2 className="w-12 h-12 text-purple-600 animate-spin" />
          <h3 className="text-lg font-bold text-slate-800">Sun'iy Intellekt ma'lumotlarni tahlil qilmoqda...</h3>
          <p className="text-xs text-slate-500 max-w-md font-medium">
            IELTS pedagoglar, moddiy baza ta'minoti va xalqaro olimpiada yutuqlari monitoringi asosida algoritmik tahlillar amalga oshirilmoqda.
          </p>
        </div>
      ) : (
        <div id="ai-results-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.map((insight, index) => (
            <div
              key={index}
              className={`p-5 rounded-xl border transition-all hover:shadow-md flex flex-col justify-between group shadow-sm ${getInsightStyles(insight.type)}`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-black/5 pb-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    {getInsightIcon(insight.type)}
                    <span className="font-extrabold text-sm tracking-wide text-slate-900">{insight.title}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-70 font-mono">
                    {insight.type === "forecast" ? "PROGNOZ" : insight.type === "warning" ? "XAVF" : insight.type === "opportunity" ? "TAVSIYA" : "YUTUQ"}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-705 mt-1 font-semibold">
                  {insight.text}
                </p>
              </div>
              
              <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-semibold font-mono">Ob'ekt: {insight.targetUnit.split(" ").slice(0, 3).join(" ")}</span>
                <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-900 bg-white/60 py-1.5 px-3 rounded-lg border border-slate-200 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                  <span>{insight.value}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Model info banner */}
      {disclaimer && (
        <div id="ai-disclaimer-box" className="p-3.5 bg-purple-50 border border-purple-200 rounded-xl flex items-start gap-2.5 text-xs text-purple-950 font-medium">
          <Info className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-extrabold">Sun'iy Intellekt model:</span> {modelName}. {disclaimer}
          </div>
        </div>
      )}

      {/* Embedded conversational AI block */}
      <div id="ai-chatbot-interface" className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-3">
          <Bot className="w-6 h-6 text-purple-605 animate-pulse" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">AI Boshqaruv Maslahatchisi (Interaktiv)</h3>
            <p className="text-[10px] text-slate-500 uppercase font-mono">Har qanday savolga tezkor javob oling</p>
          </div>
        </div>

        {/* Conversation flow */}
        <div className="p-4 h-[240px] overflow-y-auto space-y-4 bg-slate-50/50">
          {chatHistory.map((item, idx) => (
            <div key={idx} className={`flex gap-3 max-w-[85%] ${item.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}>
              <div className={`p-2.5 rounded-xl text-xs leading-relaxed font-semibold shadow-sm ${
                item.role === "user" 
                  ? "bg-purple-600 text-white rounded-br-none" 
                  : "bg-white text-slate-800 rounded-bl-none border border-slate-200"
              }`}>
                {item.text}
              </div>
              <div className="shrink-0 mt-1 w-6 h-6">
                {item.role === "user" ? (
                  <div className="p-1 bg-slate-200 rounded-full text-slate-600 flex items-center justify-center">
                    <User className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <div className="p-1 bg-purple-100 rounded-full text-purple-600 border border-purple-200 flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            </div>
          ))}
          {chatLoading && (
            <div className="flex gap-3 max-w-[80%] animate-pulse">
              <div className="p-1 bg-purple-100 rounded-full text-purple-600 border border-purple-200 shrink-0 self-start">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="p-3 bg-white text-slate-500 text-xs italic rounded-xl rounded-bl-none border border-slate-200 flex items-center gap-2 font-semibold shadow-sm">
                <Loader2 className="w-4 h-4 text-purple-600 animate-spin" />
                Maslahat shakllantirilmoqda...
              </div>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSendMessage} className="p-3 bg-slate-100 border-t border-slate-200 flex gap-2">
          <input
            type="text"
            id="chat-query-input"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            disabled={chatLoading}
            placeholder="Masalan: Sayxunoboddagi maktablar sertifikatli pedagog ulushini qanday oshirsa bo'ladi?"
            className="flex-1 bg-white border border-slate-200 rounded-lg py-2 px-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-500 font-medium"
          />
          <button
            type="submit"
            id="chat-send-btn"
            disabled={chatLoading || !chatInput.trim()}
            className="p-2 py-2 px-4 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all active:scale-[0.98]"
          >
            <Send className="w-3.5 h-3.5" />
            SAVOL
          </button>
        </form>
      </div>

    </div>
  );
}
