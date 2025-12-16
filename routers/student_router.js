

import express from 'express'
import {student_details,add_details} from '../controller/student_controller.js'
const router = express.Router();
router.get('/student_details', student_details)
router.post('/add_details', add_details)
export default router;