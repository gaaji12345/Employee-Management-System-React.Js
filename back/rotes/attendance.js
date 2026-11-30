import express from "express"
import { getAttendance,updateAttendance,attenDanceReport } from "../controller/attendanceController.js"
import verifyUser from '../middleware/authMiddleware.js'
import defaultAttendance from '../middleware/defaultAttendance.js'


const router = express.Router()

router.get('/',verifyUser, defaultAttendance ,  getAttendance)
router.put('/update/:employeeId', verifyUser, updateAttendance);
router.get('/report',verifyUser,attenDanceReport)


export default router;