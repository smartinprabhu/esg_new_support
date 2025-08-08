import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginPage from '../../app/login/page'

// Mock the auth controller
jest.mock('../../lib/controllers/authController', () => ({
  authController: {
    login: jest.fn(),
    demoLogin: jest.fn(),
    socialLogin: jest.fn(),
  },
}))

// Mock Next.js router
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

describe('LoginPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders login form correctly', () => {
    render(<LoginPage />)
    
    // Check for main elements
    expect(screen.getByText('Welcome Back')).toBeInTheDocument()
    expect(screen.getByText('Sign in to your ESG dashboard')).toBeInTheDocument()
    expect(screen.getByText('Try Demo Account')).toBeInTheDocument()
    expect(screen.getByText('Sign In')).toBeInTheDocument()
    
    // Check for form inputs
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('displays social login buttons', () => {
    render(<LoginPage />)
    
    expect(screen.getByText('Google')).toBeInTheDocument()
    expect(screen.getByText('Microsoft')).toBeInTheDocument()
  })

  it('shows password when toggle button is clicked', async () => {
    const user = userEvent.setup()
    render(<LoginPage />)
    
    const passwordInput = screen.getByLabelText(/password/i)
    const toggleButton = screen.getByRole('button', { name: '' }) // Eye icon button
    
    expect(passwordInput).toHaveAttribute('type', 'password')
    
    await user.click(toggleButton)
    
    expect(passwordInput).toHaveAttribute('type', 'text')
  })

  it('handles email login form submission', async () => {
    const user = userEvent.setup()
    const { authController } = require('../../lib/controllers/authController')
    
    authController.login.mockResolvedValue({
      success: true,
      data: { user: { id: '1', email: 'test@example.com' } }
    })
    
    render(<LoginPage />)
    
    const emailInput = screen.getByLabelText(/email address/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(authController.login).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
        rememberMe: false
      })
    })
  })

  it('handles demo login', async () => {
    const user = userEvent.setup()
    const { authController } = require('../../lib/controllers/authController')
    
    authController.demoLogin.mockResolvedValue({
      success: true,
      data: { user: { id: 'demo-1', email: 'demo@esgone.com' } }
    })
    
    render(<LoginPage />)
    
    const demoButton = screen.getByRole('button', { name: /try demo account/i })
    await user.click(demoButton)
    
    await waitFor(() => {
      expect(authController.demoLogin).toHaveBeenCalled()
    })
  })

  it('handles social login', async () => {
    const user = userEvent.setup()
    const { authController } = require('../../lib/controllers/authController')
    
    authController.socialLogin.mockResolvedValue({
      success: true,
      data: { user: { id: 'social-1', email: 'social@google.com' } }
    })
    
    render(<LoginPage />)
    
    const googleButton = screen.getByRole('button', { name: /google/i })
    await user.click(googleButton)
    
    await waitFor(() => {
      expect(authController.socialLogin).toHaveBeenCalledWith('google')
    })
  })

  it('displays error message on login failure', async () => {
    const user = userEvent.setup()
    const { authController } = require('../../lib/controllers/authController')
    
    authController.login.mockResolvedValue({
      success: false,
      error: 'Invalid credentials'
    })
    
    render(<LoginPage />)
    
    const emailInput = screen.getByLabelText(/email address/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })
    
    await user.type(emailInput, 'invalid@example.com')
    await user.type(passwordInput, 'wrongpassword')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument()
    })
  })

  it('validates email format', async () => {
    const user = userEvent.setup()
    render(<LoginPage />)
    
    const emailInput = screen.getByLabelText(/email address/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })
    
    await user.type(emailInput, 'invalid-email')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument()
    })
  })

  it('shows loading state during login', async () => {
    const user = userEvent.setup()
    const { authController } = require('../../lib/controllers/authController')
    
    // Mock a delayed response
    authController.login.mockImplementation(() => 
      new Promise(resolve => setTimeout(() => resolve({ success: true }), 100))
    )
    
    render(<LoginPage />)
    
    const emailInput = screen.getByLabelText(/email address/i)
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /sign in/i })
    
    await user.type(emailInput, 'test@example.com')
    await user.type(passwordInput, 'password123')
    await user.click(submitButton)
    
    // Check for loading spinner
    expect(screen.getByRole('button', { name: /sign in/i })).toBeDisabled()
  })

  it('navigates to signup page when link is clicked', async () => {
    const user = userEvent.setup()
    render(<LoginPage />)
    
    const signupLink = screen.getByRole('link', { name: /sign up/i })
    await user.click(signupLink)
    
    expect(signupLink).toHaveAttribute('href', '/signup')
  })

  it('navigates to forgot password page when link is clicked', async () => {
    const user = userEvent.setup()
    render(<LoginPage />)
    
    const forgotPasswordLink = screen.getByRole('link', { name: /forgot password/i })
    await user.click(forgotPasswordLink)
    
    expect(forgotPasswordLink).toHaveAttribute('href', '/forgot-password')
  })
})
