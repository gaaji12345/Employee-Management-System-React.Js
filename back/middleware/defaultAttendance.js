// import Attendance from "../models/Attendance.js";
// import Employee from "../models/Employee.js";

// const defaultAttendance=async (req,res,next) => {
//     try{
//         const date=new Date().toISOString().split('T')[0];
//         const exittingAttendance=await Attendance.findOne({date})

//         if(!exittingAttendance){
//             const employees=await Employee.find({});
//             const attendance=employees.map(employee =>
//                 ({date,employeeId:employee._id,status:null}));

//                 await Attendance.insertMany(attendance);
//             }

//         next()

//     }catch(error){
//         res.status(500).json({success:false,error:error})

//     }
    
// }

// export default defaultAttendance



import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

const defaultAttendance = async (req, res, next) => {
    try {
        const date = new Date().toISOString().split("T")[0];

        const employees = await Employee.find({});

        const existingAttendance = await Attendance.find({ date });

        const existingEmployeeIds = existingAttendance.map(
            att => att.employeeId.toString()
        );

        const newAttendance = employees
            .filter(employee =>
                !existingEmployeeIds.includes(employee._id.toString())
            )
            .map(employee => ({
                date,
                employeeId: employee._id,
                status: null
            }));

        if (newAttendance.length > 0) {
            await Attendance.insertMany(newAttendance);
        }

        next();

    } catch (error) {
        console.error("DEFAULT ATTENDANCE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export default defaultAttendance;
