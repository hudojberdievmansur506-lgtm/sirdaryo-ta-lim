import { DistrictMetric, SchoolPassport, KindergartenPassport, GISMarker, Teacher } from "./types";

export const districtsData: DistrictMetric[] = [
  {
    id: "guliston_shahar",
    name: "Guliston shahri",
    schoolsCount: 32,
    kindergartensCount: 45,
    studentsCount: 28400,
    toddlersCount: 8900,
    teachersCount: 1950,
    leadersCount: 128,
    universityEntranceRate: 46.5,
    olympiadWinners: 85,
    sportWinners: 142,
    certifiedTeachersCount: 612,
    educationQualityIndex: 82.4,
    rating: 1
  },
  {
    id: "shirin_shahar",
    name: "Shirin shahri",
    schoolsCount: 8,
    kindergartensCount: 12,
    studentsCount: 7200,
    toddlersCount: 2100,
    teachersCount: 520,
    leadersCount: 32,
    universityEntranceRate: 42.1,
    olympiadWinners: 22,
    sportWinners: 35,
    certifiedTeachersCount: 145,
    educationQualityIndex: 78.5,
    rating: 4
  },
  {
    id: "yangiyer_shahar",
    name: "Yangiyer shahri",
    schoolsCount: 12,
    kindergartensCount: 18,
    studentsCount: 11400,
    toddlersCount: 3600,
    teachersCount: 820,
    leadersCount: 48,
    universityEntranceRate: 45.0,
    olympiadWinners: 41,
    sportWinners: 68,
    certifiedTeachersCount: 224,
    educationQualityIndex: 79.8,
    rating: 2
  },
  {
    id: "baxt_shahar",
    name: "Baxt shahri",
    schoolsCount: 6,
    kindergartensCount: 8,
    studentsCount: 4800,
    toddlersCount: 1600,
    teachersCount: 340,
    leadersCount: 24,
    universityEntranceRate: 38.6,
    olympiadWinners: 12,
    sportWinners: 28,
    certifiedTeachersCount: 82,
    educationQualityIndex: 70.2,
    rating: 10
  },
  {
    id: "guliston_tuman",
    name: "Guliston tumani",
    schoolsCount: 28,
    kindergartensCount: 34,
    studentsCount: 22600,
    toddlersCount: 6200,
    teachersCount: 1540,
    leadersCount: 112,
    universityEntranceRate: 36.8,
    olympiadWinners: 34,
    sportWinners: 115,
    certifiedTeachersCount: 310,
    educationQualityIndex: 72.1,
    rating: 7
  },
  {
    id: "boyovut_tuman",
    name: "Boyovut tumani",
    schoolsCount: 38,
    kindergartensCount: 42,
    studentsCount: 31200,
    toddlersCount: 8400,
    teachersCount: 2180,
    leadersCount: 152,
    universityEntranceRate: 39.4,
    olympiadWinners: 45,
    sportWinners: 148,
    certifiedTeachersCount: 420,
    educationQualityIndex: 76.3,
    rating: 5
  },
  {
    id: "oqoltin_tuman",
    name: "Oqoltin tumani",
    schoolsCount: 18,
    kindergartensCount: 20,
    studentsCount: 14500,
    toddlersCount: 3900,
    teachersCount: 980,
    leadersCount: 72,
    universityEntranceRate: 34.2,
    olympiadWinners: 18,
    sportWinners: 54,
    certifiedTeachersCount: 178,
    educationQualityIndex: 68.4,
    rating: 11
  },
  {
    id: "mirzaobod_tuman",
    name: "Mirzaobod tumani",
    schoolsCount: 22,
    kindergartensCount: 24,
    studentsCount: 16800,
    toddlersCount: 4800,
    teachersCount: 1140,
    leadersCount: 88,
    universityEntranceRate: 41.2,
    olympiadWinners: 38,
    sportWinners: 72,
    certifiedTeachersCount: 260,
    educationQualityIndex: 77.1,
    rating: 3
  },
  {
    id: "sardoba_tuman",
    name: "Sardoba tumani",
    schoolsCount: 16,
    kindergartensCount: 18,
    studentsCount: 11900,
    toddlersCount: 3200,
    teachersCount: 810,
    leadersCount: 64,
    universityEntranceRate: 33.1,
    olympiadWinners: 11,
    sportWinners: 44,
    certifiedTeachersCount: 132,
    educationQualityIndex: 65.2,
    rating: 12
  },
  {
    id: "sayxunobod_tuman",
    name: "Sayxunobod tumani",
    schoolsCount: 24,
    kindergartensCount: 28,
    studentsCount: 19800,
    toddlersCount: 5400,
    teachersCount: 1310,
    leadersCount: 96,
    universityEntranceRate: 37.5,
    olympiadWinners: 28,
    sportWinners: 92,
    certifiedTeachersCount: 228,
    educationQualityIndex: 73.0,
    rating: 6
  },
  {
    id: "sirdaryo_tuman",
    name: "Sirdaryo tumani",
    schoolsCount: 30,
    kindergartensCount: 36,
    studentsCount: 24800,
    toddlersCount: 7100,
    teachersCount: 1680,
    leadersCount: 120,
    universityEntranceRate: 39.0,
    olympiadWinners: 42,
    sportWinners: 110,
    certifiedTeachersCount: 345,
    educationQualityIndex: 74.8,
    rating: 8
  },
  {
    id: "xovos_tuman",
    name: "Xovos tumani",
    schoolsCount: 26,
    kindergartensCount: 22,
    studentsCount: 18400,
    toddlersCount: 4600,
    teachersCount: 1260,
    leadersCount: 104,
    universityEntranceRate: 35.6,
    olympiadWinners: 20,
    sportWinners: 76,
    certifiedTeachersCount: 198,
    educationQualityIndex: 70.9,
    rating: 9
  }
];

export const mockTeachers: () => Teacher[] = () => [
  {
    id: "teacher_1",
    fullName: "Ismoilova Nigora Rustamovna",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    birthDate: "1982-11-14",
    specialty: "Matematika va informatika",
    experienceYear: 18,
    pedagogicalExperienceYear: 18,
    category: "Oliy",
    attestationScore: 92,
    nextAttestationDate: "2027-04-10",
    awards: ["Xalq ta'limi a'lochisi", "Yilning eng yaxshi matematika o'qituvchisi (2024)"],
    certifications: ["IELTS 7.5", "CEFR C1", "Google Certified Educator Level 2"],
    scientificPublications: {
      articles: 6,
      monographs: 1,
      guides: 2,
      patents: 0
    },
    salary: 4800000,
    lastTrainingDate: "2025-02-15",
    trainingCourseName: "Interaktiv ta'lim texnologiyalari va dasturlash asoslari"
  },
  {
    id: "teacher_2",
    fullName: "Abdukarimov Bobur Shokirovich",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150",
    birthDate: "1990-05-22",
    specialty: "Informatika va axborot texnologiyalari",
    experienceYear: 9,
    pedagogicalExperienceYear: 8,
    category: "Birinchi",
    attestationScore: 84,
    nextAttestationDate: "2028-10-12",
    awards: ["Vazirlik faxriy yorlig'i"],
    certifications: ["ICDL Professional", "Cisco CCNA", "Python Core Specialist"],
    scientificPublications: {
      articles: 4,
      monographs: 0,
      guides: 1,
      patents: 1
    },
    salary: 4100000,
    lastTrainingDate: "2024-11-05",
    trainingCourseName: "Sun'iy intellekt va neyrotarmoqlar darslarida AI qo'llash"
  },
  {
    id: "teacher_3",
    fullName: "Karimova Gulchehra Asqarovna",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
    birthDate: "1975-02-03",
    specialty: "Ingliz tili",
    experienceYear: 26,
    pedagogicalExperienceYear: 25,
    category: "Oliy",
    attestationScore: 95,
    nextAttestationDate: "2026-12-01",
    awards: ["Davlat mukofoti - 'Shuhrat' medali (2023)"],
    certifications: ["IELTS 8.0", "TESOL Core Certificate", "CEFR C1", "British Council Mentor"],
    scientificPublications: {
      articles: 12,
      monographs: 2,
      guides: 4,
      patents: 0
    },
    salary: 5800000,
    lastTrainingDate: "2024-06-20",
    trainingCourseName: "Xorijiy tillarni o'qitishning zamonaviy yondashuvlari"
  },
  {
    id: "teacher_4",
    fullName: "Saparov Elyor O'ktamovich",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    birthDate: "1996-03-18",
    specialty: "Kimyo va Biologiya",
    experienceYear: 4,
    pedagogicalExperienceYear: 4,
    category: "Mutaxassis",
    attestationScore: 78,
    nextAttestationDate: "2029-05-14",
    awards: ["Viloyat hokimi tashakkurnomasi"],
    certifications: ["CEFR B2", "Google Workspace Certification"],
    scientificPublications: {
      articles: 2,
      monographs: 0,
      guides: 0,
      patents: 0
    },
    salary: 3200000,
    lastTrainingDate: "2025-03-10",
    trainingCourseName: "Kimyoviy amaliy laboratoriyalar tashkil etish"
  }
];

export const mockSchools: SchoolPassport[] = [
  {
    id: "school-1",
    number: "1",
    name: "Guliston shahar 1-sonli Davlat Ixtisoslashtirilgan Maktabi (IDUM)",
    districtId: "guliston_shahar",
    address: "Guliston shahri, O'zbekiston shoh ko'chasi, 45-uy",
    phone: "+998 67 225-10-20",
    email: "guliston_idum1@xtb.uz",
    website: "https://1idum-guliston.uz",
    latitude: 40.4897,
    longitude: 68.7845,
    establishedYear: 1994,
    capacity: 1200,
    activeStudents: 1142,
    
    leaders: {
      director: {
        role: "Maktab Direktori",
        fullName: "Yusupov Akrom Alisherovich",
        photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150",
        education: "Oliy (Magistr, TDPU Matematika)",
        specialty: "Matematika fanlari nomzodi (PhD)",
        experienceYear: 22,
        phone: "+998 90 304-45-56",
        email: "yusupov.akrom@mail.ru",
        receptionHours: "Dushanba-Chorshanba: 09:00 - 12:00"
      },
      studyDeputy: {
        role: "O'quv ishlari bo'yicha direktor o'rinbosari",
        fullName: "Nazarova Shahnoza To'lqinovna",
        photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
        education: "Oliy (TDPU Rus tili va adabiyoti)",
        specialty: "Ona tili va adabiyot filologi",
        experienceYear: 15,
        phone: "+998 93 456-11-22",
        email: "shahnoza.nazarova@inbox.uz",
        receptionHours: "Dushanba-Juma: 14:00 - 17:00"
      },
      spiritualDeputy: {
        role: "Ma'naviy-ma'rifiy ishlar bo'yicha o'rinbosar",
        fullName: "Xoliqov Jaloliddin Komiljonovich",
        photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
        education: "Oliy (Milliy g'oya va huquq ta'limi)",
        specialty: "Huquq va jamiyatshunoslik",
        experienceYear: 12,
        phone: "+998 94 888-23-45",
        email: "jalol.xoliqov@umail.uz",
        receptionHours: "Seshanba-Payshanba: 10:00 - 13:00"
      },
      supplyDeputy: {
        role: "Xo'jalik ishlari bo'yicha o'rinbosar",
        fullName: "Boboyev Farrux Erkinovich",
        photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150",
        education: "O'rta-maxsus (Guliston qurilish kolleji)",
        specialty: "Muhandislik va xo'jalik boshqaruvi",
        experienceYear: 8,
        phone: "+998 97 101-20-30",
        email: "farrux.boboyev@gmail.com",
        receptionHours: "Kunlik: 08:00 - 11:00"
      }
    },
    
    studentStats: {
      girls: 562,
      boys: 580,
      disabled: 4,
      sociallyNeedy: 14,
      temirDaftar: 6,
      yoshlarDaftar: 9,
      gradeDistribution: {
        1: 104,
        2: 98,
        3: 112,
        4: 102,
        5: 110,
        6: 105,
        7: 96,
        8: 108,
        9: 106,
        10: 101,
        11: 94
      }
    },
    
    academicStats: {
      attendanceRate: 98.2,
      gpa: 4.4,
      qualityRate: 74.5,
      educationalEventsCount: 42,
      giftedStudentsCount: 125,
      preventionListCount: 0
    },
    
    languages: [
      { name: "Ingliz", groupsCount: 36, studentsCount: 1142, teachersCount: 8, certificateCount: 6 },
      { name: "Rus", groupsCount: 22, studentsCount: 560, teachersCount: 4, certificateCount: 3 },
      { name: "Nemis", groupsCount: 8, studentsCount: 180, teachersCount: 2, certificateCount: 1 },
      { name: "Fransuz", groupsCount: 4, studentsCount: 92, teachersCount: 1, certificateCount: 0 },
      { name: "Nemis", groupsCount: 2, studentsCount: 40, teachersCount: 1, certificateCount: 1 }
    ],
    
    deepSubjects: ["Matematika", "Informatika", "Ingliz tili"],
    
    clubs: [
      { name: "Robototexnika va Sun'iy Intellekt", category: "it", participantsCount: 40, leader: "Abdukarimov Bobur", achievements: "Viloyat robototexnika festivalida 1-o'rin (2025)" },
      { name: "Yosh dasturchi (Python & Web)", category: "it", participantsCount: 65, leader: "Abdukarimov Bobur", achievements: "Milliy iqtidorlar tanlovida top 10 loyiha" },
      { name: "Kreativ Stol tennisi va Shaxmat", category: "sport", participantsCount: 55, leader: "Karimov Ulug'bek", achievements: "Yoshlar ittifoqi viloyat kubogi sohibi" },
      { name: "Olimpiada matematikasi", category: "fan", participantsCount: 30, leader: "Ismoilova Nigora", achievements: "Viloyat olimpiadasida 4 ta oltin medal" }
    ],
    
    teachers: mockTeachers(),
    vacanciesCount: 2,
    youngSpecialistsCount: 6,
    mastersCount: 14,
    phdCount: 2,
    dscCount: 1,
    retirementAgeCount: 3,
    
    attestationStats: {
      passedCount: 48,
      failedCount: 1,
      averageScore: 89.2
    },
    
    professionalTrainings: {
      activeCount: 45,
      expiredCertificatesCount: 2,
      notTrainedCount: 1,
      internationalCertificatesCount: 8
    },
    
    graduatesHistory: [
      { year: 2025, totalGraduates: 92, universityEntered: 82, grantCount: 38, contractCount: 44, foreignUniversityCount: 10, vocationalCount: 6, employedCount: 88, unemployedCount: 4 },
      { year: 2024, totalGraduates: 88, universityEntered: 74, grantCount: 32, contractCount: 42, foreignUniversityCount: 8, vocationalCount: 9, employedCount: 82, unemployedCount: 6 },
      { year: 2023, totalGraduates: 95, universityEntered: 78, grantCount: 28, contractCount: 50, foreignUniversityCount: 5, vocationalCount: 12, employedCount: 88, unemployedCount: 7 },
      { year: 2022, totalGraduates: 84, universityEntered: 62, grantCount: 18, contractCount: 44, foreignUniversityCount: 3, vocationalCount: 15, employedCount: 79, unemployedCount: 5 },
      { year: 2021, totalGraduates: 90, universityEntered: 63, grantCount: 20, contractCount: 43, foreignUniversityCount: 4, vocationalCount: 20, employedCount: 84, unemployedCount: 6 }
    ],
    
    facilities: {
      computers: 85,
      laptops: 28,
      interactiveBoards: 14,
      projectors: 16,
      laboratoriesCount: 4,
      hasLibrary: true,
      hasSportHall: true,
      hasWifi: true,
      serversCount: 2,
      equippedRate: 92.5
    },
    
    conditions: {
      electricityStatus: "Yaxshi",
      waterStatus: "Yaxshi",
      heatingStatus: "Yaxshi",
      hasCanteen: true,
      hasMedicalRoom: true,
      hasLibraryAccess: true,
      internetSpeedMbps: 100
    },
    
    security: {
      camerasCount: 48,
      hasGuard: true,
      hasFireSystem: true,
      hasEvacuationPlan: true,
      hasMedicalPoint: true,
      securityIndex: 96.0
    },
    
    library: {
      totalBooks: 14800,
      ebooksCount: 4500,
      readingRating: 9.3
    },
    
    psychology: {
      hasPsychologist: true,
      diagnosedStudentsCount: 240,
      riskGroupCount: 4,
      monitoringSessionsCount: 48
    },
    
    finance: {
      budgetAnnualUzs: 2450000000, // 2.45 mlrd UZS
      sponsorFundingUzs: 480000000,  // 480 mln UZS
      expensesYtdUzs: 1840000000,
      needsRepair: false
    },
    
    documents: {
      charterUrl: "/docs/maktab_ustav_school1.pdf",
      licenseUrl: "/docs/maktab_litsenziya_school1.pdf",
      ordersCount: 244,
      reportsCount: 56
    }
  },
  {
    id: "school-2",
    number: "4",
    name: "Xovos tumani 4-sonli umumta'lim maktabi",
    districtId: "xovos_tuman",
    address: "Xovos tumani, G'alaba qishlog'i, Tinchlik ko'chasi, 12-uy",
    phone: "+998 67 312-55-44",
    email: "xovos_maktab4@xtb.uz",
    website: "https://4maktab-xovos.uz",
    latitude: 40.1985,
    longitude: 68.6482,
    establishedYear: 1978,
    capacity: 640,
    activeStudents: 582,
    
    leaders: {
      director: {
        role: "Maktab Direktori",
        fullName: "Nomozov Baxtiyor G'ofurovich",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
        education: "Oliy (GulDU Pedagogika)",
        specialty: "Tarix o'qituvchisi",
        experienceYear: 18,
        phone: "+998 99 712-40-50",
        email: "nomozov.b@inbox.uz",
        receptionHours: "Chorshanba: 09:00 - 13:00, Shanba: 10:00 - 12:00"
      },
      studyDeputy: {
        role: "O'quv ishlari bo'yicha o'rinbosar",
        fullName: "Rasulov Otabek Erkinovich",
        photo: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150",
        education: "Oliy (SamDU Fizika)",
        specialty: "Fizika-matematika o'qituvchisi",
        experienceYear: 10,
        phone: "+998 91 123-11-22",
        email: "otabek.rasul@gmail.com",
        receptionHours: "Seshanba-Payshanba: 14:00 - 17:00"
      },
      spiritualDeputy: {
        role: "Ma'naviy-ma'rifiy ishlar bo'yicha o'rinbosar",
        fullName: "Dusanova Dilnoza Bo'ri qizi",
        photo: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150",
        education: "Oliy (O'zMU O'zbek filologiyasi)",
        specialty: "Filolog",
        experienceYear: 6,
        phone: "+998 94 404-50-60",
        email: "dilnoza.dusanova@umail.uz",
        receptionHours: "Payshanba-Shanba: 09:00 - 12:00"
      },
      supplyDeputy: {
        role: "Xo'jalik ishlari bo'yicha o'rinbosar",
        fullName: "O'ralov Komil G'ulomovich",
        photo: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=150",
        education: "O'rta-maxsus (Xovos qishloq xo'jalik texnikumi)",
        specialty: "Texnik operator",
        experienceYear: 15,
        phone: "+998 90 999-88-77",
        email: "komil.uralov@mail.ru",
        receptionHours: "Dushanba-Chorshanba: 08:30 - 12:00"
      }
    },
    
    studentStats: {
      girls: 272,
      boys: 310,
      disabled: 8,
      sociallyNeedy: 32,
      temirDaftar: 15,
      yoshlarDaftar: 22,
      gradeDistribution: {
        1: 58,
        2: 52,
        3: 55,
        4: 60,
        5: 54,
        6: 51,
        7: 48,
        8: 52,
        9: 49,
        10: 53,
        11: 51
      }
    },
    
    academicStats: {
      attendanceRate: 91.5,
      gpa: 3.7,
      qualityRate: 42.1,
      educationalEventsCount: 18,
      giftedStudentsCount: 32,
      preventionListCount: 4
    },
    
    languages: [
      { name: "Ingliz", groupsCount: 22, studentsCount: 582, teachersCount: 3, certificateCount: 1 },
      { name: "Rus", groupsCount: 11, studentsCount: 240, teachersCount: 1, certificateCount: 0 }
    ],
    
    deepSubjects: ["Tarix", "Ona tili"],
    
    clubs: [
      { name: "Kutubxonaxonlik va She'riyat", category: "fan", participantsCount: 25, leader: "Dusanova Dilnoza", achievements: "Tuman yosh kitobxon ko'rik-tanlovi 2-o'rni" },
      { name: "Futbol to'garagi", category: "sport", participantsCount: 45, leader: "Isayev Shavkat", achievements: "Tuman 'Sog'lom avlod' futbol kubogi g'olibi" },
      { name: "Kompuyter savodxonligi va Web block", category: "it", participantsCount: 18, leader: "Rasulov Otabek", achievements: "Ishlarni boshlash bosqichida" }
    ],
    
    teachers: mockTeachers().slice(1, 4),
    vacanciesCount: 1,
    youngSpecialistsCount: 2,
    mastersCount: 2,
    phdCount: 0,
    dscCount: 0,
    retirementAgeCount: 2,
    
    attestationStats: {
      passedCount: 22,
      failedCount: 3,
      averageScore: 68.4
    },
    
    professionalTrainings: {
      activeCount: 18,
      expiredCertificatesCount: 4,
      notTrainedCount: 3,
      internationalCertificatesCount: 0
    },
    
    graduatesHistory: [
      { year: 2025, totalGraduates: 48, universityEntered: 18, grantCount: 4, contractCount: 14, foreignUniversityCount: 0, vocationalCount: 18, employedCount: 38, unemployedCount: 10 },
      { year: 2024, totalGraduates: 52, universityEntered: 16, grantCount: 3, contractCount: 13, foreignUniversityCount: 0, vocationalCount: 22, employedCount: 42, unemployedCount: 10 },
      { year: 2023, totalGraduates: 44, universityEntered: 11, grantCount: 1, contractCount: 10, foreignUniversityCount: 0, vocationalCount: 20, employedCount: 35, unemployedCount: 9 },
      { year: 2022, totalGraduates: 50, universityEntered: 12, grantCount: 2, contractCount: 10, foreignUniversityCount: 0, vocationalCount: 24, employedCount: 41, unemployedCount: 9 },
      { year: 2021, totalGraduates: 45, universityEntered: 9, grantCount: 0, contractCount: 9, foreignUniversityCount: 0, vocationalCount: 26, employedCount: 37, unemployedCount: 8 }
    ],
    
    facilities: {
      computers: 22,
      laptops: 4,
      interactiveBoards: 2,
      projectors: 4,
      laboratoriesCount: 1,
      hasLibrary: true,
      hasSportHall: true,
      hasWifi: true,
      serversCount: 0,
      equippedRate: 58.0
    },
    
    conditions: {
      electricityStatus: "Yaxshi",
      waterStatus: "O'rtacha",
      heatingStatus: "O'rtacha",
      hasCanteen: true,
      hasMedicalRoom: false,
      hasLibraryAccess: true,
      internetSpeedMbps: 20
    },
    
    security: {
      camerasCount: 12,
      hasGuard: false,
      hasFireSystem: true,
      hasEvacuationPlan: true,
      hasMedicalPoint: false,
      securityIndex: 65.5
    },
    
    library: {
      totalBooks: 4800,
      ebooksCount: 200,
      readingRating: 6.8
    },
    
    psychology: {
      hasPsychologist: true,
      diagnosedStudentsCount: 65,
      riskGroupCount: 8,
      monitoringSessionsCount: 12
    },
    
    finance: {
      budgetAnnualUzs: 1120000000,
      sponsorFundingUzs: 35000000,
      expensesYtdUzs: 980000000,
      needsRepair: true
    },
    
    documents: {
      charterUrl: "/docs/maktab_ustav_school2.pdf",
      licenseUrl: "/docs/maktab_litsenziya_school2.pdf",
      ordersCount: 108,
      reportsCount: 24
    }
  },
  {
    id: "school-3",
    number: "10",
    name: "Sirdaryo tumani 10-sonli Tabiiy Fanlar va AT ga Ixtisoslashtirilgan Maktab",
    districtId: "sirdaryo_tuman",
    address: "Sirdaryo tumani, Alisher Navoiy ko'chasi, 82-uy",
    phone: "+998 67 375-12-14",
    email: "sirdaryo_it_maktab10@xtb.uz",
    website: "https://10it-sirdaryo.uz",
    latitude: 40.8421,
    longitude: 68.6641,
    establishedYear: 2012,
    capacity: 880,
    activeStudents: 812,
    
    leaders: {
      director: {
        role: "Maktab Direktori",
        fullName: "Fayzullayev Temur Qahramonovich",
        photo: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=150",
        education: "Oliy (JizDPI Fizika va Astronomiya)",
        specialty: "Katta o'qituvchi",
        experienceYear: 16,
        phone: "+998 90 515-50-60",
        email: "temur.fayz@mail.ru",
        receptionHours: "Juma-Shanba: 09:00 - 13:00"
      },
      studyDeputy: {
        role: "O'quv ishlari bo'yicha o'rinbosar",
        fullName: "Alimova Dilfuza Mahmudovna",
        photo: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=150",
        education: "Oliy (GulDU Biologiya va Ekologiya)",
        specialty: "Oliy toifali pedagog",
        experienceYear: 19,
        phone: "+998 93 410-22-33",
        email: "dilfuza.alimova@gmail.com",
        receptionHours: "Dushanba-Payshanba: 14:00 - 16:30"
      },
      spiritualDeputy: {
        role: "Ma'naviy-ma'rifiy ishlar bo'yicha o'rinbosar",
        fullName: "Karimov Sherzod Alisherovich",
        photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150",
        education: "Oliy (Milliy g'oya va psixologiya)",
        specialty: "Pedagog Psixolog",
        experienceYear: 9,
        phone: "+998 95 142-88-99",
        email: "sherzod.k@mail.uz",
        receptionHours: "Seshanba-Shanba: 11:00 - 14:00"
      },
      supplyDeputy: {
        role: "Xo'jalik ishlari bo'yicha o'rinbosar",
        fullName: "Bekchanov Mansur Shavkatovich",
        photo: "https://images.unsplash.com/photo-1506803682981-6e718a9dd3ee?w=100",
        education: "O'rta-maxsus (Toshkent elektrotexnika kolleji)",
        specialty: "Tizim ma'muri",
        experienceYear: 6,
        phone: "+998 90 705-14-14",
        email: "bekchanov.mans@gmail.com",
        receptionHours: "Chorshanba: 15:00 - 18:00"
      }
    },
    
    studentStats: {
      girls: 388,
      boys: 424,
      disabled: 2,
      sociallyNeedy: 18,
      temirDaftar: 4,
      yoshlarDaftar: 11,
      gradeDistribution: {
        1: 72,
        2: 74,
        3: 75,
        4: 78,
        5: 70,
        6: 74,
        7: 72,
        8: 76,
        9: 75,
        10: 74,
        11: 72
      }
    },
    
    academicStats: {
      attendanceRate: 96.8,
      gpa: 4.1,
      qualityRate: 68.2,
      educationalEventsCount: 28,
      giftedStudentsCount: 88,
      preventionListCount: 1
    },
    
    languages: [
      { name: "Ingliz", groupsCount: 28, studentsCount: 812, teachersCount: 6, certificateCount: 4 },
      { name: "Rus", groupsCount: 16, studentsCount: 412, teachersCount: 3, certificateCount: 2 },
      { name: "Nemis", groupsCount: 4, studentsCount: 85, teachersCount: 1, certificateCount: 0 }
    ],
    
    deepSubjects: ["Biologiya", "Kimyo", "Informatika"],
    
    clubs: [
      { name: "Yosh dasturchilar klubi (Scratch & Python)", category: "it", participantsCount: 45, leader: "Bekchanov Mansur", achievements: "IT-Park viloyat xakatoni finalchisi" },
      { name: "Yosh Biolog va Ekolog", category: "fan", participantsCount: 32, leader: "Alimova Dilfuza", achievements: "Viloyat 'Ekologiya bilimdonlari' kubogi" },
      { name: "Shaxmat va darsdan tashqari sport", category: "sport", participantsCount: 40, leader: "Safarov Sardor", achievements: "Tuman birinchiligi g'oliblari" }
    ],
    
    teachers: mockTeachers().slice(0, 3),
    vacanciesCount: 1,
    youngSpecialistsCount: 3,
    mastersCount: 8,
    phdCount: 1,
    dscCount: 0,
    retirementAgeCount: 1,
    
    attestationStats: {
      passedCount: 34,
      failedCount: 0,
      averageScore: 82.5
    },
    
    professionalTrainings: {
      activeCount: 32,
      expiredCertificatesCount: 1,
      notTrainedCount: 0,
      internationalCertificatesCount: 4
    },
    
    graduatesHistory: [
      { year: 2025, totalGraduates: 72, universityEntered: 48, grantCount: 18, contractCount: 30, foreignUniversityCount: 2, vocationalCount: 14, employedCount: 64, unemployedCount: 8 },
      { year: 2024, totalGraduates: 68, universityEntered: 42, grantCount: 14, contractCount: 28, foreignUniversityCount: 1, vocationalCount: 16, employedCount: 58, unemployedCount: 10 },
      { year: 2023, totalGraduates: 70, universityEntered: 40, grantCount: 12, contractCount: 28, foreignUniversityCount: 0, vocationalCount: 18, employedCount: 61, unemployedCount: 9 },
      { year: 2022, totalGraduates: 65, universityEntered: 32, grantCount: 8, contractCount: 24, foreignUniversityCount: 0, vocationalCount: 20, employedCount: 55, unemployedCount: 10 },
      { year: 2021, totalGraduates: 75, universityEntered: 34, grantCount: 10, contractCount: 24, foreignUniversityCount: 0, vocationalCount: 25, employedCount: 63, unemployedCount: 12 }
    ],
    
    facilities: {
      computers: 48,
      laptops: 12,
      interactiveBoards: 6,
      projectors: 10,
      laboratoriesCount: 3,
      hasLibrary: true,
      hasSportHall: true,
      hasWifi: true,
      serversCount: 1,
      equippedRate: 84.0
    },
    
    conditions: {
      electricityStatus: "Yaxshi",
      waterStatus: "Yaxshi",
      heatingStatus: "Yaxshi",
      hasCanteen: true,
      hasMedicalRoom: true,
      hasLibraryAccess: true,
      internetSpeedMbps: 60
    },
    
    security: {
      camerasCount: 28,
      hasGuard: true,
      hasFireSystem: true,
      hasEvacuationPlan: true,
      hasMedicalPoint: true,
      securityIndex: 88.0
    },
    
    library: {
      totalBooks: 9800,
      ebooksCount: 1200,
      readingRating: 8.2
    },
    
    psychology: {
      hasPsychologist: true,
      diagnosedStudentsCount: 180,
      riskGroupCount: 3,
      monitoringSessionsCount: 24
    },
    
    finance: {
      budgetAnnualUzs: 1850000000,
      sponsorFundingUzs: 120000000,
      expensesYtdUzs: 1420000000,
      needsRepair: false
    },
    
    documents: {
      charterUrl: "/docs/maktab_ustav_school3.pdf",
      licenseUrl: "/docs/maktab_litsenziya_school3.pdf",
      ordersCount: 168,
      reportsCount: 38
    }
  }
];

export const mockKindergartens: KindergartenPassport[] = [
  {
    id: "kg-1",
    name: "Guliston shahri 12-sonli 'Zukko Bolajon' Davlat Maktabgacha Ta'lim Tashkiloti (DMTT)",
    districtId: "guliston_shahar",
    address: "Guliston shahri, Sayxun ko'chasi, 2-uy",
    director: "Yusupova Mahfuza Shavkatovna",
    phone: "+998 67 225-88-99",
    capacity: 220,
    activeChildren: 212,
    
    ageGroups: {
      age3: 48,
      age4: 52,
      age5: 56,
      age6: 56
    },
    
    staff: {
      educators: 12,
      assistantEducators: 12,
      musicLeaders: 2,
      psychologists: 1,
      speechTherapists: 1,
      nurses: 2
    },
    
    schoolPreparationScore: {
      speechDevelopment: 88,
      physicalDevelopment: 90,
      logicalThinking: 82,
      psychologicalReady: 85
    },
    
    nutrition: {
      menuType: "Sanitariya qoidalariga mos 4 mahal parhezbop bolalar taomlari",
      hasCanteen: true,
      sanitationRating: 95
    },
    
    facilities: {
      playgroundsCount: 5,
      hasEquipment: true,
      modernFurnitureRate: 90,
      toysSafetyIndex: 94
    },
    
    parentFeedback: {
      applicationsCount: 142,
      surveyResponsesCount: 85,
      satisfactionRate: 94.6
    },
    
    finance: {
      budgetAnnualUzs: 780000000,
      sponsorFundingUzs: 45000000,
      expensesYtdUzs: 620000000,
      needsRepair: false
    }
  },
  {
    id: "kg-2",
    name: "Sardoba tumani 3-sonli 'Kamalak' DMTT",
    districtId: "sardoba_tuman",
    address: "Sardoba tumani, Do'stlik ko'chasi, 19-uy",
    director: "Botirova Nafisa Hamroevna",
    phone: "+998 67 334-12-12",
    capacity: 150,
    activeChildren: 132,
    
    ageGroups: {
      age3: 28,
      age4: 32,
      age5: 36,
      age6: 36
    },
    
    staff: {
      educators: 8,
      assistantEducators: 8,
      musicLeaders: 1,
      psychologists: 0,
      speechTherapists: 1,
      nurses: 1
    },
    
    schoolPreparationScore: {
      speechDevelopment: 68,
      physicalDevelopment: 74,
      logicalThinking: 60,
      psychologicalReady: 70
    },
    
    nutrition: {
      menuType: "Mo'ljallangan bolalar taomnomasi",
      hasCanteen: true,
      sanitationRating: 82
    },
    
    facilities: {
      playgroundsCount: 2,
      hasEquipment: true,
      modernFurnitureRate: 65,
      toysSafetyIndex: 78
    },
    
    parentFeedback: {
      applicationsCount: 56,
      surveyResponsesCount: 30,
      satisfactionRate: 81.2
    },
    
    finance: {
      budgetAnnualUzs: 480000000,
      sponsorFundingUzs: 15000000,
      expensesYtdUzs: 390000000,
      needsRepair: true
    }
  }
];

export const gisMarkers: GISMarker[] = [
  { id: "m-1", name: "Guliston shahar 1-sonli IDUM", type: "school", latitude: 40.4897, longitude: 68.7845, address: "O'zbekiston shoh ko'chasi, 45-uy", details: "Sig'im: 1200, Sifat ko'rsatkichi: 74.5%" },
  { id: "m-2", name: "Xovos tumani 4-sonli maktab", type: "school", latitude: 40.1985, longitude: 68.6482, address: "G'alaba qishlog'i", details: "Sig'im: 640, Sifat ko'rsatkichi: 42.1%" },
  { id: "m-3", name: "Sirdaryo tumani 10-sonli maktab", type: "school", latitude: 40.8421, longitude: 68.6641, address: "Alisher Navoiy ko'chasi, 82-uy", details: "Tabiiy fanlar va ITga ixtisoslashgan, 812 ta o'quvchi." },
  { id: "m-4", name: "Guliston shahar 12-sonli DMTT", type: "kindergarten", latitude: 40.5015, longitude: 68.7758, address: "Sayxun ko'chasi, 2-uy", details: "Zukko Bolajon bog'cha, 212 tarbiyalanuvchi." },
  { id: "m-5", name: "Sardoba tumani 3-sonli DMTT", type: "kindergarten", latitude: 40.2114, longitude: 68.4231, address: "Do'stlik ko'chasi, 19-uy", details: "Kamalak bog'cha, 132 tarbiyalanuvchi." },
  { id: "m-6", name: "Sirdaryo IT Park Markazi", type: "it_center", latitude: 40.4930, longitude: 68.7877, address: "Guliston shahar, Mustaqillik ko'chasi", details: "Robototexnika va sun'iy intellekt to'garaklari." },
  { id: "m-7", name: "Viloyat Bolalar Kutubxonasi", type: "library", latitude: 40.4912, longitude: 68.7831, address: "Guliston shahar, Bobur parki yonida", details: "Elektron kutubxona tizimi bilan bog'langan." },
  { id: "m-8", name: "Guliston Alpomish Sport Majmuasi", type: "sport", latitude: 40.4852, longitude: 68.7699, address: "Guliston shahar, Chortoq ko'chasi", details: "Olimpiada zaxiralari va yoshlar to'garaklari." }
];

export const userRoles = [
  { id: "1", name: "Vazirlik darajasidagi foydalanuvchi", code: "vazirlik", description: "Barcha viloyat va tumanlar statistikasi, tahliliy hisobotlarini eksport qilish va to'liq audit ruxsati." },
  { id: "2", name: "Viloyat admini (Boshqarma boshlig'i)", code: "viloyat", description: "Butun Sirdaryo viloyati bo'yicha boshqaruv qarorlari, hisobot topshirish monitoringi va AI tahlil markazi." },
  { id: "3", name: "Tuman admini (Bo'lim mudiri)", code: "tuman", description: "Tegishli tuman/shahar miqyosidagi maktab/bog'cha pasportlariga kirish va attestatsiya kiritish ruxsati." },
  { id: "4", name: "Maktab admini (Direktor)", code: "maktab", description: "Faqat o'z maktabining pasport ma'lumotlari, pedagog yutuqlari va o'quv monitoringini boshqarish." },
  { id: "5", name: "Bog'cha admini (Mudira)", code: "bogcha", description: "O'z bog'chasining xodimlari, moddiy bazasi, ovqatlanish bo'limi va ota-onalar so'rovnomalarini to'ldirish." },
  { id: "6", name: "Monitoring markazi xodimi", code: "monitoring", description: "Sifat indekslarini tahlil qilish, davomat tahlili va muammoli maskanlarni signalizatsiya qilish." },
  { id: "7", name: "Faqat ko'rish (Mehmon)", code: "viewer", description: "Tizim ma'lumotlarini tahliliy ko'rinishda o'qish, hisobotlar yuklash ruxsati, tahrirlarsiz." }
];

export function getSchoolsForDistrict(districtId: string): SchoolPassport[] {
  const existing = mockSchools.filter(s => s.districtId === districtId);
  if (existing.length > 0) return existing;
  
  const district = districtsData.find(d => d.id === districtId);
  const districtName = district ? district.name : "Tuman/Shahar";
  
  return [
    {
      id: `school-dynamic-${districtId}`,
      number: "17",
      name: `${districtName} 17-sonli Davlat Umumta'lim Maktabi`,
      districtId: districtId,
      address: `${districtName}, Mustaqillik ko'chasi, 12-uy`,
      phone: "+998 67 250-10-15",
      email: `${districtId}_school17@xtb.uz`,
      website: `https://17school-${districtId}.uz`,
      latitude: 40.45,
      longitude: 68.55,
      establishedYear: 2003,
      capacity: 640,
      activeStudents: 590,
      leaders: {
        director: {
          role: "Maktab Direktori",
          fullName: "Hamidov Sardor To'lqinovich",
          photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
          education: "Oliy (GulDU Pedagogika)",
          specialty: "Tarix fani o'qituvchisi",
          experienceYear: 14,
          phone: "+998 99 301-44-55",
          email: "s.hamidov@mail.ru",
          receptionHours: "Chorshanba: 10:00 - 13:00"
        },
        studyDeputy: {
          role: "O'quv ishlari bo'yicha direktor o'rinbosari",
          fullName: "Umarova Nargiza Baxtiyorovna",
          photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
          education: "Oliy (TDPU Filologiya)",
          specialty: "Ona tili va adabiyot",
          experienceYear: 11,
          phone: "+998 90 120-30-40",
          email: "n.umarova@inbox.uz",
          receptionHours: "Dushanba: 14:00 - 16:00"
        },
        spiritualDeputy: {
          role: "Ma'naviy-ma'rifiy ishlar bo'yicha o'rinbosar",
          fullName: "Xasanov Eldor Alisherovich",
          photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150",
          education: "Oliy (GulDU Milliy g'oya)",
          specialty: "Tarix va huquq",
          experienceYear: 7,
          phone: "+998 91 150-60-70",
          email: "e.xasanov@mail.ru",
          receptionHours: "Seshanba: 09:00 - 12:00"
        },
        supplyDeputy: {
          role: "Xo'jalik ishlari bo'yicha o'rinbosar",
          fullName: "Ergashev Bobur Shavkatovich",
          photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150",
          education: "O'rta-maxsus",
          specialty: "Boshqaruv va texnik ta'minot",
          experienceYear: 5,
          phone: "+998 93 111-22-33",
          email: "b.ergashev@inbox.uz",
          receptionHours: "Payshanba: 15:00 - 17:00"
        }
      },
      studentStats: {
        girls: 280,
        boys: 310,
        disabled: 4,
        sociallyNeedy: 15,
        temirDaftar: 3,
        yoshlarDaftar: 7,
        gradeDistribution: {
          1: 65, 2: 60, 3: 58, 4: 55, 5: 52, 6: 50, 7: 50, 8: 52, 9: 50, 10: 48, 11: 50
        }
      },
      academicStats: {
        attendanceRate: 94.2,
        gpa: 4.1,
        qualityRate: 52.5,
        educationalEventsCount: 14,
        giftedStudentsCount: 22,
        preventionListCount: 2
      },
      languages: [
        { name: "O'zbek tili", groupsCount: 22, studentsCount: 590, teachersCount: 24, certificateCount: 15 }
      ],
      deepSubjects: ["Matematika", "Kimyo", "Informatika"],
      clubs: [
        { name: "Yosh dasturchilar", category: "it", participantsCount: 20, leader: "Ismoilova N.", achievements: "Viloyat miqyosida sovrinli o'rin" }
      ],
      teachers: [
        {
          id: `t-dynamic-1-${districtId}`,
          fullName: "Sodiqova Gulnoza Erkinovna",
          photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
          birthDate: "1985-05-12",
          specialty: "Matematika",
          experienceYear: 12,
          pedagogicalExperienceYear: 12,
          category: "Birinchi",
          attestationScore: 82,
          nextAttestationDate: "2027-11-20",
          awards: ["Tuman XTB Faxriy yorlig'i"],
          certifications: ["CEFR B2"],
          scientificPublications: { articles: 2, monographs: 0, guides: 1, patents: 0 },
          salary: 3800000,
          lastTrainingDate: "2024-10-01",
          trainingCourseName: "Zamonaviy matematika metodlari"
        }
      ],
      vacanciesCount: 1,
      youngSpecialistsCount: 2,
      mastersCount: 1,
      phdCount: 0,
      dscCount: 0,
      retirementAgeCount: 1,
      attestationStats: {
        passedCount: 20,
        failedCount: 1,
        averageScore: 78.4
      },
      professionalTrainings: {
        activeCount: 15,
        expiredCertificatesCount: 2,
        notTrainedCount: 1,
        internationalCertificatesCount: 0
      },
      graduatesHistory: [
        { year: 2025, totalGraduates: 45, universityEntered: 18, grantCount: 3, contractCount: 15, foreignUniversityCount: 0, vocationalCount: 15, employedCount: 35, unemployedCount: 10 },
        { year: 2024, totalGraduates: 42, universityEntered: 15, grantCount: 2, contractCount: 13, foreignUniversityCount: 0, vocationalCount: 16, employedCount: 32, unemployedCount: 10 },
        { year: 2023, totalGraduates: 40, universityEntered: 12, grantCount: 1, contractCount: 11, foreignUniversityCount: 0, vocationalCount: 18, employedCount: 31, unemployedCount: 9 },
        { year: 2022, totalGraduates: 38, universityEntered: 10, grantCount: 1, contractCount: 9, foreignUniversityCount: 0, vocationalCount: 20, employedCount: 29, unemployedCount: 9 },
        { year: 2021, totalGraduates: 35, universityEntered: 8, grantCount: 0, contractCount: 8, foreignUniversityCount: 0, vocationalCount: 22, employedCount: 26, unemployedCount: 9 }
      ],
      facilities: {
        computers: 15,
        laptops: 2,
        interactiveBoards: 1,
        projectors: 2,
        laboratoriesCount: 1,
        hasLibrary: true,
        hasSportHall: true,
        hasWifi: true,
        serversCount: 0,
        equippedRate: 72.0
      },
      conditions: {
        electricityStatus: "Yaxshi",
        waterStatus: "Yaxshi",
        heatingStatus: "Yaxshi",
        hasCanteen: true,
        hasMedicalRoom: true,
        hasLibraryAccess: true,
        internetSpeedMbps: 20
      },
      security: {
        camerasCount: 8,
        hasGuard: true,
        hasFireSystem: true,
        hasEvacuationPlan: true,
        hasMedicalPoint: true,
        securityIndex: 85.0
      },
      library: {
        totalBooks: 2200,
        ebooksCount: 150,
        readingRating: 7.2
      },
      psychology: {
        hasPsychologist: true,
        diagnosedStudentsCount: 110,
        riskGroupCount: 2,
        monitoringSessionsCount: 5
      },
      finance: {
        budgetAnnualUzs: 820000000,
        sponsorFundingUzs: 12000000,
        expensesYtdUzs: 710000000,
        needsRepair: false
      },
      documents: {
        charterUrl: "/docs/maktab_ustav_dynamic.pdf",
        licenseUrl: "/docs/maktab_license_dynamic.pdf",
        ordersCount: 45,
        reportsCount: 12
      }
    }
  ];
}

export function getKindergartensForDistrict(districtId: string): KindergartenPassport[] {
  const existing = mockKindergartens.filter(k => k.districtId === districtId);
  if (existing.length > 0) return existing;

  const district = districtsData.find(d => d.id === districtId);
  const districtName = district ? district.name : "Tuman/Shahar";

  return [
    {
      id: `kg-dynamic-${districtId}`,
      name: `${districtName} 8-sonli "Mittivoy" Davlat Maktabgacha Ta'lim Tashkiloti (DMTT)`,
      districtId: districtId,
      address: `${districtName}, Chinor ko'chasi, 4-uy`,
      director: "Karimova Shoira Shavkatovna",
      phone: "+998 67 220-41-41",
      capacity: 120,
      activeChildren: 112,
      ageGroups: {
        age3: 25,
        age4: 30,
        age5: 28,
        age6: 29
      },
      staff: {
        educators: 6,
        assistantEducators: 6,
        musicLeaders: 1,
        psychologists: 1,
        speechTherapists: 0,
        nurses: 1
      },
      schoolPreparationScore: {
        speechDevelopment: 82,
        physicalDevelopment: 85,
        logicalThinking: 78,
        psychologicalReady: 80
      },
      nutrition: {
        menuType: "Sanitariya qoidalariga mos 4 mahal parhezbop taomlar",
        hasCanteen: true,
        sanitationRating: 92
      },
      facilities: {
        playgroundsCount: 3,
        hasEquipment: true,
        modernFurnitureRate: 85,
        toysSafetyIndex: 88
      },
      parentFeedback: {
        applicationsCount: 82,
        surveyResponsesCount: 45,
        satisfactionRate: 90.5
      },
      finance: {
        budgetAnnualUzs: 420000000,
        sponsorFundingUzs: 15000000,
        expensesYtdUzs: 380000000,
        needsRepair: false
      }
    }
  ];
}

export function getSchoolImage(schoolId: string): string {
  if (schoolId.includes("school-1")) {
    return "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop&q=80"; // Premium brick school architecture
  } else if (schoolId.includes("school-2")) {
    return "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=80"; // Bright modern multi-story academic complex
  } else if (schoolId.includes("school-3")) {
    return "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=80"; // Beautiful high school courtyard and facade
  } else {
    // Dynamic district schools and backups
    return "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80"; // Contemporary campus with library aesthetics
  }
}

export function getKindergartenImage(kgId: string): string {
  if (kgId.includes("kg-1")) {
    return "https://images.unsplash.com/photo-1576489922094-27859a82f63f?w=600&auto=format&fit=crop&q=80"; // Cute children playing in high-quality preschool playground
  } else if (kgId.includes("kg-2")) {
    return "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=600&auto=format&fit=crop&q=80"; // Beautiful kindergarten classroom with toys
  } else if (kgId.includes("kg-3")) {
    return "https://images.unsplash.com/photo-1564424224827-cd24b8915874?w=600&auto=format&fit=crop&q=80"; // Modern educational colorful playroom
  } else {
    return "https://images.unsplash.com/photo-1464316325568-5222495d985c?w=600&auto=format&fit=crop&q=80"; // Children learning and painting
  }
}


