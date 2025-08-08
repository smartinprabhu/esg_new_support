// User Types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  company: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthUser {
  user: User;
  token: string;
  refreshToken: string;
}

// ESG Types
export interface ESGStandard {
  id: string;
  name: string;
  description: string;
  readiness: number;
  selected: boolean;
  subsections: ESGSubsection[];
}

export interface ESGSubsection {
  id: string;
  name: string;
  description: string;
  readiness: number;
}

export interface ESGGoal {
  id: string;
  title: string;
  description: string;
  category: 'environmental' | 'social' | 'governance';
  target: number;
  current: number;
  unit: string;
  deadline: Date;
  status: 'on-track' | 'at-risk' | 'behind';
  progress: number;
}

export interface ESGReport {
  id: string;
  title: string;
  standard: string;
  period: string;
  format: string;
  status: 'draft' | 'generating' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

export interface ESGData {
  environmental: {
    energyConsumption: number;
    carbonEmissions: number;
    waterUsage: number;
    wasteGenerated: number;
    renewableEnergy: number;
  };
  social: {
    employeeCount: number;
    genderDiversity: number;
    trainingHours: number;
    communityInvestment: number;
    healthIncidents: number;
  };
  governance: {
    boardDiversity: number;
    ethicsTraining: number;
    complianceScore: number;
    stakeholderEngagement: number;
    transparencyScore: number;
  };
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  company: string;
  role: string;
  agreeToTerms: boolean;
}

export interface ForgotPasswordFormData {
  email: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Navigation Types
export interface NavigationItem {
  name: string;
  href: string;
  icon?: string;
  badge?: number;
}

// Notification Types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Date;
}

// Settings Types
export interface UserSettings {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  dashboard: {
    defaultView: string;
    refreshInterval: number;
  };
}
