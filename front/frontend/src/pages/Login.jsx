
// import React, {  useState } from 'react'
// import axios from 'axios'
// import { useAuth } from '../context/authContext'
// import {useNavigate} from "react-router-dom"

// const Login = () => {

//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [error,setError]=useState(null)
//   const {login}=useAuth()
//   const navigate = useNavigate()

//   const handleSubmit = async (e) => {
   
//     e.preventDefault()

//     try {
//       const response = await axios.post(
//         "http://localhost:6007/api/auth/login",
//         {
//           email,
//           password
//         }
//       )

//      if(response.data.success){
//       login(response.data.user)
//       localStorage.setItem("token",response.data.token)
//       if(response.data.user.role === "admin"){
//         navigate ('/admin-dashboard')
//       }else{
//         navigate("/employee-dashboard")
//       }


//      }

//     } catch (error) {
//       if(error.response && !error.response.data.success){
//         setError(error.response.data.error)

//       }else{
//         setError("Server Error")
//       }
//     }
//   }

//   return (
//     <div className="flex flex-col items-center h-screen justify-center
//       bg-gradient-to-b from-teal-600 from-50% to-gray-100 to-50% space-y-6">

//       <h2 className="font-edu text-4xl">
//         Employee Management System
//       </h2>

//       <div className="border shadow p-6 w-80 bg-white">
//         <h2 className="text-2xl font-bold mb-4">
//           {error && <p className='text-red-500'>{error}</p>}
//           Login
//         </h2>

//         <form onSubmit={handleSubmit}>

//           <div className="mb-4">
//             <label htmlFor="email" className="block text-gray-700">
//               Email
//             </label>

//             <input
//               type="email"
//               id="email"
//               value={email}
//               className="w-full px-3 py-2 border"
//               placeholder="Enter Email"
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           <div className="mb-4">
//             <label htmlFor="password" className="block text-gray-700">
//               Password
//             </label>

//             <input
//               type="password"
//               id="password"
//               value={password}
//               className="w-full px-3 py-2 border"
//               placeholder="*****"
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>

//           <div className="mb-4 flex items-center justify-between">
//             <label className="inline-flex items-center">
//               <input type="checkbox" className="form-checkbox" />
//               <span className="ml-2 text-gray-700">
//                 Remember me
//               </span>
//             </label>

//             <a href="#" className="text-teal-600">
//               Forgot password
//             </a>
//           </div>

//           <div className="mb-4">
//             <button
//               type="submit"
//               className="w-full bg-teal-600 text-white py-2"
//             >
//               Login
//             </button>
//           </div>

//         </form>
//       </div>
//     </div>
//   )
// }

// export default Login


import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:6007/api/auth/login",
        { email, password }
      );

      if (response.data.success) {
        login(response.data.user);
        localStorage.setItem("token", response.data.token);

        if (response.data.user.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/employee-dashboard");
        }
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        setError(error.response.data.error);
      } else {
        setError("Server Error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080d20] px-4 py-10">

      {/* Background glowing circles */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600 rounded-full blur-[120px] opacity-40"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[120px] opacity-40"></div>

      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-600 rounded-full blur-[120px] opacity-20"></div>

      {/* Main Login Container */}
      <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-2 rounded-3xl overflow-hidden border border-white/20 shadow-2xl shadow-purple-900/30 backdrop-blur-xl">

        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-violet-600/30 via-indigo-600/20 to-blue-600/30 backdrop-blur-2xl">

          <div>
            <div className="flex items-center gap-3 mb-16">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white text-2xl font-bold border border-white/30">
                E
              </div>

              <h2 className="text-white text-2xl font-bold tracking-wide">
                Employee<span className="text-purple-300">MS</span>
              </h2>
            </div>

            <h1 className="text-4xl font-bold text-white leading-tight">
              Manage Your
              <span className="block text-purple-300">
                Workforce
              </span>
              Smarter.
            </h1>

            <p className="text-gray-300 mt-6 leading-7">
              Welcome to your employee management platform.
              Manage employees, attendance, salaries and
              departments from one powerful dashboard.
            </p>
          </div>

          <div className="space-y-5">

            {[
              "Employee Management",
              "Attendance Tracking",
              "Salary & Leave Management"
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 text-gray-200">
                <div className="w-6 h-6 rounded-full bg-purple-500/30 border border-purple-300/40 flex items-center justify-center text-purple-200 text-sm">
                  ✓
                </div>
                <span>{item}</span>
              </div>
            ))}

            <p className="text-gray-400 text-xs pt-8">
              © 2026 EmployeeMS. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Side Login */}
        <div className="p-8 sm:p-12 bg-white/[0.08] backdrop-blur-2xl">

          <div className="mb-10">
            <div className="md:hidden flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-xl bg-purple-500 flex items-center justify-center text-white font-bold text-xl">
                E
              </div>
              <h2 className="text-white text-xl font-bold">
                EmployeeMS
              </h2>
            </div>

            <p className="text-purple-300 text-sm font-semibold tracking-widest uppercase">
              Welcome Back
            </p>

            <h2 className="text-3xl font-bold text-white mt-3">
              Sign In
            </h2>

            <p className="text-gray-400 mt-2">
              Please enter your details to continue.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-5 p-3 rounded-xl bg-red-500/10 border border-red-400/30 text-red-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="mb-6">
              <label className="block text-gray-200 text-sm mb-2">
                Email Address
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-300">
                  ✉
                </span>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                  }}
                  placeholder="Enter your email"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="block text-gray-200 text-sm mb-2">
                Password
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-300">
                  🔒
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(null);
                  }}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-16 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-300 text-sm hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between mb-8 text-sm">
              <label className="flex items-center gap-2 text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-purple-500 w-4 h-4"
                />
                Remember me
              </label>

              <span className="text-purple-300">
                Secure Login
              </span>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold shadow-lg shadow-purple-900/40 hover:from-violet-500 hover:to-blue-500 hover:scale-[1.02] active:scale-95 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Sign In →"}
            </button>

          </form>

          <div className="mt-10 text-center">
            <p className="text-gray-400 text-xs">
              Protected Employee Management System
            </p>

            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-gray-400 text-xs">
                Secure Access Portal
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;


//47