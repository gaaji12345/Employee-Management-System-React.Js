// import React from 'react'

// const SummaryCard = ({icon,text,number,color}) => {
//   return (
//     <div className='rounded flex bg-white'>
//         <div className={`text-3xl flex justify-center items-center ${color} bg-teal-600 text-white px-4`}>
//             {icon}
//         </div>
//         <div className='pl-4 py-1'>
//             <p className='text-lg font-semibold'>{text}</p>
//             <p className='text-xl font-bold'>{number}</p>
            
//         </div>
//     </div>
//   )
// }

// export default SummaryCard


import React from "react";

const SummaryCard = ({ icon, text, number, color }) => {

  return (
    <div className="group relative overflow-hidden rounded-2xl
      bg-white/[0.06] backdrop-blur-xl
      border border-white/10 p-6
      hover:bg-white/[0.10] hover:border-purple-400/30
      hover:-translate-y-1 transition-all duration-300
      shadow-xl shadow-black/10">

      {/* Decorative glow */}
      <div className="absolute -right-8 -top-8 w-28 h-28
        bg-purple-500/10 rounded-full blur-2xl
        group-hover:bg-purple-500/20 transition-all">
      </div>

      <div className="relative flex items-center justify-between">

        <div>
          <p className="text-gray-400 text-sm font-medium">
            {text}
          </p>

          <h2 className="text-3xl font-bold text-balck mt-3">
            {number ?? 0}
          </h2>

          <p className="text-xs text-gray-500 mt-2">
            Overview statistics
          </p>
        </div>

        <div className={`w-14 h-14 rounded-2xl flex items-center
          justify-center text-2xl text-white shadow-lg
          ${color || "bg-gradient-to-br from-purple-500 to-blue-600"}`}>
          {icon}
        </div>

      </div>
    </div>
  );
};

export default SummaryCard;
