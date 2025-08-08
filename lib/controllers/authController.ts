import { authService } from '../services/authService';
import { LoginFormData, SignupFormData, ForgotPasswordFormData, AuthUser, User } from '../types';

class AuthController {
  // Login user
  async login(credentials: LoginFormData): Promise<{ success: boolean; data?: AuthUser; error?: string }> {
    try {
      // Validate input
      if (!credentials.email || !credentials.password) {
        return {
          success: false,
          error: 'Email and password are required'
        };
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(credentials.email)) {
        return {
          success: false,
          error: 'Please enter a valid email address'
        };
      }

      // Validate password length
      if (credentials.password.length < 6) {
        return {
          success: false,
          error: 'Password must be at least 6 characters long'
        };
      }

      // Call service
      const response = await authService.login(credentials);
      
      if (response.success && response.data) {
        // Store auth data in localStorage (in a real app, you'd use secure storage)
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('refreshToken', response.data.refreshToken);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        return {
          success: true,
          data: response.data
        };
      } else {
        return {
          success: false,
          error: response.error || 'Login failed'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred'
      };
    }
  }

  // Demo login
  async demoLogin(): Promise<{ success: boolean; data?: AuthUser; error?: string }> {
    try {
      const response = await authService.demoLogin();
      
      if (response.success && response.data) {
        // Store auth data
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('refreshToken', response.data.refreshToken);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        return {
          success: true,
          data: response.data
        };
      } else {
        return {
          success: false,
          error: response.error || 'Demo login failed'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred'
      };
    }
  }

  // Social login
  async socialLogin(provider: 'google' | 'microsoft'): Promise<{ success: boolean; data?: AuthUser; error?: string }> {
    try {
      const response = await authService.socialLogin(provider);
      
      if (response.success && response.data) {
        // Store auth data
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('refreshToken', response.data.refreshToken);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        return {
          success: true,
          data: response.data
        };
      } else {
        return {
          success: false,
          error: response.error || `${provider} login failed`
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred'
      };
    }
  }

  // Register user
  async register(userData: SignupFormData): Promise<{ success: boolean; data?: AuthUser; error?: string }> {
    try {
      // Validate input
      if (!userData.firstName || !userData.lastName || !userData.email || !userData.password) {
        return {
          success: false,
          error: 'All fields are required'
        };
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userData.email)) {
        return {
          success: false,
          error: 'Please enter a valid email address'
        };
      }

      // Validate password length
      if (userData.password.length < 8) {
        return {
          success: false,
          error: 'Password must be at least 8 characters long'
        };
      }

      // Validate password confirmation
      if (userData.password !== userData.confirmPassword) {
        return {
          success: false,
          error: 'Passwords do not match'
        };
      }

      // Validate terms agreement
      if (!userData.agreeToTerms) {
        return {
          success: false,
          error: 'You must agree to the terms of service'
        };
      }

      // Call service
      const response = await authService.register(userData);
      
      if (response.success && response.data) {
        // Store auth data
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('refreshToken', response.data.refreshToken);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        return {
          success: true,
          data: response.data
        };
      } else {
        return {
          success: false,
          error: response.error || 'Registration failed'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred'
      };
    }
  }

  // Forgot password
  async forgotPassword(data: ForgotPasswordFormData): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      // Validate email
      if (!data.email) {
        return {
          success: false,
          error: 'Email is required'
        };
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        return {
          success: false,
          error: 'Please enter a valid email address'
        };
      }

      const response = await authService.forgotPassword(data);
      
      return {
        success: response.success,
        message: response.message,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred'
      };
    }
  }

  // Logout
  async logout(): Promise<{ success: boolean; message?: string; error?: string }> {
    try {
      // Clear auth data
      localStorage.removeItem('authToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      
      const response = await authService.logout();
      
      return {
        success: response.success,
        message: response.message,
        error: response.error
      };
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred'
      };
    }
  }

  // Get current user
  getCurrentUser(): User | null {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr) return null;
      
      return JSON.parse(userStr);
    } catch (error) {
      return null;
    }
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = localStorage.getItem('authToken');
    return !!token;
  }

  // Get auth token
  getAuthToken(): string | null {
    return localStorage.getItem('authToken');
  }

  // Refresh token
  async refreshToken(): Promise<{ success: boolean; token?: string; error?: string }> {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        return {
          success: false,
          error: 'No refresh token available'
        };
      }

      const response = await authService.refreshToken(refreshToken);
      
      if (response.success && response.data) {
        localStorage.setItem('authToken', response.data.token);
        return {
          success: true,
          token: response.data.token
        };
      } else {
        return {
          success: false,
          error: response.error || 'Token refresh failed'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred'
      };
    }
  }
}

export const authController = new AuthController();
