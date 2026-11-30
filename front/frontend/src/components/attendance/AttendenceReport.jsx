// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { response } from "express";


// const AttendenceReport = () => {
//   const [report, setReport] = useState();
//   const [limit,setLimit]=useState(5)
//   const [skip,setSkip]=useState()
//   const [dateFilter,setDateFilter]=useState()
//   const [loading,setLoading]=useState(false)



//   const fetchReport = async () => {
//     try {
//       setLoading(true)
//       const query=new URLSearchParams({limit,skip})

//       if(dateFilter){
//         query.append("date",dateFilter)
//       }

//       const response = await axios.get(`http://localhost:6007/api/attendance/report?${query.toString()}`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });

//       console.log("Attendance API:", response.data);

//       if (response.data.success) {
//         let sno =1;
//         if(skip== 0){
//           setReport(response.data,groupData)

//         }else{

//           setReport((prevData) => ({...prevData,...response.data.groupData}))
//         } 
//       }
//     } catch (error) {}
//   };

//   useEffect(() => {fetchReport()},[]);

// return (
//   <div>
//     <h2 className="text-center text-2xl font-bold">
//       Attendance Report
//     </h2>

//     <div>
//       <h2 className="text-xl font-semibold">Filter By Date</h2>
//       <input type="date" className="border bg-gray-100" />
//     </div>

//     {Object.entries(report).map(([date, records]) => (
//       <div key={date}>
//         <h2 className="text-xl font-semibold mt-4">{date}</h2>

//         <table className="w-full mt-4">
//           <thead className="text-xs text-gray-700 uppercase bg-gray-50">
//             <tr>
//               <th className="px-6 py-3">SNO</th>
//               <th className="px-6 py-3">Employee Id</th>
//               <th className="px-6 py-3">Name</th>
//               <th className="px-6 py-3">Department</th>
//               <th className="px-6 py-3">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {records.map((record, i) => (
//               <tr key={record.employeeId?._id || i}>
//                 <td className="px-6 py-3">{i + 1}</td>
//                 <td className="px-6 py-3">
//                   {record.employeeId?.employeeId}
//                 </td>
//                 <td className="px-6 py-3">
//                   {record.employeeId}
//                 </td>
//                 <td className="px-6 py-3">
//                   {record.employeeName}
//                 </td>
//                 <td className="px-6 py-3">
//                   {record.departmentName}
//                 </td>
//                 <td className="px-6 py-3">{record.status}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     ))}
//   </div>
// ); 
// }
// export default AttendenceReport;


import React, { useEffect, useState } from "react";
import axios from "axios";

const AttendenceReport = () => {
  const [report, setReport] = useState({});
  const [limit] = useState(5);
  const [skip, setSkip] = useState(0);
  const [dateFilter, setDateFilter] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    try {
      setLoading(true);

      const query = new URLSearchParams({
        limit: String(limit),
        skip: String(skip),
      });

      if (dateFilter) {
        query.append("date", dateFilter);
      }

      const response = await axios.get(
        `http://localhost:6007/api/attendance/report?${query.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      console.log("Attendance API:", response.data);

      if (response.data.success) {
        if (skip === 0) {
          setReport(response.data.groupData);
        } else {
          setReport((prevData) => ({
            ...prevData,
            ...response.data.groupData,
          }));
        }
      }
    } catch (error) {
      console.error(
        "Attendance report error:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [skip, dateFilter]);

  return (
    <div className="p-5">
      <h2 className="text-center text-2xl font-bold">
        Attendance Report
      </h2>

      <div className="mt-5">
        <h2 className="text-xl font-semibold">
          Filter By Date
        </h2>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => {
            setDateFilter(e.target.value);
            setSkip(0);
          }}
          className="border bg-gray-100 p-2 rounded"
        />
      </div>

      {loading && <p className="mt-4">Loading...</p>}

      {!loading && Object.entries(report).length === 0 && (
        <p className="mt-4">No attendance records found.</p>
      )}

      {Object.entries(report).map(([date, records]) => (
        <div key={date}>
          <h2 className="text-xl font-semibold mt-6">
            {date}
          </h2>
          <table className="w-full mt-4 border-collapse border border-gray-300 shadow-sm">

            {/* <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th className="px-6 py-3">SNO</th>
                <th className="px-6 py-3">Employee Id</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead> */}


<thead className="bg-teal-700 text-white uppercase text-sm">
  <tr>
    <th className="px-6 py-4 text-center font-bold tracking-wider">
      SNO
    </th>
    <th className="px-6 py-4 text-center font-bold tracking-wider">
      Employee ID
    </th>
    <th className="px-6 py-4 text-center font-bold tracking-wider">
      Name
    </th>
    <th className="px-6 py-4 text-center font-bold tracking-wider">
      Department
    </th>
    <th className="px-6 py-4 text-center font-bold tracking-wider">
      Status
    </th>
  </tr>
</thead>


            {/* <tbody>
              {records.map((record, i) => (
                <tr key={record.employeeId || i} className="border-t">
                  <td className="px-6 py-3">{i + 1}</td>
                  <td className="px-6 py-3">
                    {record.employeeId}
                  </td>
                  <td className="px-6 py-3">
                    {record.employeeName}
                  </td>
                  <td className="px-6 py-3">
                    {record.departmentName}
                  </td>
                  <td className="px-6 py-3">
                    {record.status}
                  </td>
                </tr>
              ))}
            </tbody> */}

<tbody>
  {records.map((record, i) => (
    <tr
      key={record.employeeId || i}
      className="border-b hover:bg-teal-50 transition-colors"
    >
      <td className="px-6 py-4 text-center">{i + 1}</td>
      <td className="px-6 py-4 text-center font-semibold text-gray-700">
        {record.employeeId}
      </td>
      <td className="px-6 py-4 text-center">{record.employeeName}</td>
      <td className="px-6 py-4 text-center">{record.departmentName}</td>
      <td className="px-6 py-4 text-center">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          record.status === "Present"
            ? "bg-green-100 text-green-700"
            : record.status === "Absent"
            ? "bg-red-100 text-red-700"
            : record.status === "sick" || record.status === "Sick"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-gray-100 text-gray-700"
        }`}>
          {record.status}
        </span>
      </td>
    </tr>
  ))}
</tbody>

          </table>
        </div>
      ))}

      <div className="flex gap-3 mt-5">
        <button
          disabled={skip === 0 || loading}
          onClick={() => setSkip(Math.max(0, skip - limit))}
          className="bg-teal-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Previous
        </button>

        <button
          disabled={loading}
          onClick={() => setSkip(skip + limit)}
          className="bg-teal-600 text-white px-4 py-2 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AttendenceReport;

