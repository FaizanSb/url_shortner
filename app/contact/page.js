import React from 'react'

const page = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="bg-blue-600 rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          Contact Us
        </h1>
        
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              Developer
            </h2>
            <p className="text-gray-200">Muhammad Faizan</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Email
            </h3>
            <p className="text-gray-200">muhammadFaizan4154@gmail.com</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Phone
            </h3>
            <p className="text-gray-200">+92 345 7663842</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Location
            </h3>
            <p className="text-gray-200">Chiniot Punjab Pakistan</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page
