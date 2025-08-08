import { LoginFormData, SignupFormData, ForgotPasswordFormData, AuthUser, User, ApiResponse } from '../types';

class AuthService {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL || '/api';

  // Login user
  async login(credentials: LoginFormData): Promise<ApiResponse<AuthUser>> {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock successful login
      const mockUser: User = {
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        email: credentials.email,
        role: 'ESG Manager',
        company: 'TechCorp Industries',
        avatar: '/avatars/john-doe.jpg',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date()
      };

      const mockAuthUser: AuthUser = {
        user: mockUser,
        token: 'mock-jwt-token',
        refreshToken: 'mock-refresh-token'
      };

      return {
        success: true,
        data: mockAuthUser,
        message: 'Login successful'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Login failed. Please check your credentials.'
      };
    }
  }

  // Demo login
  async demoLogin(): Promise<ApiResponse<AuthUser>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser: User = {
        id: 'demo-1',
        firstName: 'Demo',
        lastName: 'User',
        email: 'demo@esgone.com',
        role: 'ESG Analyst',
        company: 'Demo Company',
        avatar: '/avatars/demo-user.jpg',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date()
      };

      const mockAuthUser: AuthUser = {
        user: mockUser,
        token: 'demo-jwt-token',
        refreshToken: 'demo-refresh-token'
      };

      return {
        success: true,
        data: mockAuthUser,
        message: 'Demo login successful'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Demo login failed'
      };
    }
  }

  // Social login
  async socialLogin(provider: 'google' | 'microsoft'): Promise<ApiResponse<AuthUser>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockUser: User = {
        id: `social-${provider}-1`,
        firstName: 'Social',
        lastName: 'User',
        email: `social@${provider}.com`,
        role: 'ESG Manager',
        company: 'Social Company',
        avatar: `/avatars/social-${provider}.jpg`,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date()
      };

      const mockAuthUser: AuthUser = {
        user: mockUser,
        token: `${provider}-jwt-token`,
        refreshToken: `${provider}-refresh-token`
      };

      return {
        success: true,
        data: mockAuthUser,
        message: `${provider} login successful`
      };
    } catch (error) {
      return {
        success: false,
        error: `${provider} login failed`
      };
    }
  }

  // Register user
  async register(userData: SignupFormData): Promise<ApiResponse<AuthUser>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockUser: User = {
        id: 'new-user-1',
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        role: userData.role,
        company: userData.company,
        avatar: '/avatars/default.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const mockAuthUser: AuthUser = {
        user: mockUser,
        token: 'new-user-jwt-token',
        refreshToken: 'new-user-refresh-token'
      };

      return {
        success: true,
        data: mockAuthUser,
        message: 'Registration successful'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Registration failed. Please try again.'
      };
    }
  }

  // Forgot password
  async forgotPassword(data: ForgotPasswordFormData): Promise<ApiResponse<null>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      return {
        success: true,
        message: 'Password reset email sent successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to send password reset email'
      };
    }
  }

  // Reset password
  async resetPassword(token: string, newPassword: string): Promise<ApiResponse<null>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      return {
        success: true,
        message: 'Password reset successful'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Password reset failed'
      };
    }
  }

  // Logout
  async logout(): Promise<ApiResponse<null>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return {
        success: true,
        message: 'Logout successful'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Logout failed'
      };
    }
  }

  // Refresh token
  async refreshToken(refreshToken: string): Promise<ApiResponse<{ token: string }>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        success: true,
        data: { token: 'new-jwt-token' },
        message: 'Token refreshed successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: 'Token refresh failed'
      };
    }
  }

  // Get current user
  async getCurrentUser(): Promise<ApiResponse<User>> {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockUser: User = {
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@company.com',
        role: 'ESG Manager',
        company: 'TechCorp Industries',
        avatar: '/avatars/john-doe.jpg',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date()
      };

      return {
        success: true,
        data: mockUser
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to get user data'
      };
    }
  }
}

export const authService = new AuthService();
