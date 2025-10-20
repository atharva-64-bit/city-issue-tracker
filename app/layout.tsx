"use client"

import { ReactNode, useState } from "react"
import "./globals.css"
import { MapPin, Github, Twitter, Linkedin, Mail, Heart } from "lucide-react"
import { ClerkProvider, SignedIn, SignedOut, UserButton, SignInButton, SignUpButton } from "@clerk/nextjs"
import AuthModal from "@/components/auth/AuthModal" // Adjust path to your AuthModal



export default function RootLayout({ children }: { children: ReactNode }) {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-gradient-to-b from-gray-50 to-white text-gray-900">
          
          {/* Header */}
          <header className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                
                {/* Logo & Brand */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center shadow-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      City Issue Reporter
                    </h1>
                    <p className="text-xs text-gray-500 font-medium">Fix your city, together</p>
                  </div>
                </div>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                  <a href="#features" className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors">
                    Features
                  </a>
                  <a href="#workflow" className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors">
                    How it Works
                  </a>
                  <a href="#about" className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors">
                    About
                  </a>

                  {/* Get Started */}
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    Get Started
                  </button>
                </nav>

                {/* Mobile Menu Button */}
                <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>

              </div>
            </div>
          </header>

          {/* Main Content */}
          <main>{children}</main>

          {/* Auth Modal */}
          {isAuthModalOpen && <AuthModal onClose={() => setIsAuthModalOpen(false)} />}

          {/* Footer */}
          <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-20 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden opacity-10">
              <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                {/* Brand Section */}
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center shadow-xl">
                      <MapPin className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black">City Issue Reporter</h2>
                      <p className="text-sm text-gray-400">Empowering communities</p>
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                    A modern platform that connects citizens with their local government, enabling efficient reporting, tracking, and resolution of municipal issues.
                  </p>
                  <div className="flex items-center gap-3">
                    <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all hover:scale-110">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all hover:scale-110">
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all hover:scale-110">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all hover:scale-110">
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Quick Links */}
                <div>
                  <h3 className="text-lg font-bold mb-4">Quick Links</h3>
                  <ul className="space-y-3">
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />Report Issue</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />Dashboard</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />Analytics</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />Documentation</a></li>
                  </ul>
                </div>

                {/* Resources */}
                <div>
                  <h3 className="text-lg font-bold mb-4">Resources</h3>
                  <ul className="space-y-3">
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />About Us</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />Contact</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />Privacy Policy</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />Terms of Service</a></li>
                  </ul>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="pt-8 border-t border-gray-700">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <span>&copy; 2025 City Issue Reporter</span>
                    <span>•</span>
                    <span>All rights reserved</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <span>Made with</span>
                    <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
                    <span>for communities worldwide</span>
                  </div>
                </div>
              </div>
            </div>
          </footer>

        </body>
      </html>
    </ClerkProvider>
  )
}
