// import React from 'react'
// import {FaBuilding, FaCalendarAlt, FaCogs, FaMoneyBillWave, FaTachometerAlt, FaUsers} from 'react-icons/fa'
// import { NavLink } from 'react-router-dom'
// import { useAuth } from '../../context/authContext'

// const Sidebar = () => {
//    const {user} = useAuth()
//   return (
//    <div className='bg-gray-800 text-white h-screen fixed left-0 top-0 bottom-0 space-y-2 w-64'>
//     <div className='bg-teal-600 h-12 flex items-center justify-center'>
//       <h3 className='text-2xl text-center font-edu'>Emplyee MS</h3>
//     </div>

//       <div className='px-4'>
//       <NavLink to="/employee-dashboard" className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` } end>
//          <FaTachometerAlt/>
//          <span>DashBoard</span>
//       </NavLink>

//        <NavLink to={`/employee-dashboard/profile/${user._id}`}  className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded`}>
//          <FaUsers/>
//          <span>My Profile</span>
//       </NavLink>

//        <NavLink to={`/employee-dashboard/leaves/${user._id}`} className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` }>
//          <FaBuilding/>
//          <span>Leaves</span>
//       </NavLink>

      

//        <NavLink to={`/employee-dashboard/salary/${user._id}`} className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` }>
//          <FaMoneyBillWave/>
//          <span>Salary</span>
//       </NavLink>

//        <NavLink to={`/employee-dashboard/attendance/${user._id}`} className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` }>
//          <FaCalendarAlt/>
//          <span>Attendence</span>
//       </NavLink>

//        <NavLink to="/employee-dashboard/setting" className={({isActive})=>` ${isActive ? "bg-teal-500 " : " "} flex items-center space-x-4 block py-2.5 px-4 rounded` }>
//          <FaCogs/>
//          <span>Setiing</span>
//       </NavLink>

//        </div>
 
     
//    </div>
//   )
// }

// export default Sidebar


import React from 'react'
import {
  FaBuilding,
  FaCalendarAlt,
  FaCogs,
  FaMoneyBillWave,
  FaTachometerAlt,
  FaUsers,
  FaSignOutAlt
} from 'react-icons/fa'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/authContext'

const Sidebar = () => {
  const { user } = useAuth()

  const menuItems = [
    {
      path: '/employee-dashboard',
      name: 'Dashboard',
      icon: <FaTachometerAlt />,
      end: true
    },
    {
      path: `/employee-dashboard/profile/${user?._id}`,
      name: 'My Profile',
      icon: <FaUsers />
    },
    {
      path: `/employee-dashboard/leaves/${user?._id}`,
      name: 'My Leaves',
      icon: <FaBuilding />
    },
    {
      path: `/employee-dashboard/salary/${user?._id}`,
      name: 'Salary',
      icon: <FaMoneyBillWave />
    },
    {
      path: `/employee-dashboard/attendance/${user?._id}`,
      name: 'Attendance',
      icon: <FaCalendarAlt />
    },
    {
      path: '/employee-dashboard/setting',
      name: 'Settings',
      icon: <FaCogs />
    }
  ]

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-950 to-slate-900 text-white shadow-2xl flex flex-col">

      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-white/10">
        <div className="bg-teal-500 p-2.5 rounded-xl mr-3">
          <FaBuilding className="text-xl text-white" />
        </div>

        <div>
          <h2 className="text-xl font-bold tracking-wide">
            Employee MS
          </h2>
          <p className="text-xs text-gray-400">
            Employee Portal
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-4 py-7 flex-1">
        <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold px-3 mb-4">
          Main Menu
        </p>

        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300
                ${
                  isActive
                    ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20'
                    : 'text-gray-400 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium text-sm">{item.name}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center font-bold text-lg">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>

          <div className="overflow-hidden">
            <p className="font-semibold text-sm truncate">
              {user?.name || 'Employee'}
            </p>
            <p className="text-xs text-gray-400">
              Employee Account
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Sidebar
