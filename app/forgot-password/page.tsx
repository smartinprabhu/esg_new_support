'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate password reset process
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const handleBackToLogin = () => {
    router.push('/login');
  };

  return (
    <div className="min-h-screen flex">
      {/* Background with ESG-themed elements */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-blue-600 to-purple-600">
          {/* Animated background elements */}
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-32 w-24 h-24 bg-white/10 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-32 left-32 w-40 h-40 bg-white/10 rounded-full animate-pulse delay-2000"></div>
          <div className="absolute bottom-20 right-20 w-28 h-28 bg-white/10 rounded-full animate-pulse delay-1500"></div>
          
          {/* ESG Icons */}
          <div className="absolute top-1/4 left-1/4 text-white/20 text-6xl">
            <i className="ri-lock-line"></i>
          </div>
          <div className="absolute top-1/3 right-1/4 text-white/20 text-5xl">
            <i className="ri-shield-keyhole-line"></i>
          </div>
          <div className="absolute bottom-1/3 left-1/3 text-white/20 text-7xl">
            <i className="ri-mail-send-line"></i>
          </div>
          <div className="absolute bottom-1/4 right-1/3 text-white/20 text-6xl">
            <i className="ri-refresh-line"></i>
          </div>
        </div>
        
        {/* Content overlay */}
        <div className="relative z-10 flex flex-col justify-center items-center text-white p-12">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <span className="text-3xl font-bold text-white font-['Pacifico']">logo</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Reset Your Password</h1>
            <p className="text-xl text-white/90 mb-8">
              Secure access to your ESG dashboard
            </p>
            <div className="space-y-4 text-left">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="ri-mail-line text-white"></i>
                </div>
                <span className="text-white/90">Email verification</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="ri-shield-check-line text-white"></i>
                </div>
                <span className="text-white/90">Secure password reset</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="ri-time-line text-white"></i>
                </div>
                <span className="text-white/90">Quick account recovery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="lg:hidden w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-white font-['Pacifico']">logo</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {isSubmitted ? 'Check Your Email' : 'Forgot Password?'}
            </h2>
            <p className="text-gray-600">
              {isSubmitted 
                ? 'We\'ve sent you a password reset link'
                : 'Enter your email address and we\'ll send you a link to reset your password'
              }
            </p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent pr-10"
                    placeholder="Enter your email address"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <i className="ri-mail-line text-gray-400"></i>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <i className="ri-loader-4-line animate-spin"></i>
                ) : (
                  <i className="ri-send-plane-line"></i>
                )}
                <span>Send Reset Link</span>
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Success Message */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-emerald-600 text-xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-emerald-900 mb-2">Email Sent Successfully</h3>
                <p className="text-emerald-700 text-sm">
                  We've sent a password reset link to <strong>{email}</strong>
                </p>
              </div>

              {/* Instructions */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">What happens next?</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-xs"></i>
                    <span>Check your email inbox (and spam folder)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-xs"></i>
                    <span>Click the reset link in the email</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-xs"></i>
                    <span>Create a new password</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-xs"></i>
                    <span>Sign in with your new password</span>
                  </li>
                </ul>
              </div>

              {/* Resend Link */}
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-3">
                  Didn't receive the email?
                </p>
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="text-emerald-600 hover:text-emerald-500 font-medium text-sm disabled:opacity-50"
                >
                  {isLoading ? 'Sending...' : 'Resend email'}
                </button>
              </div>
            </div>
          )}

          {/* Back to Login */}
          <div className="text-center mt-6">
            <button
              onClick={handleBackToLogin}
              className="text-emerald-600 hover:text-emerald-500 font-medium text-sm"
            >
              <i className="ri-arrow-left-line mr-1"></i>
              Back to Sign In
            </button>
          </div>

          {/* Help Section */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-sm font-medium text-gray-900 mb-2">Need Help?</h3>
            <p className="text-xs text-gray-600 mb-3">
              If you're still having trouble accessing your account, contact our support team.
            </p>
            <div className="flex space-x-3 text-xs">
              <Link href="/support" className="text-emerald-600 hover:text-emerald-500">
                Contact Support
              </Link>
              <span className="text-gray-400">|</span>
              <Link href="/help" className="text-emerald-600 hover:text-emerald-500">
                Help Center
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 