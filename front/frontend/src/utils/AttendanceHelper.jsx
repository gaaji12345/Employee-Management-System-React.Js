// import React from 'react'

// export const coloumns = [
//   {
//     name: "S No",
//     selector: (row) => row.sno,
//     width: "80px",
//   },
//   {
//     name: "Employee ID",
//     selector: (row) => row.employeeId || "N/A",
//     sortable: true,
//   },
//   {
//     name: "Name",
//     selector: (row) => row.name,
//     sortable: true,
//   },
 
//   {
//     name: "Department",
//     selector: (row) => row.dep_name,
//     sortable: true,
//   },
//   {
//     name: "Date of Birth",
//     selector: (row) => row.dob,
//     sortable: true,
//   },
//   {
//     name: "Action",
//     cell: (row) => <EmployeeButtons Id={row._id} />,
//     width: "300px",
//   },
// ];

// const AttendanceHelper = (status) => {
//   return (
//     <div>
//         {status == null ? (
//         <div className='flex-space-x-8'>
//      <button className='px-4 py-2 bg-green-500 text-white'>Presenet</button>
//           <button className='px-4 py-2 bg-red-500 text-white'>Absent</button>
//      <button className='px-4 py-2 bg-gray-500 text-white'>Sick</button>
//      <button className='px-4 py-2 bg-yellow-500 text-white'>leave</button>



//         </div>
//   ):(
//     <p className='bg-gray-100 w-20 text-center py-2 rounded'>{status}</p>
//   )}

//     </div>

//   )
// }

// export default AttendanceHelper



import React from 'react';
import axios from "axios";

export const coloumns = [
    {
        name: "S No",
        selector: row => row.sno,
        width: "80px",
    },
    {
        name: "Emp ID",
        selector: row => row.employeeId || "N/A",
        sortable: true,
    },
    {
        name: "Name",
        selector: row => row.name,
        sortable: true,
    },
    {
        name: "Department",
        selector: row => row.dep_name,
        sortable: true,
    },

    {//2
        name: "Attendance",
        cell: row => <AttendanceHelper status={row.status} />,
    },
    //  {
    //     name: "Action",
    //     selector:(row)=>row.action,
    //     center:true
    // },
];

export const AttendanceHelper = ({ status ,employeeId,statusChange}) => {

    const markEmployee=async(status,employeeId)=>{

     const response = await axios.put(
                `http://localhost:6007/api/attendance/update/${employeeId}`,{status},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                })

                if(response.data.success){
                    statusChange()

                }
    }

    return (
        <div className="flex items-center gap-2">
            {status == null ? (
                <>
                    <button className="px-3 py-2 bg-green-500 text-white rounded"
                    onClick={()=>markEmployee("present",employeeId)}
                    >
                        Present
                    </button>

                    <button className="px-3 py-2 bg-red-500 text-white rounded"
                     onClick={()=>markEmployee("absent",employeeId)}
                    >
                        Absent
                    </button>

                    <button className="px-3 py-2 bg-gray-500 text-white rounded"
                     onClick={()=>markEmployee("sick",employeeId)}
                    >
                        Sick
                    </button>

                    <button className="px-3 py-2 bg-yellow-500 text-white rounded"
                     onClick={()=>markEmployee("leave",employeeId)}
                    >
                        Leave
                    </button>
                </>
            ) : (
                <p className="bg-gray-100 px-3 py-2 text-center rounded">
                    {status}
                </p>
            )}
        </div>
    );
};
