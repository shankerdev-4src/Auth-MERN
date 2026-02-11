import React, { useContext } from 'react'
import { AppContent } from '../context/AppContext';

const Header = () => {

  const { userData } = useContext(AppContent)

  return (
    <div className="relative overflow-hidden bg-white">

      {/* Background Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#2749F5]/10 blur-[120px] rounded-full"></div>

      <div className="relative px-6 sm:px-16 py-24">

        {/* Top Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <p className="text-[#2749F5] font-semibold uppercase tracking-wider text-sm mb-4">
            Secure Dashboard
          </p>

          <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-6">
            Welcome back{" "}
            <span className="bg-gradient-to-r from-[#2749F5] to-blue-400 bg-clip-text text-transparent">
              {userData ? userData.name : "Developer"}
            </span>
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed">
            Manage authentication, verify accounts, reset passwords,
            and monitor security activity — all in one powerful system.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white shadow-lg rounded-2xl p-8 border hover:shadow-2xl hover:-translate-y-2 transition duration-300">
            <div className="w-12 h-12 bg-[#2749F5]/10 text-[#2749F5] flex items-center justify-center rounded-xl mb-4 text-xl font-bold">
              🔐
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Login</h3>
            <p className="text-gray-600 text-sm">
              Advanced JWT authentication with protected routes and secure sessions.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 border hover:shadow-2xl hover:-translate-y-2 transition duration-300">
            <div className="w-12 h-12 bg-[#2749F5]/10 text-[#2749F5] flex items-center justify-center rounded-xl mb-4 text-xl font-bold">
              ✉️
            </div>
            <h3 className="text-xl font-semibold mb-2">OTP Verification</h3>
            <p className="text-gray-600 text-sm">
              Email verification system with secure OTP validation.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 border hover:shadow-2xl hover:-translate-y-2 transition duration-300">
            <div className="w-12 h-12 bg-[#2749F5]/10 text-[#2749F5] flex items-center justify-center rounded-xl mb-4 text-xl font-bold">
              🔄
            </div>
            <h3 className="text-xl font-semibold mb-2">Password Reset</h3>
            <p className="text-gray-600 text-sm">
              Secure password recovery with OTP-based reset flow.
            </p>
          </div>

        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mt-20 max-w-5xl mx-auto">

          <div>
            <h3 className="text-3xl font-bold text-[#2749F5]">99.9%</h3>
            <p className="text-gray-500 text-sm">System Uptime</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-[#2749F5]">256-bit</h3>
            <p className="text-gray-500 text-sm">Encryption</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-[#2749F5]">24/7</h3>
            <p className="text-gray-500 text-sm">Monitoring</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-[#2749F5]">Secure</h3>
            <p className="text-gray-500 text-sm">Authentication</p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Header
