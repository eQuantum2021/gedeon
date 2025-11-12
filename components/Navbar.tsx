'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-primary-600">Gedeon Insurance</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition">
              Home
            </Link>
            <Link href="/insurance" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition">
              Insurance Quotes
            </Link>
            <Link href="/translation" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition">
              Translation
            </Link>
            <Link href="/notary" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition">
              Notary Public
            </Link>
            <Link href="/tax" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition">
              Tax Services
            </Link>
            <Link 
              href="/insurance" 
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition text-sm font-medium"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-600 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <Link href="/" className="block px-3 py-2 text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/insurance" className="block px-3 py-2 text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Insurance Quotes
            </Link>
            <Link href="/translation" className="block px-3 py-2 text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Translation
            </Link>
            <Link href="/notary" className="block px-3 py-2 text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Notary Public
            </Link>
            <Link href="/tax" className="block px-3 py-2 text-gray-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Tax Services
            </Link>
            <Link 
              href="/insurance" 
              className="block bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition text-center"
              onClick={() => setIsOpen(false)}
            >
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

