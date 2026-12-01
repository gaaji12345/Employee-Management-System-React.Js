// import React from 'react'
// import {FaBuilding, FaCalendarAlt, FaCogs, FaMoneyBillWave, FaTachometerAlt, FaUser} from 'react-icons/fa'
// import { NavLink } from 'react-router-dom'
// import {AiOutlineFileText} from 'react-icons/ai'

// const AdminSidebar = () => {
//   return (
//    <div className='bg-gray-800 text-white h-screen fixed left-0 top-0 bottom-0 space-y-2 w-64'>
//     <div className='bg-teal-600 h-12 flex items-center justify-center'>
//       <h3 className='text-2xl text-center font-edu'>Emplyee MS</h3>
//     </div>

//       <div className='px-4'>
//       <NavLink to="/admin-dashboard" className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` } end>
//          <FaTachometerAlt/>
//          <span>DashBoard</span>
//       </NavLink>

//        <NavLink to="/admin-dashboard/employees"  className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded`}>
//          <FaUser/>
//          <span>Employees</span>
//       </NavLink>

//        <NavLink to="/admin-dashboard/departments" className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` }>
//          <FaBuilding/>
//          <span>Department</span>
//       </NavLink>

//        <NavLink to="/admin-dashboard/leaves " className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` }>
//          <FaCalendarAlt/>
//          <span>Leave</span>
//       </NavLink>

//        <NavLink to="/admin-dashboard/salary" className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` }>
//          <FaMoneyBillWave/>
//          <span>salary</span>
//       </NavLink>

//        <NavLink to={`/admin-dashboard/attendance`} className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` }>
//                <FaCalendarAlt/>
//                <span>Attendence</span>
//             </NavLink>

//             <NavLink to={`/admin-dashboard/attendance-report`} className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` }>
//                <AiOutlineFileText/>
//                <span>Attendence Report</span>
//             </NavLink>


//        <NavLink to="/admin-dashboard/setting"  className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` }>
//          <FaCogs/>
//          <span>Setiing</span>
//       </NavLink>

//        </div>

     
//    </div>
//   )
// }

// export default AdminSidebar


import React from "react";
import {
  FaBuilding,
  FaCalendarAlt,
  FaCogs,
  FaMoneyBillWave,
  FaTachometerAlt,
  FaUser,
  FaFileAlt,
  FaUsers
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const AdminSidebar = () => {

  const menuItems = [
    { path: "/admin-dashboard", name: "Dashboard", icon: <FaTachometerAlt />, end: true },
    { path: "/admin-dashboard/employees", name: "Employees", icon: <FaUser /> },
    { path: "/admin-dashboard/departments", name: "Departments", icon: <FaBuilding /> },
    { path: "/admin-dashboard/leaves", name: "Leave Management", icon: <FaCalendarAlt /> },
    { path: "/admin-dashboard/salary", name: "Salary", icon: <FaMoneyBillWave /> },
    { path: "/admin-dashboard/attendance", name: "Attendance", icon: <FaUsers /> },
    { path: "/admin-dashboard/attendance-report", name: "Attendance Report", icon: <FaFileAlt /> },
    { path: "/admin-dashboard/setting", name: "Settings", icon: <FaCogs /> }
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-64 z-50
      bg-[#0b1024]/95 backdrop-blur-2xl
      border-r border-white/10 text-white
      flex flex-col shadow-2xl shadow-purple-950/30">

      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-white/10">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600
          flex items-center justify-center text-xl font-bold shadow-lg shadow-purple-500/30">
          E
        </div>

        <div className="ml-3">
          <h2 className="text-xl font-bold tracking-wide">
            Employee<span className="text-purple-400">MS</span>
          </h2>
          <p className="text-gray-500 text-xs">Management Portal</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-4 py-7 flex-1 overflow-y-auto">

        <p className="text-gray-500 uppercase text-xs font-semibold tracking-widest px-3 mb-4">
          Main Menu
        </p>

        <div className="space-y-2">

          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `group flex items-center gap-4 px-4 py-3 rounded-xl
                transition-all duration-300
                ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-900/40"
                    : "text-gray-400 hover:text-white hover:bg-white/10"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium">{item.name}</span>
            </NavLink>
          ))}

        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-white/10">
        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-r from-purple-500 to-blue-500
              flex items-center justify-center font-bold">
              A
            </div>

            <div>
              <p className="text-sm font-semibold">Administrator</p>
              <p className="text-xs text-gray-400">System Manager</p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 text-xs text-green-400">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            System Active
          </div>
        </div>
      </div>

    </div>
  );
};

export default AdminSidebar;
