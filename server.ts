import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Google GenAI to handle missing keys gracefully
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Health Check
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Server-side AI analysis for Sirdaryo Education Statistics
app.post("/api/gemini/analyze", async (req: Request, res: Response) => {
  const { blockData, blockType, districtName } = req.body;
  const ai = getGeminiClient();

  if (!ai) {
    // Elegant high-fidelity fallback when GEMINI_API_KEY is not defined
    // This allows the preview to still function as an outstanding live interactive dashboard
    console.log("GEMINI_API_KEY is not set. Generating high-fidelity mock AI response...");
    
    let simulatedResponse = "";
    if (blockType === "school") {
      simulatedResponse = `[
        {
          "type": "forecast",
          "title": "OTMga Kirish Bashorati",
          "targetUnit": "${blockData.name}",
          "text": "Academic ko'rsatkichlarga asoslanib, joriy o'quv yili bitiruvchilarining OTMga kirish darajasi taxminan ${Math.min(99, Math.round(blockData.academicStats.qualityRate * 0.9 + 20))}% ni tashkil etadi. Grant o'rinlari soni 5-10% ga ortishi kutilmoqda.",
          "confidence": 88,
          "value": "${Math.min(99, Math.round(blockData.academicStats.qualityRate * 0.9 + 20))}%"
        },
        {
          "type": "warning",
          "title": "Kadrlar Yetishmovchiligi Xavfi",
          "targetUnit": "${blockData.name}",
          "text": "Oliy toifali pedagoglar o'rtacha yoshi ortib bormoqda. Kelgusi 2 yilda ${blockData.retirementAgeCount || 2} nafar oliy toifali mutaxassis pensiya yoshiga yetadi. Yosh mutaxassislar integratsiyasini faollashtirish zarur.",
          "confidence": 92,
          "value": "2 Kadr"
        },
        {
          "type": "opportunity",
          "title": "IT To'garaklarining Yuqori Salohiyati",
          "targetUnit": "${blockData.name}",
          "text": "Kompyuter bilan ta'minlanganlik darajasi (${blockData.facilities.equippedRate}%) yaxshi bo'lgani sababli, IT to'garaklari ishtirokchilarini 'Bir million o'zbek dasturchilari' va AI tanlovlariga keng jalb etish tavsiya qilinadi.",
          "confidence": 95,
          "value": "+25% Ishtirok"
        },
        {
          "type": "success",
          "title": "Xavfsizlik va Davomat Bo'yicha Yuqori Indeks",
          "targetUnit": "${blockData.name}",
          "text": "Xavfsizlik indeksi (${blockData.security.securityIndex}%) va o'quvchilar dars qoldirish foizining nihoyatda pastligi (davomat ${blockData.academicStats.attendanceRate}%) o'quv-tarbiya jarayoni barqarorligini ko'rsatmoqda.",
          "confidence": 97,
          "value": "95+ ball"
        }
      ]`;
    } else {
      // District/Overall
      simulatedResponse = `[
        {
          "type": "forecast",
          "title": "Sirdaryo Viloyatida Raqamli Resurslar Talabi",
          "targetUnit": "${districtName || "Viloyat miqyosida"}",
          "text": "Maktablarda modernizatsiya tufayli kelgusi yilda axborot-kommunikatsiya jihozlariga ehtiyoj 12% ga pasayadi, lekin STEM laboratoriyalariga bo'lgan ehtiyoj 18% ga oshishi kutilmoqda.",
          "confidence": 85,
          "value": "+18% STEM"
        },
        {
          "type": "warning",
          "title": "Muammoli Muassasalar tahlili (Signalizatsiya)",
          "targetUnit": "${districtName || "Sirdaryo viloyati"}",
          "text": "Tumanlardagi maktablarda o'zlashtirish va sharoitlar muvozanati tahlili shuni ko'rsatmoqdaki, chekka hududlardagi jami 4 ta maktabda internet tezligi pastligi va isitish tizimi ta'mirtalabligi aniqlangan.",
          "confidence": 90,
          "value": "4 muassasa"
        },
        {
          "type": "opportunity",
          "title": "Xalqaro Pedagogik Sertifikatlar Trendi",
          "targetUnit": "${districtName || "Sirdaryo viloyati"}",
          "text": "IELTS va CEFR darajali pedagoglarni rag'batlantirish tizimi yo'lga qo'yilgach, xalqaro sertifikat egalari viloyat bo'yicha joriy choralda 15% ga o'sishi prognoz qilinmoqda.",
          "confidence": 92,
          "value": "+15% pedagog"
        },
        {
          "type": "success",
          "title": "Ta'lim Sifati Indeksi (TSI) O'sishi",
          "targetUnit": "${districtName || "Viloyat boshqarmasi"}",
          "text": "Sirdaryo viloyatining umumiy ta'lim sifati indeksi ushbu choralda 3.4 ballga ko'tarilib, respublikadagi joriy o'rnini mustahkamladi.",
          "confidence": 95,
          "value": "TSI 78.4"
        }
      ]`;
    }

    setTimeout(() => {
      res.json({
        analysis: JSON.parse(simulatedResponse),
        model: "offline-analyser",
        disclaimer: "Tizim demonstratsion tahlil rejimida ishlamoqda. Haqiqiy sun'iy intellekt tahlillari uchun Settings > Secrets qismida GEMINI_API_KEY ni faollashtiring."
      });
    }, 400); // simulation delay
    return;
  }

  try {
    const prompt = `Siz Sirdaryo viloyati yagona raqamli ta'lim boshqaruvi tizimi uchun sun'iy intellekt bo'yicha bosh tahlilchisiz.
Sizga taqdim etilayotgan ma'lumotlar turini inobatga olgan holda:
Ma'lumot turi: ${blockType}
Hudud/Muassasa nomi: ${districtName || (blockType === "school" ? blockData.name : "Viloyat miqyosida")}
Ma'lumotlar: 
${JSON.stringify(blockData, null, 2)}

Ushbu ma'lumotlarni tahlil qilib, quyidagi 4 ta yo'nalish bo'yicha tushunchalar kiritilgan JSON massivini hosil qiling:
1. "forecast" (Bashorat): Masalan, OTMga kirish, kadrlar ehtiyoji yoki qabul soni bashorati.
2. "warning" (Ogohlantirish/Muammo): Muammoli maktablarni aniqlash, ta'minot yoki toifa yetishmovchiligi.
3. "opportunity" (Imkoniyat/Tavsiyalar): Sifat indeksini yaxshilash yoki xalqaro sertifikat olishni ko'paytirish choralari.
4. "success" (Yutuqlar tahlili): Eng yaxshi va barqaror ko'rsatkichlar.

Rollektda yozuvlar aniq, professional tilda, Sirdaryo viloyati realligi, tumanlar (Guliston, Mirzaobod, Sirdaryo, Havas va h.k.) o'ziga xosligi va o'zbek tilida bo'lsin.
Qaytariladigan JSON aniq ushbu JSON schema bo'yicha formatsiyalangan massiv bo'lishi shart!`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Siz faqatgina berilgan schema bo'yicha sof JSON massiv javobini o'zbek tilida qaytaradigan professional tahlil datchigisiz. Hech qanday qo'shimcha tushunarsiz yozuvlar, kod bloklari (```json) yoki belgilar qo'shmang.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              type: {
                type: Type.STRING,
                description: "Massiv elementining turi: 'forecast', 'warning', 'opportunity' yoki 'success'."
              },
              title: {
                type: Type.STRING,
                description: "Tahlil sarlavhasi (uzunligi 3-6 so'z)."
              },
              targetUnit: {
                type: Type.STRING,
                description: "Tahlil yo'naltirilgan muassasa yoki tuman nomi."
              },
              text: {
                type: Type.STRING,
                description: "Batafsil tushuntirish matni (uzbek tilida, kamida 2-3 jumlada)."
              },
              confidence: {
                type: Type.NUMBER,
                description: "Tahlil ishonchlilik darajasi (foizda, 0 dan 100 gacha)."
              },
              value: {
                type: Type.STRING,
                description: "Maqsadli natija yoki qisqa qiymat (masalan: '95%', '+12% STEM', '4 muassasa', h.k.)."
              }
            },
            required: ["type", "title", "targetUnit", "text", "confidence", "value"]
          }
        }
      }
    });

    const textOutput = response.text || "[]";
    const parsedData = JSON.parse(textOutput.trim());
    res.json({
      analysis: parsedData,
      model: "gemini-3.5-flash",
      disclaimer: "Haqiqiy vaqt rejimida sun'iy intellekt tomonidan tahlil qilindi."
    });
  } catch (error: any) {
    console.error("Gemini API call failed:", error);
    res.status(500).json({ error: "Tahlil jarayonida xatolik yuz berdi", details: error.message });
  }
});

// Configure Vite or Static Assets based on environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
