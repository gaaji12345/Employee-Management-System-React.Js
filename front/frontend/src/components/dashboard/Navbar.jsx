// import React from 'react'
// import { useAuth } from '../../context/authContext'

// const Navbar = () => {

//     const {user,logout}=useAuth()

//   return (
//     <div className='flex items-center text-white justify-between h-12 bg-teal-600'>
        
//         <p>Welocme {user.name}</p>
//         <button className='px-4 py-1 bg-teal-700 hover:bg-teal-800' onClick={logout}> Logout</button>
        
//         </div>
//   )
// }

// export default Navbar


import React from "react";
import { useAuth } from "../../context/authContext";
import { FaSignOutAlt, FaUserShield } from "react-icons/fa";

const Navbar = () => {

  const { user, logout } = useAuth();

  return (
    <div className="h-20 flex items-center justify-between px-6 md:px-10
      bg-[#0b1024]/70 backdrop-blur-xl
      border-b border-white/10 text-white">

      <div>
        <p className="text-gray-400 text-sm">Welcome back,</p>
        <h2 className="text-xl font-bold">
          {user?.name || "Administrator"} 👋
        </h2>
      </div>

      <div className="flex items-center gap-4">

        <div className="hidden sm:flex items-center gap-3
          bg-white/5 border border-white/10 rounded-xl px-4 py-2">

          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-600
            flex items-center justify-center">
            <FaUserShield />
          </div>

          <div>
            <p className="text-sm font-semibold">
              {user?.name || "Admin"}
            </p>
            <p className="text-xs text-purple-300">Administrator</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-3 rounded-xl
          bg-red-500/10 border border-red-400/20 text-red-300
          hover:bg-red-500 hover:text-white transition-all duration-300"
        >
          <FaSignOutAlt />
          <span className="hidden sm:inline">Logout</span>
        </button>

      </div>
    </div>
  );
};

export default Navbar;
