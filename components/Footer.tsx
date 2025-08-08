
'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Platform',
      links: [
        { name: 'ESG Planning', href: '/planning' },
        { name: 'Implementation', href: '/implementation' },
        { name: 'Monitoring', href: '/monitoring' },
        { name: 'Reporting', href: '/reporting' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '/docs' },
        { name: 'API Reference', href: '/api' },
        { name: 'Tutorials', href: '/tutorials' },
        { name: 'Best Practices', href: '/best-practices' }
      ]
    },
    {
      title: 'Standards',
      links: [
        { name: 'GRI Standards', href: '/standards/gri' },
        { name: 'BRSR Framework', href: '/standards/brsr' },
        { name: 'SASB Standards', href: '/standards/sasb' },
        { name: 'TCFD Guidelines', href: '/standards/tcfd' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', href: '/help' },
        { name: 'Contact Us', href: '/contact' },
        { name: 'Community', href: '/community' },
        { name: 'Status Page', href: '/status' }
      ]
    }
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: 'ri-linkedin-fill', href: '#' },
    { name: 'Twitter', icon: 'ri-twitter-fill', href: '#' },
    { name: 'GitHub', icon: 'ri-github-fill', href: '#' },
    { name: 'YouTube', icon: 'ri-youtube-fill', href: '#' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Company Info Section */}
          <div className="lg:col-span-4">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <img 
                  src="https://static.readdy.ai/image/d7df5767cf01582770960e5dd5287860/7e5f9b191589c4ca661e6f9fe43faf47.png" 
                  alt="ESG Manager Logo" 
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                    ESG Manager
                  </span>
                </div>
                <div className="text-xs text-gray-400 -mt-1">ESG Excellence Platform</div>
              </div>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-md">
              Empowering organizations to achieve sustainability excellence through comprehensive ESG planning, monitoring, and reporting solutions powered by advanced analytics.
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-teal-400">500+</div>
                <div className="text-xs text-gray-400">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">50+</div>
                <div className="text-xs text-gray-400">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">98%</div>
                <div className="text-xs text-gray-400">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {footerSections.map((section) => (
                <div key={section.title}>
                  <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-gray-400 text-sm hover:text-teal-400 transition-colors duration-300 cursor-pointer flex items-center group"
                        >
                          <span>{link.name}</span>
                          <i className="ri-arrow-right-line ml-1 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300"></i>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications & Awards */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="text-center mb-6">
            <h4 className="text-lg font-semibold text-white mb-4">Trusted & Certified</h4>
            <div className="flex flex-wrap justify-center items-center space-x-8 opacity-70">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-teal-500/20 rounded-lg flex items-center justify-center">
                  <i className="ri-shield-check-line text-teal-400"></i>
                </div>
                <span className="text-sm text-gray-300">ISO 27001 Certified</span>
              </div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <i className="ri-award-line text-cyan-400"></i>
                </div>
                <span className="text-sm text-gray-300">SOC 2 Type II</span>
              </div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <i className="ri-secure-payment-line text-blue-400"></i>
                </div>
                <span className="text-sm text-gray-300">GDPR Compliant</span>
              </div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <i className="ri-leaf-line text-green-400"></i>
                </div>
                <span className="text-sm text-gray-300">Carbon Neutral</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-gray-400">
              <div> {currentYear} ESG Manager. All rights reserved.</div>
              <div className="flex items-center space-x-4">
                <Link href="/privacy" className="hover:text-teal-400 transition-colors cursor-pointer">
                  Privacy Policy
                </Link>
                <span className="text-gray-600">•</span>
                <Link href="/terms" className="hover:text-teal-400 transition-colors cursor-pointer">
                  Terms of Service
                </Link>
                <span className="text-gray-600">•</span>
                <Link href="/cookies" className="hover:text-teal-400 transition-colors cursor-pointer">
                  Cookie Policy
                </Link>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400 mr-2">Follow us:</span>
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-gray-700/50 hover:bg-gradient-to-br hover:from-teal-500 hover:to-cyan-500 rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer group"
                  aria-label={social.name}
                >
                  <i className={`${social.icon} text-gray-400 group-hover:text-white transition-colors duration-300`}></i>
                </Link>
              ))}
            </div>
          </div>

          {/* Status Indicator */}
          <div className="mt-4 pt-4 border-t border-gray-800 flex items-center justify-center">
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
              <span>All systems operational</span>
              <span className="mx-2">•</span>
              <span suppressHydrationWarning={true}>Last updated: {new Date().toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
