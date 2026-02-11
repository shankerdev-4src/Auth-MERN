import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Navbar = () => {

  const navigate = useNavigate()
  const { userData, backendUrl, setUserData, setIsLoggedIn } = useContext(AppContent)
  const [open, setOpen] = useState(false)

  const sendVerificationOtp = async () => {
    if (!userData || !userData.email) {
      toast.error("Please wait, loading your data...")
      return
    }

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/auth/send-verify-otp`,
        { email: userData.email }
      )

      if (data.success) {
        toast.success(data.message)
        navigate("/email-verify")
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const logout = async () => {
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/logout')
      if (data.success) {
        setIsLoggedIn(false)
        setUserData(false)
        navigate('/')
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className='fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 border-b border-gray-200'>

      <div className='flex justify-between items-center px-6 sm:px-16 py-4'>

        {/* Logo */}
        <img
          src={assets.logo}
          alt="logo"
          className='w-28 cursor-pointer'
          onClick={() => navigate('/')}
        />

        {/* Right Side */}
        {userData ? (

          <div className='relative'>

            {/* Avatar */}
            <div
              onClick={() => setOpen(!open)}
              className='w-10 h-10 flex justify-center items-center rounded-full bg-[#2749F5] text-white font-semibold cursor-pointer shadow-md hover:scale-105 transition'
            >
              {userData.name?.[0]?.toUpperCase() || 'U'}
            </div>

            {/* Dropdown */}
            {open && (
              <div className='absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden animate-fadeIn'>

                {!userData.isAccountVerified && (
                  <button
                    onClick={sendVerificationOtp}
                    className='w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition'
                  >
                    Verify Email
                  </button>
                )}

                <button
                  onClick={logout}
                  className='w-full text-left px-4 py-3 text-sm hover:bg-gray-50 text-red-500 transition'
                >
                  Logout
                </button>

              </div>
            )}

          </div>

        ) : (

          <button
            onClick={() => navigate('/login')}
            className='flex items-center gap-2 bg-[#2749F5] text-white px-6 py-2.5 rounded-lg hover:bg-[#1f3ed6] transition shadow-md'
          >
            Login
            <img src={assets.arrow_icon} alt="" className='w-4' />
          </button>

        )}

      </div>

    </div>
  )
}

export default Navbar
