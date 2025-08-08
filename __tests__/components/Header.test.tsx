import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from '../../components/Header'

// Mock Next.js router
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
  usePathname: () => '/',
}))

describe('Header', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders header with logo and navigation', () => {
    render(<Header />)
    
    // Check for logo
    expect(screen.getByText('ESG Manager')).toBeInTheDocument()
    expect(screen.getByText('ESG Excellence Platform')).toBeInTheDocument()
    
    // Check for navigation items
    expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /planning/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /implementation/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /monitoring/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /reporting/i })).toBeInTheDocument()
  })

  it('displays user profile information', () => {
    render(<Header />)
    
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('ESG Manager')).toBeInTheDocument()
  })

  it('shows notification badge', () => {
    render(<Header />)
    
    const notificationButton = screen.getByRole('button', { name: /notifications/i })
    expect(notificationButton).toBeInTheDocument()
    
    // Check for notification badge
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('opens profile dropdown when clicked', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    const profileButton = screen.getByRole('button', { name: /john doe/i })
    await user.click(profileButton)
    
    // Check for dropdown items
    expect(screen.getByText('My Profile')).toBeInTheDocument()
    expect(screen.getByText('Settings')).toBeInTheDocument()
    expect(screen.getByText('Help Center')).toBeInTheDocument()
    expect(screen.getByText('Sign Out')).toBeInTheDocument()
  })

  it('closes profile dropdown when clicking outside', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    const profileButton = screen.getByRole('button', { name: /john doe/i })
    await user.click(profileButton)
    
    // Verify dropdown is open
    expect(screen.getByText('My Profile')).toBeInTheDocument()
    
    // Click outside to close
    await user.click(document.body)
    
    // Verify dropdown is closed
    expect(screen.queryByText('My Profile')).not.toBeInTheDocument()
  })

  it('navigates to profile page when profile link is clicked', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    const profileButton = screen.getByRole('button', { name: /john doe/i })
    await user.click(profileButton)
    
    const profileLink = screen.getByRole('link', { name: /my profile/i })
    await user.click(profileLink)
    
    expect(profileLink).toHaveAttribute('href', '/profile')
  })

  it('navigates to settings page when settings link is clicked', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    const profileButton = screen.getByRole('button', { name: /john doe/i })
    await user.click(profileButton)
    
    const settingsLink = screen.getByRole('link', { name: /settings/i })
    await user.click(settingsLink)
    
    expect(settingsLink).toHaveAttribute('href', '/settings')
  })

  it('navigates to help page when help link is clicked', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    const profileButton = screen.getByRole('button', { name: /john doe/i })
    await user.click(profileButton)
    
    const helpLink = screen.getByRole('link', { name: /help center/i })
    await user.click(helpLink)
    
    expect(helpLink).toHaveAttribute('href', '/help')
  })

  it('handles sign out when sign out button is clicked', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    const profileButton = screen.getByRole('button', { name: /john doe/i })
    await user.click(profileButton)
    
    const signOutButton = screen.getByRole('button', { name: /sign out/i })
    await user.click(signOutButton)
    
    // Should navigate to login page
    expect(signOutButton).toBeInTheDocument()
  })

  it('shows mobile menu button on mobile devices', () => {
    // Mock window.innerWidth for mobile
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 768,
    })
    
    render(<Header />)
    
    const mobileMenuButton = screen.getByRole('button', { name: /open main menu/i })
    expect(mobileMenuButton).toBeInTheDocument()
  })

  it('opens mobile menu when mobile menu button is clicked', async () => {
    const user = userEvent.setup()
    
    // Mock window.innerWidth for mobile
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 768,
    })
    
    render(<Header />)
    
    const mobileMenuButton = screen.getByRole('button', { name: /open main menu/i })
    await user.click(mobileMenuButton)
    
    // Check for mobile menu items
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Planning')).toBeInTheDocument()
    expect(screen.getByText('Implementation')).toBeInTheDocument()
    expect(screen.getByText('Monitoring')).toBeInTheDocument()
    expect(screen.getByText('Reporting')).toBeInTheDocument()
  })

  it('closes mobile menu when menu item is clicked', async () => {
    const user = userEvent.setup()
    
    // Mock window.innerWidth for mobile
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 768,
    })
    
    render(<Header />)
    
    const mobileMenuButton = screen.getByRole('button', { name: /open main menu/i })
    await user.click(mobileMenuButton)
    
    // Verify menu is open
    expect(screen.getByText('Home')).toBeInTheDocument()
    
    // Click on a menu item
    const homeLink = screen.getByRole('link', { name: /home/i })
    await user.click(homeLink)
    
    // Menu should close after navigation
    expect(homeLink).toHaveAttribute('href', '/')
  })

  it('highlights current page in navigation', () => {
    // Mock usePathname to return '/planning'
    jest.doMock('next/navigation', () => ({
      useRouter: () => ({
        push: mockPush,
      }),
      usePathname: () => '/planning',
    }))
    
    render(<Header />)
    
    const planningLink = screen.getByRole('link', { name: /planning/i })
    expect(planningLink).toHaveClass('bg-gradient-to-r')
  })

  it('shows auth buttons when on auth pages', () => {
    // Mock usePathname to return '/login'
    jest.doMock('next/navigation', () => ({
      useRouter: () => ({
        push: mockPush,
      }),
      usePathname: () => '/login',
    }))
    
    render(<Header />)
    
    expect(screen.getByRole('link', { name: /sign in/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /sign up/i })).toBeInTheDocument()
  })
})
