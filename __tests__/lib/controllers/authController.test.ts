import { authController } from '../../../lib/controllers/authController'
import { authService } from '../../../lib/services/authService'

// Mock the auth service
jest.mock('../../../lib/services/authService', () => ({
  authService: {
    login: jest.fn(),
    demoLogin: jest.fn(),
    socialLogin: jest.fn(),
    register: jest.fn(),
    forgotPassword: jest.fn(),
    logout: jest.fn(),
    refreshToken: jest.fn(),
    getCurrentUser: jest.fn(),
  },
}))

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
global.localStorage = localStorageMock

describe('AuthController', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('login', () => {
    it('should successfully login with valid credentials', async () => {
      const mockAuthUser = {
        user: { id: '1', email: 'test@example.com' },
        token: 'mock-token',
        refreshToken: 'mock-refresh-token'
      }

      ;(authService.login as jest.Mock).mockResolvedValue({
        success: true,
        data: mockAuthUser
      })

      const result = await authController.login({
        email: 'test@example.com',
        password: 'password123',
        rememberMe: false
      })

      expect(result.success).toBe(true)
      expect(result.data).toEqual(mockAuthUser)
      expect(localStorage.setItem).toHaveBeenCalledWith('authToken', 'mock-token')
      expect(localStorage.setItem).toHaveBeenCalledWith('refreshToken', 'mock-refresh-token')
      expect(localStorage.setItem).toHaveBeenCalledWith('user', JSON.stringify(mockAuthUser.user))
    })

    it('should return error for missing email', async () => {
      const result = await authController.login({
        email: '',
        password: 'password123',
        rememberMe: false
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('Email and password are required')
    })

    it('should return error for missing password', async () => {
      const result = await authController.login({
        email: 'test@example.com',
        password: '',
        rememberMe: false
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('Email and password are required')
    })

    it('should return error for invalid email format', async () => {
      const result = await authController.login({
        email: 'invalid-email',
        password: 'password123',
        rememberMe: false
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('Please enter a valid email address')
    })

    it('should return error for short password', async () => {
      const result = await authController.login({
        email: 'test@example.com',
        password: '123',
        rememberMe: false
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('Password must be at least 6 characters long')
    })

    it('should handle service error', async () => {
      ;(authService.login as jest.Mock).mockResolvedValue({
        success: false,
        error: 'Invalid credentials'
      })

      const result = await authController.login({
        email: 'test@example.com',
        password: 'password123',
        rememberMe: false
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('Invalid credentials')
    })
  })

  describe('demoLogin', () => {
    it('should successfully perform demo login', async () => {
      const mockAuthUser = {
        user: { id: 'demo-1', email: 'demo@esgone.com' },
        token: 'demo-token',
        refreshToken: 'demo-refresh-token'
      }

      ;(authService.demoLogin as jest.Mock).mockResolvedValue({
        success: true,
        data: mockAuthUser
      })

      const result = await authController.demoLogin()

      expect(result.success).toBe(true)
      expect(result.data).toEqual(mockAuthUser)
      expect(localStorage.setItem).toHaveBeenCalledWith('authToken', 'demo-token')
      expect(localStorage.setItem).toHaveBeenCalledWith('refreshToken', 'demo-refresh-token')
    })

    it('should handle demo login error', async () => {
      ;(authService.demoLogin as jest.Mock).mockResolvedValue({
        success: false,
        error: 'Demo login failed'
      })

      const result = await authController.demoLogin()

      expect(result.success).toBe(false)
      expect(result.error).toBe('Demo login failed')
    })
  })

  describe('socialLogin', () => {
    it('should successfully perform Google login', async () => {
      const mockAuthUser = {
        user: { id: 'social-1', email: 'social@google.com' },
        token: 'google-token',
        refreshToken: 'google-refresh-token'
      }

      ;(authService.socialLogin as jest.Mock).mockResolvedValue({
        success: true,
        data: mockAuthUser
      })

      const result = await authController.socialLogin('google')

      expect(result.success).toBe(true)
      expect(result.data).toEqual(mockAuthUser)
      expect(authService.socialLogin).toHaveBeenCalledWith('google')
    })

    it('should successfully perform Microsoft login', async () => {
      const mockAuthUser = {
        user: { id: 'social-2', email: 'social@microsoft.com' },
        token: 'microsoft-token',
        refreshToken: 'microsoft-refresh-token'
      }

      ;(authService.socialLogin as jest.Mock).mockResolvedValue({
        success: true,
        data: mockAuthUser
      })

      const result = await authController.socialLogin('microsoft')

      expect(result.success).toBe(true)
      expect(result.data).toEqual(mockAuthUser)
      expect(authService.socialLogin).toHaveBeenCalledWith('microsoft')
    })
  })

  describe('register', () => {
    it('should successfully register with valid data', async () => {
      const mockAuthUser = {
        user: { id: 'new-user-1', email: 'new@example.com' },
        token: 'new-token',
        refreshToken: 'new-refresh-token'
      }

      ;(authService.register as jest.Mock).mockResolvedValue({
        success: true,
        data: mockAuthUser
      })

      const result = await authController.register({
        firstName: 'John',
        lastName: 'Doe',
        email: 'new@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        company: 'Test Company',
        role: 'sustainability-manager',
        agreeToTerms: true
      })

      expect(result.success).toBe(true)
      expect(result.data).toEqual(mockAuthUser)
    })

    it('should return error for missing required fields', async () => {
      const result = await authController.register({
        firstName: '',
        lastName: 'Doe',
        email: 'new@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        company: 'Test Company',
        role: 'sustainability-manager',
        agreeToTerms: true
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('All fields are required')
    })

    it('should return error for invalid email format', async () => {
      const result = await authController.register({
        firstName: 'John',
        lastName: 'Doe',
        email: 'invalid-email',
        password: 'password123',
        confirmPassword: 'password123',
        company: 'Test Company',
        role: 'sustainability-manager',
        agreeToTerms: true
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('Please enter a valid email address')
    })

    it('should return error for short password', async () => {
      const result = await authController.register({
        firstName: 'John',
        lastName: 'Doe',
        email: 'new@example.com',
        password: '123',
        confirmPassword: '123',
        company: 'Test Company',
        role: 'sustainability-manager',
        agreeToTerms: true
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('Password must be at least 8 characters long')
    })

    it('should return error for password mismatch', async () => {
      const result = await authController.register({
        firstName: 'John',
        lastName: 'Doe',
        email: 'new@example.com',
        password: 'password123',
        confirmPassword: 'different123',
        company: 'Test Company',
        role: 'sustainability-manager',
        agreeToTerms: true
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('Passwords do not match')
    })

    it('should return error for missing terms agreement', async () => {
      const result = await authController.register({
        firstName: 'John',
        lastName: 'Doe',
        email: 'new@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        company: 'Test Company',
        role: 'sustainability-manager',
        agreeToTerms: false
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('You must agree to the terms of service')
    })
  })

  describe('forgotPassword', () => {
    it('should successfully send password reset email', async () => {
      ;(authService.forgotPassword as jest.Mock).mockResolvedValue({
        success: true,
        message: 'Password reset email sent successfully'
      })

      const result = await authController.forgotPassword({
        email: 'test@example.com'
      })

      expect(result.success).toBe(true)
      expect(result.message).toBe('Password reset email sent successfully')
    })

    it('should return error for missing email', async () => {
      const result = await authController.forgotPassword({
        email: ''
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('Email is required')
    })

    it('should return error for invalid email format', async () => {
      const result = await authController.forgotPassword({
        email: 'invalid-email'
      })

      expect(result.success).toBe(false)
      expect(result.error).toBe('Please enter a valid email address')
    })
  })

  describe('logout', () => {
    it('should successfully logout', async () => {
      ;(authService.logout as jest.Mock).mockResolvedValue({
        success: true,
        message: 'Logout successful'
      })

      const result = await authController.logout()

      expect(result.success).toBe(true)
      expect(result.message).toBe('Logout successful')
      expect(localStorage.removeItem).toHaveBeenCalledWith('authToken')
      expect(localStorage.removeItem).toHaveBeenCalledWith('refreshToken')
      expect(localStorage.removeItem).toHaveBeenCalledWith('user')
    })
  })

  describe('getCurrentUser', () => {
    it('should return current user from localStorage', () => {
      const mockUser = { id: '1', email: 'test@example.com' }
      localStorage.getItem.mockReturnValue(JSON.stringify(mockUser))

      const result = authController.getCurrentUser()

      expect(result).toEqual(mockUser)
    })

    it('should return null when no user in localStorage', () => {
      localStorage.getItem.mockReturnValue(null)

      const result = authController.getCurrentUser()

      expect(result).toBeNull()
    })
  })

  describe('isAuthenticated', () => {
    it('should return true when auth token exists', () => {
      localStorage.getItem.mockReturnValue('mock-token')

      const result = authController.isAuthenticated()

      expect(result).toBe(true)
    })

    it('should return false when no auth token exists', () => {
      localStorage.getItem.mockReturnValue(null)

      const result = authController.isAuthenticated()

      expect(result).toBe(false)
    })
  })

  describe('getAuthToken', () => {
    it('should return auth token from localStorage', () => {
      localStorage.getItem.mockReturnValue('mock-token')

      const result = authController.getAuthToken()

      expect(result).toBe('mock-token')
    })

    it('should return null when no auth token exists', () => {
      localStorage.getItem.mockReturnValue(null)

      const result = authController.getAuthToken()

      expect(result).toBeNull()
    })
  })

  describe('refreshToken', () => {
    it('should successfully refresh token', async () => {
      localStorage.getItem.mockReturnValue('mock-refresh-token')

      ;(authService.refreshToken as jest.Mock).mockResolvedValue({
        success: true,
        data: { token: 'new-token' }
      })

      const result = await authController.refreshToken()

      expect(result.success).toBe(true)
      expect(result.token).toBe('new-token')
      expect(localStorage.setItem).toHaveBeenCalledWith('authToken', 'new-token')
    })

    it('should return error when no refresh token exists', async () => {
      localStorage.getItem.mockReturnValue(null)

      const result = await authController.refreshToken()

      expect(result.success).toBe(false)
      expect(result.error).toBe('No refresh token available')
    })
  })
})
