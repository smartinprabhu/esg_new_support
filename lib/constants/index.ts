// API Constants
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    RESET_PASSWORD: '/api/auth/reset-password',
    VERIFY_EMAIL: '/api/auth/verify-email'
  },
  ESG: {
    STANDARDS: '/api/esg/standards',
    GOALS: '/api/esg/goals',
    DATA: '/api/esg/data',
    REPORTS: '/api/esg/reports',
    GENERATE_REPORT: '/api/esg/reports/generate'
  },
  NOTIFICATIONS: {
    LIST: '/api/notifications',
    MARK_READ: '/api/notifications/mark-read',
    MARK_ALL_READ: '/api/notifications/mark-all-read',
    DELETE: '/api/notifications/delete',
    UNREAD_COUNT: '/api/notifications/unread-count'
  },
  USER: {
    PROFILE: '/api/user/profile',
    SETTINGS: '/api/user/settings',
    PREFERENCES: '/api/user/preferences'
  }
} as const;

// Navigation Constants
export const NAVIGATION = {
  MAIN: [
    { name: 'Home', href: '/', icon: 'ri-home-line' },
    { name: 'Planning', href: '/planning', icon: 'ri-target-line' },
    { name: 'Implementation', href: '/implementation', icon: 'ri-settings-line' },
    { name: 'Monitoring', href: '/monitoring', icon: 'ri-monitor-line' },
    { name: 'Reporting', href: '/reporting', icon: 'ri-file-chart-line' }
  ],
  AUTH: [
    { name: 'Sign In', href: '/login', icon: 'ri-login-box-line' },
    { name: 'Sign Up', href: '/signup', icon: 'ri-user-add-line' },
    { name: 'Forgot Password', href: '/forgot-password', icon: 'ri-lock-line' }
  ]
} as const;

// ESG Standards
export const ESG_STANDARDS = {
  GRI: {
    id: 'gri',
    name: 'GRI Standards',
    description: 'Global Reporting Initiative - Most widely used sustainability reporting standard',
    color: 'emerald'
  },
  BRSR: {
    id: 'brsr',
    name: 'BRSR (India)',
    description: 'Business Responsibility and Sustainability Reporting for listed companies',
    color: 'blue'
  },
  GRESB: {
    id: 'gresb',
    name: 'GRESB Standards',
    description: 'Global Real Estate Sustainability Benchmark - Real estate and infrastructure ESG assessment',
    color: 'purple'
  },
  ADX: {
    id: 'adx',
    name: 'ADX ESG (UAE)',
    description: 'Abu Dhabi Securities Exchange ESG reporting requirements for UAE listed companies',
    color: 'orange'
  }
} as const;

// Report Formats
export const REPORT_FORMATS = {
  COMPREHENSIVE: {
    id: 'comprehensive',
    name: 'Comprehensive Report',
    description: 'Full detailed report with all metrics and narratives',
    pages: '50-80 pages'
  },
  EXECUTIVE: {
    id: 'executive',
    name: 'Executive Summary',
    description: 'High-level overview with key highlights and KPIs',
    pages: '10-15 pages'
  },
  REGULATORY: {
    id: 'regulatory',
    name: 'Regulatory Filing',
    description: 'Compliance-focused report for regulatory submission',
    pages: '30-50 pages'
  }
} as const;

// Report Periods
export const REPORT_PERIODS = [
  { id: 'annual-2024', name: 'Annual 2024', value: 'annual-2024' },
  { id: 'annual-2023', name: 'Annual 2023', value: 'annual-2023' },
  { id: 'q4-2024', name: 'Q4 2024', value: 'q4-2024' },
  { id: 'q3-2024', name: 'Q3 2024', value: 'q3-2024' }
] as const;

// User Roles
export const USER_ROLES = [
  { id: 'sustainability-manager', name: 'Sustainability Manager', description: 'Oversee ESG strategy and implementation' },
  { id: 'esg-analyst', name: 'ESG Analyst', description: 'Analyze and report on ESG performance' },
  { id: 'compliance-officer', name: 'Compliance Officer', description: 'Ensure regulatory compliance' },
  { id: 'executive', name: 'Executive/C-Suite', description: 'Senior leadership and decision making' },
  { id: 'consultant', name: 'Consultant', description: 'External ESG advisor' },
  { id: 'other', name: 'Other', description: 'Other role in ESG management' }
] as const;

// ESG Categories
export const ESG_CATEGORIES = {
  ENVIRONMENTAL: {
    id: 'environmental',
    name: 'Environmental',
    description: 'Environmental impact and sustainability',
    color: 'emerald',
    icon: 'ri-leaf-line'
  },
  SOCIAL: {
    id: 'social',
    name: 'Social',
    description: 'Social responsibility and human capital',
    color: 'blue',
    icon: 'ri-team-line'
  },
  GOVERNANCE: {
    id: 'governance',
    name: 'Governance',
    description: 'Corporate governance and ethics',
    color: 'purple',
    icon: 'ri-shield-check-line'
  }
} as const;

// Goal Status
export const GOAL_STATUS = {
  ON_TRACK: {
    id: 'on-track',
    name: 'On Track',
    color: 'emerald',
    icon: 'ri-check-line'
  },
  AT_RISK: {
    id: 'at-risk',
    name: 'At Risk',
    color: 'yellow',
    icon: 'ri-alert-line'
  },
  BEHIND: {
    id: 'behind',
    name: 'Behind',
    color: 'red',
    icon: 'ri-error-warning-line'
  }
} as const;

// Notification Types
export const NOTIFICATION_TYPES = {
  INFO: {
    id: 'info',
    name: 'Information',
    color: 'blue',
    icon: 'ri-information-line'
  },
  SUCCESS: {
    id: 'success',
    name: 'Success',
    color: 'emerald',
    icon: 'ri-check-line'
  },
  WARNING: {
    id: 'warning',
    name: 'Warning',
    color: 'yellow',
    icon: 'ri-alert-line'
  },
  ERROR: {
    id: 'error',
    name: 'Error',
    color: 'red',
    icon: 'ri-error-warning-line'
  }
} as const;

// Theme Colors
export const THEME_COLORS = {
  PRIMARY: {
    emerald: {
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#10b981',
      600: '#059669',
      700: '#047857',
      800: '#065f46',
      900: '#064e3b'
    }
  },
  SECONDARY: {
    blue: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a'
    }
  }
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  REFRESH_TOKEN: 'refreshToken',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
  NOTIFICATIONS: 'notifications',
  SETTINGS: 'settings'
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied. You do not have permission to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  SERVER_ERROR: 'An internal server error occurred. Please try again later.',
  TIMEOUT_ERROR: 'Request timed out. Please try again.',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.'
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Login successful. Welcome back!',
  LOGOUT: 'Logout successful. See you next time!',
  REGISTER: 'Registration successful. Welcome to ESGone Support!',
  PASSWORD_RESET: 'Password reset email sent successfully.',
  PROFILE_UPDATE: 'Profile updated successfully.',
  SETTINGS_UPDATE: 'Settings updated successfully.',
  REPORT_GENERATED: 'Report generated successfully.',
  GOAL_UPDATED: 'Goal updated successfully.',
  NOTIFICATION_MARKED_READ: 'Notification marked as read.',
  NOTIFICATION_DELETED: 'Notification deleted successfully.'
} as const;

// Validation Rules
export const VALIDATION_RULES = {
  EMAIL: {
    required: 'Email is required',
    format: 'Please enter a valid email address'
  },
  PASSWORD: {
    required: 'Password is required',
    minLength: 'Password must be at least 8 characters long',
    complexity: 'Password must contain uppercase, lowercase, and number'
  },
  NAME: {
    required: 'Name is required',
    minLength: 'Name must be at least 2 characters long'
  },
  COMPANY: {
    required: 'Company name is required'
  },
  ROLE: {
    required: 'Role is required'
  }
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100]
} as const;

// Date Formats
export const DATE_FORMATS = {
  SHORT: 'MMM dd, yyyy',
  LONG: 'MMMM dd, yyyy',
  TIME: 'MMM dd, yyyy HH:mm',
  ISO: 'yyyy-MM-dd'
} as const;
