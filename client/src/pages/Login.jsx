import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../context/AppContext';
import { toast } from 'react-toastify'
import axios from 'axios';

const Login = () => {

  const navigate = useNavigate()
  const { backendUrl, setIsLoggedIn, getUserData } = useContext(AppContent)

  const [state, setState] = useState('Sign Up')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();

      if (state === 'Sign Up') {
        const { data } = await axios.post(backendUrl + '/api/auth/register', { name, email, password })

        if (data.success) {
          setIsLoggedIn(true)
          await getUserData()
          navigate('/')
        } else {
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/auth/login', { email, password })

        if (data.success) {
          setIsLoggedIn(true)
          await getUserData()
          navigate('/')
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden px-6">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#2749F5]/10 blur-[120px] rounded-full"></div>

      {/* Logo */}
      <img
        onClick={() => navigate('/')}
        src={assets.logo}
        alt="logo"
        className="absolute left-6 top-6 w-28 cursor-pointer"
      />

      {/* Card */}
      <div className="relative w-full max-w-md bg-white border shadow-xl rounded-2xl p-10">

        <p className="text-[#2749F5] font-semibold uppercase tracking-wider text-sm mb-3 text-center">
          {state === 'Sign Up' ? 'Create Account' : 'Secure Access'}
        </p>

        <h2 className="text-3xl font-bold text-center mb-6">
          {state === 'Sign Up' ? 'Join ' : 'Welcome Back '}
          <span className="bg-gradient-to-r from-[#2749F5] to-blue-400 bg-clip-text text-transparent">
            Dashboard
          </span>
        </h2>

        <form onSubmit={onSubmitHandler} className="space-y-5">

          {state === 'Sign Up' && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg border focus-within:ring-2 focus-within:ring-[#2749F5] transition">
              <img src={assets.person_icon} alt="" className="w-5 opacity-70" />
              <input
                onChange={e => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Full Name"
                required
                className="w-full outline-none bg-transparent"
              />
            </div>
          )}

          <div className="flex items-center gap-3 px-4 py-3 rounded-lg border focus-within:ring-2 focus-within:ring-[#2749F5] transition">
            <img src={assets.mail_icon} alt="" className="w-5 opacity-70" />
            <input
              onChange={e => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Email Address"
              required
              className="w-full outline-none bg-transparent"
            />
          </div>

          <div className="flex items-center gap-3 px-4 py-3 rounded-lg border focus-within:ring-2 focus-within:ring-[#2749F5] transition">
            <img src={assets.lock_icon} alt="" className="w-5 opacity-70" />
            <input
              onChange={e => setPassword(e.target.value)}
              value={password}
              type="password"
              placeholder="Password"
              required
              className="w-full outline-none bg-transparent"
            />
          </div>

          <div className="text-right">
            <span
              onClick={() => navigate('/reset-password')}
              className="text-[#2749F5] hover:underline cursor-pointer text-sm"
            >
              Forgot Password?
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-[#2749F5] text-white font-semibold hover:bg-[#1f3ed6] transition duration-300 shadow-lg"
          >
            {state}
          </button>

        </form>

        <p className="text-gray-500 text-center text-sm mt-6">
          {state === 'Sign Up'
            ? 'Already have an account?'
            : "Don't have an account?"}
          {' '}
          <span
            onClick={() => setState(state === 'Sign Up' ? 'Login' : 'Sign Up')}
            className="text-[#2749F5] cursor-pointer hover:underline font-medium"
          >
            {state === 'Sign Up' ? 'Login' : 'Sign Up'}
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;
