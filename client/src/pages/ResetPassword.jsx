import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { AppContent } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const ResetPassword = () => {

  const {backendUrl} = useContext(AppContent)

  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [otp, setOtp] = useState(0)
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false)

  const inputRefs = React.useRef([])
  
  const handleInput = (e, index) => {
    if(e.target.value.length > 0 && index < inputRefs.current.length - 1)
    {
      inputRefs.current[index + 1].focus();
    }
  }

  const handleKeyDown = (e, index) => {
    if(e.key === 'Backspace' && e.target.value === '' && index > 0)
    {
      inputRefs.current[index - 1].focus();
    }
  }

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if(inputRefs.current[index])
      {
        inputRefs.current[index].value = char;
      }
    })
  }

  const onSubmitEmail = async (e) => {
    e.preventDefault();

    try
    {
      const {data} = await axios.post(backendUrl + '/api/auth/send-reset-otp', {email})
      data.success ? toast.success(data.message) : toast.error(data.message)
      data.success && setIsEmailSent(true)
    }
    catch(error)
    {
      toast.error(error.message)
    }
  }

  const onSubmitOTP = async (e) => {
    e.preventDefault();
    const otpArray = inputRefs.current.map(e => e.value)
    setOtp(otpArray.join(''))
    setIsOtpSubmitted(true)
  }

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();

    try
    {
      const {data} = await axios.post(backendUrl + '/api/auth/reset-password', {email, otp, newPassword})
      data.success ? toast.success(data.message) : toast.error(data.message)
      data.success && navigate('/login')
    }
    catch(error)
    {
      toast.error(error.message)
    }
  }

  return (
  <div className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden px-6">

    {/* Background Glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#2749F5]/10 blur-[120px] rounded-full"></div>

    {/* Logo */}
    <img
      onClick={() => navigate("/")}
      src={assets.logo}
      alt="logo"
      className="absolute left-6 top-6 w-28 cursor-pointer"
    />

    <div className="relative w-full max-w-md bg-white border shadow-xl rounded-2xl p-10">

      {/* ================= EMAIL STEP ================= */}
      {!isEmailSent && (
        <>
          <p className="text-[#2749F5] font-semibold uppercase tracking-wider text-sm mb-3 text-center">
            Account Recovery
          </p>

          <h2 className="text-3xl font-bold text-center mb-6">
            Reset Your{" "}
            <span className="bg-gradient-to-r from-[#2749F5] to-blue-400 bg-clip-text text-transparent">
              Password
            </span>
          </h2>

          <form onSubmit={onSubmitEmail} className="space-y-5">

            <div className="flex items-center gap-3 px-4 py-3 rounded-lg border focus-within:ring-2 focus-within:ring-[#2749F5] transition">
              <img src={assets.mail_icon} alt="" className="w-5 opacity-70" />
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full outline-none bg-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#2749F5] text-white font-semibold hover:bg-[#1f3ed6] transition duration-300 shadow-lg"
            >
              Send OTP
            </button>
          </form>
        </>
      )}

      {/* ================= OTP STEP ================= */}
      {!isOtpSubmitted && isEmailSent && (
        <>
          <p className="text-[#2749F5] font-semibold uppercase tracking-wider text-sm mb-3 text-center">
            Email Verification
          </p>

          <h2 className="text-3xl font-bold text-center mb-6">
            Enter{" "}
            <span className="bg-gradient-to-r from-[#2749F5] to-blue-400 bg-clip-text text-transparent">
              OTP Code
            </span>
          </h2>

          <form onSubmit={onSubmitOTP} className="space-y-6">

            <div className="flex justify-between" onPaste={handlePaste}>
              {Array(6).fill(0).map((_, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  required
                  className="w-12 h-12 border rounded-lg text-center text-lg focus:ring-2 focus:ring-[#2749F5] outline-none transition"
                  ref={(el) => (inputRefs.current[index] = el)}
                  onInput={(e) => handleInput(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#2749F5] text-white font-semibold hover:bg-[#1f3ed6] transition duration-300 shadow-lg"
            >
              Verify OTP
            </button>
          </form>
        </>
      )}

      {/* ================= NEW PASSWORD STEP ================= */}
      {isOtpSubmitted && isEmailSent && (
        <>
          <p className="text-[#2749F5] font-semibold uppercase tracking-wider text-sm mb-3 text-center">
            Create New Password
          </p>

          <h2 className="text-3xl font-bold text-center mb-6">
            Set New{" "}
            <span className="bg-gradient-to-r from-[#2749F5] to-blue-400 bg-clip-text text-transparent">
              Password
            </span>
          </h2>

          <form onSubmit={onSubmitNewPassword} className="space-y-5">

            <div className="flex items-center gap-3 px-4 py-3 rounded-lg border focus-within:ring-2 focus-within:ring-[#2749F5] transition">
              <img src={assets.lock_icon} alt="" className="w-5 opacity-70" />
              <input
                type="password"
                placeholder="Enter new password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full outline-none bg-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#2749F5] text-white font-semibold hover:bg-[#1f3ed6] transition duration-300 shadow-lg"
            >
              Reset Password
            </button>
          </form>
        </>
      )}
    </div>
  </div>
);

};

export default ResetPassword;