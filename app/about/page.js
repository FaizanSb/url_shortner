import React from 'react'
import Link from 'next/link'
const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-red-600 to-blue-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About URL Shortener</h1>
          <p className="text-lg md:text-xl text-blue-100">
            Making your links shorter, smarter, and more shareable
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Mission */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We believe in simplicity and efficiency. Our URL shortener helps you create concise, 
            memorable links that are easy to share across all platforms.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-600">
            <h3 className="text-xl font-bold text-gray-800 mb-3">⚡ Fast</h3>
            <p className="text-gray-600">Generate short URLs instantly with zero latency.</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-600">
            <h3 className="text-xl font-bold text-gray-800 mb-3">🔒 Secure</h3>
            <p className="text-gray-600">Your links are protected with industry-standard security.</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-600">
            <h3 className="text-xl font-bold text-gray-800 mb-3">📊 Analytics</h3>
            <p className="text-gray-600">Track clicks and gain insights on link performance.</p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to shorten your URLs?</h2>
          <Link href="/shorten">
            <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition">
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default page
