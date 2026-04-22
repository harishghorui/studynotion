import express from 'express';
import { deleteAccount, getUserDetails, getEnrolledCourses, updateDisplayPicture, updateProfile } from '../controllers/Profile.js';
import { auth } from '../middlewares/Auth.js';
const router = express.Router();

// ========================================================================================================
//                                      Profile Routes
// ========================================================================================================

router.delete('/deleteProfile', auth, deleteAccount);
router.put('/updateProfile', auth, updateProfile);
router.get('/getUserDetails', auth, getUserDetails);
router.get('/getEnrolledCourses', auth, getEnrolledCourses);
router.put('/updateDisplayPicture', auth, updateDisplayPicture);

export default router;