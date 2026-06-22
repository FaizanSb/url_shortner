'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-blue-500 text-white p-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        
        {/* Logo */}
        <h3 className="font-bold text-2xl">TinyLink</h3>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 items-center">
          <Link href="/"><li className="nav-item">Home</li></Link>
          <Link href="/about"><li className="nav-item">About</li></Link>
          <Link href="/shorten"><li className="nav-item">Shorten</li></Link>
          <Link href="/contact"><li className="nav-item">Contact Us</li></Link>
        </ul>

        {/* Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden
          ${isOpen ? 'max-h-60 opacity-100 mt-4' : 'max-h-0 opacity-0'}
        `}
      >
        <ul className="flex flex-col gap-4 items-center bg-blue-600 py-4 rounded-lg">
          <Link href="/"><li className="nav-item">Home</li></Link>
          <Link href="/about"><li className="nav-item">About</li></Link>
          <Link href="/shorten"><li className="nav-item">Shorten</li></Link>
          <Link href="/contact"><li className="nav-item">Contact Us</li></Link>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
