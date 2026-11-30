
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// // import { coloumns, AttendanceHelper } from "../../utils/AttendanceHelper";
// import {
//     coloumns,
//     AttendanceHelper
// } from "../../utils/AttendanceHelper";
// import DataTable from "react-data-table-component";
// import axios from "axios";

// const Attendance = () => {
//   const [attendance, setAttendance] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [filteredAttendance,setFillerAttendance]=useState(null)

//   const fetchAttendance = async () => {
//       try {
//         setLoading(true);

//         const response = await axios.get(
//           "http://localhost:6007/api/attendance",
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//             },
//           }
//         );

//         if (response.data.success) {
//           let sno = 1;

//           const data = response.data.attendance.map((att) => ({
//             employeeId: att.employeeId.employeeId,
//             sno: sno++,
//              department:att.department.name,
//             dep_name: emp.department?.dep_name || "N/A",
//             name: emp.userId?.name || "N/A",
//             action:<AttendanceHelper status={att.status} />
        
//           }));

//           setAttendance(data);
//           setFillerAttendance(data)

//         }
//       } catch (error) {
//         console.error(
//           "Fetch employees error:",
//           error.response?.data || error.message
//         );

//         alert(
//           error.response?.data?.error ||
//             "Failed to fetch employees"
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//   useEffect(() => {
    

//     fetchAttendance()
//   }, []);

//   const handleFilter=(e)=>{
//     const reacords = attendance.filter((emp)=>
//      emp.employeeId.toLowerCase().includes(e.target.value.toLowerCase())
//     );

//     setFillerAttendance(reacords)

//   }




//   if(!filteredAttendance){
//     return <div>Loadinggg....</div>
//   }







//   return (
//     <div className="p-6">
//       <div className="text-center">
//         <h3 className="text-2xl font-bold">
//           Manage Attendance
//         </h3>
//       </div>

//       <div className="flex justify-between items-center my-4">
//         <input
//           type="text"
//           placeholder="Search By Dep Name"
//           className="px-4 py-1 border rounded"
//           onChange={handleFilter}
//         />

//         <Link
//           to="/admin-dashboard/add-employee"
//           className="px-4 py-1 bg-teal-500 rounded text-white"
//         >
//           Add New Employee
//         </Link>


//       </div>

//       <DataTable
//         columns={coloumns}
//         data={filteredAttendance}
        
//         pagination
    
//         noDataComponent="No employees found"
//       />
//     </div>
//   );
// };




// export default Attendance


//2


import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AttendanceHelper, coloumns } from "../../utils/AttendanceHelper";
import DataTable from "react-data-table-component";
import axios from "axios";

const Attendance = () => {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filteredAttendance, setFilteredAttendance] = useState([]);

    const statusChange=()=>{
        fetchAttendance();
    }

    const fetchAttendance = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                "http://localhost:6007/api/attendance",
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            console.log("Attendance API:", response.data);

            if (response.data.success) {
                const data = response.data.attendance.map((att, index) => {

                    const emp = att.employeeId;

                    return {
                        _id: att._id,
                        sno: index + 1,
                        employeeId: emp?.employeeId || "N/A",
                        name: emp?.userId?.name || "N/A",
                        dep_name: emp?.department?.dep_name || "N/A",
                        dob: emp?.dob || "N/A",
                        // status: att.status,
                        status:<AttendanceHelper status={att.status} employeeId={att.employeeId.employeeId} statusChange={statusChange}/>

                    };
                });

                setAttendance(data);
                setFilteredAttendance(data);
            }

        } catch (error) {
            console.error(
                "Attendance fetching error:",
                error.response?.data || error.message
            );

            alert(error.response?.data?.error || "Failed to fetch attendance");

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAttendance();
    }, []);

    const handleFilter = (e) => {
        const records = attendance.filter((emp) =>
            emp.employeeId.toLowerCase().includes(e.target.value.toLowerCase())
        );

        setFilteredAttendance(records);
    };

    return (
        <div className="p-6">

            <div className="text-center">
                <h3 className="text-2xl font-bold">
                    Manage Attendance
                </h3>
            </div>

            <div className="flex justify-between items-center my-4">

                <input
                    type="text"
                    placeholder="Search By Employee ID"
                    className="px-4 py-1 border rounded"
                    onChange={handleFilter}
                />

                <p>Mark Employees For</p><span>
                 { new Date().toISOString().split("T")[0]}{ " " }
                </span>

                <Link
                    to="/admin-dashboard/add-employee"
                    className="px-4 py-1 bg-teal-500 rounded text-white"
                >
                    Add New Employee
                </Link>

            </div>

            {loading ? (
                <p>Loading attendance...</p>
            ) : (
                <DataTable
                    columns={coloumns}
                    data={filteredAttendance}
                    pagination
                    noDataComponent="No attendance found"
                />
            )}

        </div>
    );
};

export default Attendance;
