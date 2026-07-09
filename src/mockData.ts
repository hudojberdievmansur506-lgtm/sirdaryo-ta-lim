import { DistrictMetric, SchoolPassport, KindergartenPassport, GISMarker, Teacher } from "./types";
import { graduatesData2025 } from "./graduatesData";

export const districtsData: DistrictMetric[] = [
  {
    id: "guliston_shahar",
    name: "Guliston shahri",
    schoolsCount: 27,
    kindergartensCount: 30,
    studentsCount: 20500,
    toddlersCount: 8900,
    teachersCount: 1550,
    leadersCount: 128,
    universityEntranceRate: 46.5,
    olympiadWinners: 85,
    sportWinners: 142,
    certifiedTeachersCount: 612,
    educationQualityIndex: 82.4,
    rating: 1,
    publicSchoolsCount: 18,
    privateSchoolsCount: 9,
    publicKindergartensCount: 20,
    privateKindergartensCount: 10
  },
  {
    id: "shirin_shahar",
    name: "Shirin shahri",
    schoolsCount: 4,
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
    rating: 4,
    publicSchoolsCount: 4,
    privateSchoolsCount: 0,
    publicKindergartensCount: 9,
    privateKindergartensCount: 3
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
    rating: 2,
    publicSchoolsCount: 10,
    privateSchoolsCount: 2,
    publicKindergartensCount: 14,
    privateKindergartensCount: 4
  },
  {
    id: "baxt_shahar",
    name: "Baxt shahri",
    schoolsCount: 0,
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
    rating: 10,
    publicSchoolsCount: 0,
    privateSchoolsCount: 0,
    publicKindergartensCount: 6,
    privateKindergartensCount: 2
  },
  {
    id: "guliston_tuman",
    name: "Guliston tumani",
    schoolsCount: 34,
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
    rating: 7,
    publicSchoolsCount: 32,
    privateSchoolsCount: 2,
    publicKindergartensCount: 28,
    privateKindergartensCount: 6
  },
  {
    id: "boyovut_tuman",
    name: "Boyovut tumani",
    schoolsCount: 57,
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
    rating: 5,
    publicSchoolsCount: 54,
    privateSchoolsCount: 3,
    publicKindergartensCount: 36,
    privateKindergartensCount: 6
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
    rating: 11,
    publicSchoolsCount: 18,
    privateSchoolsCount: 0,
    publicKindergartensCount: 17,
    privateKindergartensCount: 3
  },
  {
    id: "mirzaobod_tuman",
    name: "Mirzaobod tumani",
    schoolsCount: 36,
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
    rating: 3,
    publicSchoolsCount: 34,
    privateSchoolsCount: 2,
    publicKindergartensCount: 20,
    privateKindergartensCount: 4
  },
  {
    id: "sardoba_tuman",
    name: "Sardoba tumani",
    schoolsCount: 22,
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
    rating: 12,
    publicSchoolsCount: 21,
    privateSchoolsCount: 1,
    publicKindergartensCount: 15,
    privateKindergartensCount: 3
  },
  {
    id: "sayxunobod_tuman",
    name: "Sayxunobod tumani",
    schoolsCount: 41,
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
    rating: 6,
    publicSchoolsCount: 39,
    privateSchoolsCount: 2,
    publicKindergartensCount: 24,
    privateKindergartensCount: 4
  },
  {
    id: "sirdaryo_tuman",
    name: "Sirdaryo tumani",
    schoolsCount: 45,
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
    rating: 8,
    publicSchoolsCount: 42,
    privateSchoolsCount: 3,
    publicKindergartensCount: 30,
    privateKindergartensCount: 6
  },
  {
    id: "xovos_tuman",
    name: "Xovos tumani",
    schoolsCount: 31,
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
    rating: 9,
    publicSchoolsCount: 31,
    privateSchoolsCount: 0,
    publicKindergartensCount: 19,
    privateKindergartensCount: 3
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
    id: "school-7",
    number: "7",
    name: "Guliston shahar 7-sonli umumta'lim maktabi",
    districtId: "guliston_shahar",
    address: "Guliston shahri, Sayqal MFY, Yoshlik ko'chasi, 51-uy",
    phone: "+998 67 225-77-77",
    email: "guliston_maktab7@xtb.uz",
    website: "https://7maktab-guliston.uz",
    latitude: 40.4897,
    longitude: 68.7845,
    establishedYear: 1965,
    capacity: 800,
    activeStudents: 1203,
    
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
        education: "O'rta-maxsus",
        specialty: "Muhandislik va xo'jalik boshqaruvi",
        experienceYear: 8,
        phone: "+998 97 101-20-30",
        email: "farrux.boboyev@gmail.com",
        receptionHours: "Kunlik: 08:00 - 11:00"
      }
    },
    
    studentStats: {
      girls: 580,
      boys: 623,
      disabled: 4,
      sociallyNeedy: 14,
      temirDaftar: 6,
      yoshlarDaftar: 9,
      gradeDistribution: {
        1: 120,
        2: 115,
        3: 118,
        4: 112,
        5: 116,
        6: 114,
        7: 112,
        8: 120,
        9: 90,
        10: 84,
        11: 102
      }
    },
    
    academicStats: {
      attendanceRate: 98.2,
      gpa: 4.4,
      qualityRate: 74.5,
      educationalEventsCount: 42,
      giftedStudentsCount: 125,
      preventionListCount: 2
    },
    
    languages: [
      { name: "Rus tili (rusiyzabon sinflar)", groupsCount: 23, studentsCount: 640, teachersCount: 38, certificateCount: 12 },
      { name: "O'zbek tili (o'zbekzabon sinflar)", groupsCount: 21, studentsCount: 563, teachersCount: 35, certificateCount: 5 }
    ],
    
    deepSubjects: ["Matematika", "Informatika", "Ingliz tili"],
    
    clubs: [
      { name: "Robototexnika va Sun'iy Intellekt", category: "it", participantsCount: 40, leader: "Abdukarimov Bobur", achievements: "Viloyat robototexnika festivalida 1-o'rin (2025)" },
      { name: "Yosh dasturchi (Python & Web)", category: "it", participantsCount: 65, leader: "Abdukarimov Bobur", achievements: "Milliy iqtidorlar tanlovida top 10 loyiha" },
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
      { year: 2025, totalGraduates: 92, universityEntered: 82, grantCount: 38, contractCount: 44, foreignUniversityCount: 10, vocationalCount: 6, employedCount: 88, unemployedCount: 4 }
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
      camerasCount: 15,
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
      budgetAnnualUzs: 2450000000,
      sponsorFundingUzs: 480000000,
      expensesYtdUzs: 1840000000,
      needsRepair: false
    },
    
    documents: {
      charterUrl: "/docs/maktab_ustav_school7.pdf",
      licenseUrl: "/docs/maktab_litsenziya_school7.pdf",
      ordersCount: 244,
      reportsCount: 56
    },

    // Scanned data
    locationType: "Shahar markazida",
    lastRepairedYear: 2016,
    lastRepairedType: "Kapital ta'mirlangan",
    buildingStatus: "ta'mirlanmoqda",
    shiftsCount: 2,
    totalTeachersCount: 73,
    oliyTeachersCount: 17,
    specialClassroomsStatus: "Jihozlanmagan",
    internalControlStudents: ["Sharafieva Alina", "Muhitdinov Shahriddin"],
    detailedCameras: {
      ptz: 2,
      classrooms: 8,
      corridor: 3,
      outside: 2
    },
    achievements: [
      {
        studentName: "Mashrabjonova Sarvinoz",
        grade: "9-E-sinf",
        achievement: "Ona tili fanidan fan olimpiadasining shahar bosqichida faxrli 3-o‘rinni egalladi.",
        type: "academic",
        rank: 3
      },
      {
        studentName: "Muxitdinova Madina",
        grade: "9-D-sinf",
        achievement: "Fizika fanidan fan olimpiadasining shahar bosqichida faxrli 3-o‘rinni egalladi.",
        type: "academic",
        rank: 3
      },
      {
        studentName: "Berkinov Ibroxim",
        grade: "11-D-sinf",
        achievement: "Sportning boks turi bo‘yicha Sirdaryo viloyati Sport boshqarmasi tomonidan o‘tkazilgan Hudud chempionatida I o‘rinni egallab, I darajali diplom bilan taqdirlandi.",
        type: "sport",
        date: "2026-yil 7-10-yanvar",
        rank: 1
      },
      {
        studentName: "Yuldosheva Feruza",
        grade: "10-A-sinf",
        achievement: "Respublika miqyosida o‘tkazilgan suzish musobaqasida faxrli 2-o‘rinni egallab, maktabimiz sha’nini munosib himoya qildi.",
        type: "sport",
        rank: 2
      },
      {
        studentName: "Kanipov Artur",
        grade: "11-A-sinf",
        achievement: "Sportning Tennis turi bo‘yicha kichik o‘smirlar, o‘smirlar va yoshlar o‘rtasida o‘tkazilgan “O‘zbekiston chempionati”da 1-o‘rinni egalladi.",
        type: "sport",
        rank: 1
      },
      {
        studentName: "Xo‘jakeldiyeva Diyora",
        grade: "7-F-sinf",
        achievement: "Sportning Suzish turi bo‘yicha Hokim olimpiadasida faxrli 1-o‘rinni egalladi.",
        type: "sport",
        rank: 1
      }
    ],
    graduateCertificateStats: [
      {
        grade: "11-sinf",
        totalGraduates: 102,
        appliedToOtm: 90,
        totalCertificates: 86,
        earlyOtmAdmissionCount: 2,
        certCount1: 32,
        certCount2: 14,
        certCount3: 6,
        certCount4: 2
      },
      {
        grade: "10-sinf",
        totalGraduates: 84,
        appliedToOtm: 0,
        totalCertificates: 21,
        earlyOtmAdmissionCount: 0,
        certCount1: 19,
        certCount2: 1,
        certCount3: 0,
        certCount4: 0
      },
      {
        grade: "9-sinf",
        totalGraduates: 90,
        totalCertificates: 2,
        certCount1: 2,
        certCount2: 0,
        certCount3: 0,
        certCount4: 0
      },
      {
        grade: "7-sinf",
        totalGraduates: 105,
        totalCertificates: 2,
        certCount1: 2,
        certCount2: 0,
        certCount3: 0,
        certCount4: 0
      }
    ],
    studentCertificates: [
      {
        fullName: "Ergasheva Odina Sherzod qizi",
        type: "Milliy",
        name: "Multilevel",
        level: "B2",
        seriesNumber: "24BBA1119857XM",
        subject: "Ingliz tili",
        grade: "11-sinf",
        score: 52,
        issueDate: "10.01.2024",
        validUntil: "09.01.2026"
      },
      {
        fullName: "Xavasov Daler Mirzabekovich",
        type: "Milliy",
        name: "Multilevel",
        level: "B2",
        seriesNumber: "25BBA1408343XD",
        subject: "Ingliz tili",
        grade: "11-sinf",
        score: 53,
        issueDate: "30.05.2025",
        validUntil: "29.05.2027"
      },
      {
        fullName: "Xavasov Daler Mirzabekovich",
        type: "Milliy",
        name: "Milliy",
        level: "B",
        seriesNumber: "UZ26 625206",
        subject: "Tarix",
        grade: "11-sinf",
        score: "55.24",
        issueDate: "13.02.2026",
        validUntil: "12.02.2029"
      },
      {
        fullName: "Xavasov Daler Mirzabekovich",
        type: "Milliy",
        name: "Milliy",
        level: "C+",
        seriesNumber: "UZ26 796693",
        subject: "Matematika",
        grade: "11-sinf",
        score: "50.71",
        issueDate: "26.03.2026",
        validUntil: "25.03.2029"
      },
      {
        fullName: "Rasulova Sabrina Otabek Qizi",
        type: "Milliy",
        name: "Multilevel",
        level: "B2",
        seriesNumber: "24BBA1286815RS",
        subject: "Ingliz tili",
        grade: "11-sinf",
        score: 56,
        issueDate: "20.12.2024",
        validUntil: "19.12.2026"
      },
      {
        fullName: "Mamatov Islombek Ikrom o'g'li",
        type: "Milliy",
        name: "Multilevel",
        level: "B1",
        seriesNumber: "25BBA1408416MI",
        subject: "Ingliz tili",
        grade: "11-sinf",
        score: 47,
        issueDate: "30.05.2025",
        validUntil: "29.05.2027"
      },
      {
        fullName: "Sultonov Asadbek Sharofiddin",
        type: "Milliy",
        name: "Multilevel",
        level: "B2",
        seriesNumber: "25BBA1469429SA",
        subject: "Ingliz tili",
        grade: "11-sinf",
        score: 59,
        issueDate: "20.06.2025",
        validUntil: "19.06.2027"
      },
      {
        fullName: "Ashrabov Elomon Ilxomjonovich",
        type: "Milliy",
        name: "Multilevel",
        level: "B2",
        seriesNumber: "25BBA1373366AE",
        subject: "Ingliz tili",
        grade: "11-sinf",
        score: 55,
        issueDate: "02.05.2025",
        validUntil: "01.05.2027"
      },
      {
        fullName: "Rahmatullayev Javohir Dilshod o'g'li",
        type: "Milliy",
        name: "Multilevel",
        level: "B1",
        seriesNumber: "25BBA1408347RJ",
        subject: "Ingliz tili",
        grade: "11-sinf",
        score: 49,
        issueDate: "30.05.2025",
        validUntil: "29.05.2027"
      },
      {
        fullName: "Zeytmambetova Ariana Sherzodovna",
        type: "Milliy",
        name: "Multilevel",
        level: "B2",
        seriesNumber: "25BBA1556829ZA",
        subject: "Ingliz tili",
        grade: "11-sinf",
        score: 54,
        issueDate: "12.12.2025",
        validUntil: "11.12.2027"
      },
      {
        fullName: "Norboyeva Nilufar Abduvali qizi",
        type: "Milliy",
        name: "Milliy",
        level: "C",
        seriesNumber: "UZ25491177",
        subject: "O'zbek tili va adabiyoti",
        grade: "11-sinf",
        score: "48.95",
        issueDate: "09.12.2025",
        validUntil: "08.12.2028"
      },
      {
        fullName: "Kamoliddinova Shalola Jahongir qizi",
        type: "Milliy",
        name: "Milliy",
        level: "C+",
        seriesNumber: "UZ25481162",
        subject: "O'zbek tili va adabiyoti",
        grade: "11-sinf",
        score: "51.86",
        issueDate: "09.12.2025",
        validUntil: "08.12.2028"
      },
      {
        fullName: "Odilbekova Samira Zafarjon qizi",
        type: "Milliy",
        name: "Multilevel",
        level: "B2",
        seriesNumber: "25BBA1344252OS",
        subject: "Ingliz tili",
        grade: "11-sinf",
        score: 56,
        issueDate: "19.03.2025",
        validUntil: "18.03.2027"
      },
      {
        fullName: "Sultonov Ahror Oybekovich",
        type: "Milliy",
        name: "Multilevel",
        level: "B1",
        seriesNumber: "26BBA1644808SA",
        subject: "Turk tili",
        grade: "11-sinf",
        score: 43,
        issueDate: "13.03.2026",
        validUntil: "12.03.2028"
      },
      {
        fullName: "Orziqulov Shamshod Sarvar o'g'li",
        type: "Milliy",
        name: "Milliy",
        level: "A",
        seriesNumber: "UZ26 751227",
        subject: "Matematika",
        grade: "11-sinf",
        score: "66.19",
        issueDate: "26.03.2026",
        validUntil: "25.03.2029"
      },
      {
        fullName: "Ashurov Javoxir Julibayevich",
        type: "SAT",
        name: "SAT",
        level: "1290",
        seriesNumber: "SAT-OFFICIAL",
        subject: "Matematika & Ingliz tili",
        grade: "11-sinf",
        score: "1290",
        issueDate: "04.10.2025"
      },
      {
        fullName: "Baxodirov Shamsiddin",
        type: "IELTS",
        name: "IELTS",
        level: "C1",
        seriesNumber: "26UZS14457BAXS004A",
        subject: "Ingliz tili",
        grade: "10-sinf",
        score: "7.0 (C1)",
        issueDate: "28.05.2026"
      },
      {
        fullName: "Qayumov Qodirbek",
        type: "Milliy",
        name: "Milliy",
        level: "C+",
        seriesNumber: "UZ26 980319",
        subject: "O'zbek tili va adabiyoti",
        grade: "10-sinf",
        score: "77.63",
        issueDate: "15.06.2026",
        validUntil: "14.06.2029"
      },
      {
        fullName: "Xudyberdiyeva Mubina",
        type: "Milliy",
        name: "Milliy",
        level: "B",
        seriesNumber: "UZ26 10003786",
        subject: "O'zbek tili va adabiyoti",
        grade: "10-sinf",
        score: "88.85",
        issueDate: "15.06.2026",
        validUntil: "14.06.2029"
      },
      {
        fullName: "To'ymurodova Jasmina",
        type: "Milliy",
        name: "Milliy",
        level: "B+",
        seriesNumber: "UZ26 955701",
        subject: "O'zbek tili va adabiyoti",
        grade: "10-sinf",
        score: "96.09",
        issueDate: "15.06.2026",
        validUntil: "14.06.2029"
      },
      {
        fullName: "Isroilova Robiyaxon",
        type: "Milliy",
        name: "Milliy",
        level: "B+",
        seriesNumber: "UZ26 1052432",
        subject: "O'zbek tili va adabiyoti",
        grade: "10-sinf",
        score: "97.92",
        issueDate: "15.06.2026",
        validUntil: "14.06.2029"
      },
      {
        fullName: "Djurayeva Samira",
        type: "Milliy",
        name: "Milliy",
        level: "A",
        seriesNumber: "UZ26 1127322",
        subject: "Rus tili va adabiyoti",
        grade: "10-sinf",
        score: "67.49",
        issueDate: "15.06.2026",
        validUntil: "14.06.2029"
      },
      {
        fullName: "Malikov Farrux Anorboy o'g'li",
        type: "Milliy",
        name: "Multilevel",
        level: "B2",
        seriesNumber: "25BBA1531951MF",
        subject: "Ingliz tili",
        grade: "7-sinf",
        score: 59,
        issueDate: "13.11.2025",
        validUntil: "12.11.2027"
      },
      {
        fullName: "Kamolova Malikaxon Jamoliddin qizi",
        type: "Milliy",
        name: "Multilevel",
        level: "B2",
        seriesNumber: "25BBA1557307KM",
        subject: "Ingliz tili",
        grade: "9-sinf",
        score: 54,
        issueDate: "12.12.2025",
        validUntil: "11.12.2027"
      }
    ],
    graduatesList: graduatesData2025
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
  { id: "m-1", name: "Guliston shahar 7-maktab", type: "school", latitude: 40.4897, longitude: 68.7845, address: "Guliston shahri, Sayxun ko'chasi, 12-uy", details: "Sig'im: 1100, Sifat ko'rsatkichi: 74.5%" },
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
  if (!district || district.schoolsCount === 0) return [];

  const districtName = district.name;
  const count = Math.min(district.schoolsCount, 6); // Keep it crisp and high performance
  
  const generated: SchoolPassport[] = [];
  for (let i = 1; i <= count; i++) {
    const schoolNum = i === 1 ? 1 : i === 2 ? i + 1 : i === 3 ? i + 4 : i === 4 ? i + 8 : i * 3 + 2;
    const baseSchool = { ...mockSchools[0] };
    generated.push({
      ...baseSchool,
      id: `school-dynamic-${districtId}-${schoolNum}`,
      number: `${schoolNum}`,
      name: `${districtName} ${schoolNum}-sonli umumta'lim maktabi`,
      districtId: districtId,
      address: `${districtName}, Mustaqillik ko'chasi, ${schoolNum * 2 + 3}-uy`,
      phone: `+998 67 22${schoolNum + 10}-12-34`,
      email: `${districtId}_maktab${schoolNum}@xtb.uz`,
      website: `https://${schoolNum}maktab-${districtId}.uz`,
      capacity: 500 + (schoolNum * 15),
      activeStudents: 450 + (schoolNum * i * 4),
      leaders: {
        director: {
          role: "Maktab Direktori",
          fullName: i % 2 === 0 ? "Karimov Anvar Jo'rayevich" : "Sultonov Mansur Abduvohidovich",
          photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150",
          education: "Oliy (Magistr, JDPU)",
          specialty: "Matematika / Informatika o'qituvchisi",
          experienceYear: 12 + i,
          phone: `+998 90 505-${schoolNum + 10}-15`,
          email: `director.${schoolNum}@xtb.uz`,
          receptionHours: "Seshanba: 09:00 - 12:00"
        },
        studyDeputy: {
          role: "O'quv ishlari bo'yicha direktor o'rinbosari",
          fullName: i % 2 === 0 ? "Ahmedova Gulnoza Baxtiyorovna" : "Ibragimova Dilfuza Rustamovna",
          photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150",
          education: "Oliy",
          specialty: "Ona tili va adabiyot",
          experienceYear: 10 + i,
          phone: `+998 93 412-15-20`,
          email: `deputy.${schoolNum}@xtb.uz`,
          receptionHours: "Payshanba: 14:00 - 17:00"
        },
        spiritualDeputy: baseSchool.leaders.spiritualDeputy,
        supplyDeputy: baseSchool.leaders.supplyDeputy
      }
    });
  }
  return generated;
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
  if (schoolId.includes("school-7")) {
    return "/src/assets/images/guliston_school_7_1783491082335.jpg";
  } else {
    // Backup image
    return "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80"; 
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


