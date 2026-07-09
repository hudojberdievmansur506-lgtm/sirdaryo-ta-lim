/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DistrictMetric {
  id: string;
  name: string;
  schoolsCount: number;
  kindergartensCount: number;
  studentsCount: number;
  toddlersCount: number;
  teachersCount: number;
  leadersCount: number;
  universityEntranceRate: number; // percentage
  olympiadWinners: number;
  sportWinners: number;
  certifiedTeachersCount: number;
  educationQualityIndex: number; // 0 - 100
  rating: number; // rank
  publicSchoolsCount?: number;
  privateSchoolsCount?: number;
  publicKindergartensCount?: number;
  privateKindergartensCount?: number;
}

export interface Teacher {
  id: string;
  fullName: string;
  photo: string;
  birthDate: string;
  specialty: string;
  experienceYear: number;
  pedagogicalExperienceYear: number;
  category: "Oliy" | "Birinchi" | "Ikkinchi" | "Mutaxassis";
  attestationScore: number;
  nextAttestationDate: string;
  awards: string[];
  certifications: string[]; // IELTS, CEFR, etc.
  scientificPublications: {
    articles: number;
    monographs: number;
    guides: number;
    patents: number;
  };
  salary: number;
  lastTrainingDate: string;
  trainingCourseName: string;
}

export interface SchoolLeader {
  role: string;
  fullName: string;
  photo: string;
  education: string;
  specialty: string;
  experienceYear: number;
  phone: string;
  email: string;
  receptionHours: string;
}

export interface Club {
  name: string;
  category: "fan" | "it" | "sport";
  participantsCount: number;
  leader: string;
  achievements: string;
}

export interface GraduateHistory {
  year: number;
  totalGraduates: number;
  universityEntered: number;
  grantCount: number;
  contractCount: number;
  foreignUniversityCount: number;
  vocationalCount: number;
  employedCount: number;
  unemployedCount: number;
}

export interface SchoolAchievement {
  studentName: string;
  grade: string;
  achievement: string;
  type: "academic" | "sport";
  date?: string;
  rank: number | string;
}

export interface StudentCertificate {
  fullName: string;
  type: string;
  name: string;
  level: string;
  seriesNumber: string;
  subject: string;
  grade: string;
  score: string | number;
  issueDate?: string;
  validUntil?: string;
  jshir?: string;
}

export interface GraduateDetail {
  fullName: string;
  city: string;
  schoolName: string;
  documentSeries: string;
  pinfl: string;
  address: string;
  phone: string;
  note: string;
}

export interface GraduateCertificateStats {
  grade: string;
  totalGraduates: number;
  appliedToOtm?: number;
  totalCertificates: number;
  earlyOtmAdmissionCount?: number;
  certCount1: number;
  certCount2?: number;
  certCount3?: number;
  certCount4?: number;
}

export interface SchoolPassport {
  id: string;
  number: string;
  name: string;
  districtId: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  latitude: number;
  longitude: number;
  establishedYear: number;
  capacity: number;
  activeStudents: number;
  
  // Leadership
  leaders: {
    director: SchoolLeader;
    studyDeputy: SchoolLeader;
    spiritualDeputy: SchoolLeader;
    supplyDeputy: SchoolLeader;
  };
  
  // Student dynamics
  studentStats: {
    girls: number;
    boys: number;
    disabled: number;
    sociallyNeedy: number;
    temirDaftar: number;
    yoshlarDaftar: number;
    gradeDistribution: Record<number, number>; // 1 to 11
  };
  
  // Educational indicators
  academicStats: {
    attendanceRate: number; // %
    gpa: number; // out of 5
    qualityRate: number; // %
    educationalEventsCount: number;
    giftedStudentsCount: number;
    preventionListCount: number;
  };
  
  // Languages
  languages: {
    name: string;
    groupsCount: number;
    studentsCount: number;
    teachersCount: number;
    certificateCount: number;
  }[];
  
  // Deep subjects
  deepSubjects: string[]; // e.g. ["Matematika", "Informatika"]
  
  // Clubs
  clubs: Club[];
  
  // Teachers statistics
  teachers: Teacher[];
  vacanciesCount: number;
  youngSpecialistsCount: number;
  mastersCount: number;
  phdCount: number;
  dscCount: number;
  retirementAgeCount: number;
  
  // Attestation details
  attestationStats: {
    passedCount: number;
    failedCount: number;
    averageScore: number;
  };
  
  // Professional trainings
  professionalTrainings: {
    activeCount: number;
    expiredCertificatesCount: number;
    notTrainedCount: number;
    internationalCertificatesCount: number;
  };
  
  // Graduate stats last 5 years
  graduatesHistory: GraduateHistory[];
  
  // Material base
  facilities: {
    computers: number;
    laptops: number;
    interactiveBoards: number;
    projectors: number;
    laboratoriesCount: number;
    hasLibrary: boolean;
    hasSportHall: boolean;
    hasWifi: boolean;
    serversCount: number;
    equippedRate: number; // %
  };
  
  conditions: {
    electricityStatus: "Yaxshi" | "O'rtacha" | "Ta'mirtalab";
    waterStatus: "Yaxshi" | "O'rtacha" | "Ta'mirtalab";
    heatingStatus: "Yaxshi" | "O'rtacha" | "Ta'mirtalab";
    hasCanteen: boolean;
    hasMedicalRoom: boolean;
    hasLibraryAccess: boolean;
    internetSpeedMbps: number;
  };
  
  security: {
    camerasCount: number;
    hasGuard: boolean;
    hasFireSystem: boolean;
    hasEvacuationPlan: boolean;
    hasMedicalPoint: boolean;
    securityIndex: number; // %
  };
  
  // Library module
  library: {
    totalBooks: number;
    ebooksCount: number;
    readingRating: number; // score
  };
  
  // Psychological service
  psychology: {
    hasPsychologist: boolean;
    diagnosedStudentsCount: number;
    riskGroupCount: number;
    monitoringSessionsCount: number;
  };
  
  // Financial
  finance: {
    budgetAnnualUzs: number;
    sponsorFundingUzs: number;
    expensesYtdUzs: number;
    needsRepair: boolean;
  };

  // Documents
  documents: {
    charterUrl: string;
    licenseUrl: string;
    ordersCount: number;
    reportsCount: number;
  };

  // Scanned official fields from image
  locationType?: string;
  lastRepairedYear?: number;
  lastRepairedType?: string;
  buildingStatus?: string;
  shiftsCount?: number;
  totalTeachersCount?: number;
  oliyTeachersCount?: number;
  specialClassroomsStatus?: string;
  internalControlStudents?: string[];
  detailedCameras?: {
    ptz: number;
    classrooms: number;
    corridor: number;
    outside: number;
  };
  achievements?: SchoolAchievement[];
  studentCertificates?: StudentCertificate[];
  graduateCertificateStats?: GraduateCertificateStats[];
  graduatesList?: GraduateDetail[];
}

export interface KindergartenPassport {
  id: string;
  name: string;
  districtId: string;
  address: string;
  director: string;
  phone: string;
  capacity: number;
  activeChildren: number;
  
  ageGroups: {
    age3: number;
    age4: number;
    age5: number;
    age6: number;
  };
  
  staff: {
    educators: number;
    assistantEducators: number;
    musicLeaders: number;
    psychologists: number;
    speechTherapists: number;
    nurses: number;
  };
  
  schoolPreparationScore: {
    speechDevelopment: number; // 0-100
    physicalDevelopment: number; // 0-100
    logicalThinking: number; // 0-100
    psychologicalReady: number; // 0-100
  };
  
  nutrition: {
    menuType: string;
    hasCanteen: boolean;
    sanitationRating: number; // 0-100
  };
  
  facilities: {
    playgroundsCount: number;
    hasEquipment: boolean;
    modernFurnitureRate: number; // %
    toysSafetyIndex: number; // %
  };
  
  parentFeedback: {
    applicationsCount: number;
    surveyResponsesCount: number;
    satisfactionRate: number; // %
  };
  
  finance: {
    budgetAnnualUzs: number;
    sponsorFundingUzs: number;
    expensesYtdUzs: number;
    needsRepair: boolean;
  };
}

export interface AIRecommendation {
  type: "warning" | "opportunity" | "forecast" | "success";
  title: string;
  targetUnit: string; // school/district
  text: string;
  confidence: number; // %
  value: string;
}

export interface GISMarker {
  id: string;
  name: string;
  type: "school" | "kindergarten" | "sport" | "library" | "it_center";
  latitude: number;
  longitude: number;
  address: string;
  details: string;
}

export interface UserRoleSchema {
  id: string;
  name: string;
  code: string;
  description: string;
}
