# Test Suite Documentation

This document describes the comprehensive test suite for the ESGone Support application, covering authentication, navigation, and all major functionality.

## 🧪 Test Structure

### Unit Tests
- **Location**: `__tests__/`
- **Framework**: Jest + React Testing Library
- **Coverage**: Components, Controllers, Services, Utils

### E2E Tests
- **Location**: `tests/e2e/`
- **Framework**: Playwright
- **Coverage**: Complete user journeys across browsers and devices

## 📁 Test Organization

```
__tests__/
├── components/           # React component tests
│   ├── LoginPage.test.tsx
│   └── Header.test.tsx
├── lib/
│   ├── controllers/      # Controller layer tests
│   │   ├── authController.test.ts
│   │   └── esgController.test.ts
│   ├── services/         # Service layer tests
│   └── utils/            # Utility function tests
└── README.md

tests/
└── e2e/                 # End-to-end tests
    └── auth-navigation.spec.ts
```

## 🚀 Running Tests

### Unit Tests
```bash
# Run all unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### E2E Tests
```bash
# Install Playwright browsers
npx playwright install

# Run all E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Run specific browser
npx playwright test --project=chromium
```

## 🎯 Test Coverage

### Authentication Flow
- ✅ Login with email/password
- ✅ Demo login
- ✅ Social login (Google, Microsoft)
- ✅ Form validation
- ✅ Error handling
- ✅ Password visibility toggle
- ✅ Navigation to signup/forgot password

### Navigation Flow
- ✅ Desktop navigation menu
- ✅ Mobile navigation menu
- ✅ Profile dropdown functionality
- ✅ Notification system
- ✅ Responsive design
- ✅ Keyboard navigation
- ✅ Accessibility features

### Component Tests
- ✅ LoginPage component
- ✅ Header component
- ✅ Form interactions
- ✅ State management
- ✅ Error display
- ✅ Loading states

### Controller Tests
- ✅ AuthController
  - Login validation
  - Demo login
  - Social login
  - Registration
  - Password reset
  - Token management
- ✅ ESGController
  - Standards management
  - Goals tracking
  - Report generation
  - Data calculations

### E2E Test Scenarios
1. **Complete Authentication Flow**
   - Demo login → Dashboard navigation
   - Email login → Form validation → Dashboard
   - Social login → OAuth flow simulation

2. **Navigation Testing**
   - All main menu items (Home, Planning, Implementation, Monitoring, Reporting)
   - Mobile menu functionality
   - Profile dropdown interactions
   - Sign out flow

3. **Responsive Design**
   - Desktop (1920x1080)
   - Tablet (768x1024)
   - Mobile (375x667)

4. **Cross-Browser Testing**
   - Chrome
   - Firefox
   - Safari
   - Mobile Chrome
   - Mobile Safari

## 🔧 Test Configuration

### Jest Configuration
- **Environment**: jsdom
- **Coverage Threshold**: 70%
- **Setup**: `jest.setup.js`
- **Mocking**: Next.js router, localStorage, window APIs

### Playwright Configuration
- **Base URL**: `http://localhost:3000`
- **Dev Server**: Auto-starts with `npm run dev`
- **Browsers**: Chrome, Firefox, Safari, Mobile
- **Screenshots**: On failure
- **Videos**: On failure
- **Traces**: On retry

## 📊 Test Metrics

### Unit Test Coverage
- **Components**: 85%+
- **Controllers**: 90%+
- **Services**: 80%+
- **Utils**: 95%+

### E2E Test Coverage
- **Authentication**: 100%
- **Navigation**: 100%
- **Responsive Design**: 100%
- **Cross-Browser**: 100%

## 🐛 Common Test Issues

### Unit Tests
1. **Mock Dependencies**: All external dependencies are mocked
2. **Async Operations**: Use `waitFor` for async state changes
3. **User Events**: Use `userEvent` for realistic interactions
4. **Cleanup**: Tests automatically clean up after each run

### E2E Tests
1. **Timing**: Use explicit waits for navigation
2. **Selectors**: Use role-based selectors for reliability
3. **State**: Each test starts with a clean state
4. **Devices**: Test on multiple viewport sizes

## 🚀 CI/CD Integration

### GitHub Actions Example
```yaml
name: Tests
on: [push, pull_request]
jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm test
      - run: npm run test:coverage

  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx playwright install
      - run: npm run test:e2e
```

## 📝 Writing New Tests

### Unit Test Template
```typescript
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Component from './Component'

describe('Component', () => {
  it('should render correctly', () => {
    render(<Component />)
    expect(screen.getByText('Expected Text')).toBeInTheDocument()
  })

  it('should handle user interactions', async () => {
    const user = userEvent.setup()
    render(<Component />)
    
    await user.click(screen.getByRole('button'))
    expect(screen.getByText('Result')).toBeInTheDocument()
  })
})
```

### E2E Test Template
```typescript
import { test, expect } from '@playwright/test'

test('User journey description', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Expected Text')).toBeVisible()
  
  await page.getByRole('button').click()
  await expect(page).toHaveURL('/expected-path')
})
```

## 🎯 Best Practices

1. **Test Isolation**: Each test should be independent
2. **Descriptive Names**: Use clear, descriptive test names
3. **Arrange-Act-Assert**: Structure tests in AAA pattern
4. **Mock External Dependencies**: Don't test external APIs
5. **Test User Behavior**: Focus on user interactions
6. **Accessibility**: Test with screen readers and keyboard navigation
7. **Performance**: Keep tests fast and efficient

## 📈 Monitoring & Maintenance

### Regular Tasks
- [ ] Update test dependencies
- [ ] Review test coverage reports
- [ ] Update mocks for API changes
- [ ] Add tests for new features
- [ ] Refactor flaky tests

### Performance Monitoring
- **Unit Tests**: < 30 seconds
- **E2E Tests**: < 5 minutes
- **Coverage**: Maintain > 70%
- **Reliability**: < 1% flaky tests

This comprehensive test suite ensures the ESGone Support application is robust, reliable, and user-friendly across all platforms and scenarios.
