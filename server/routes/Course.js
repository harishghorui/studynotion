import express from 'express';
import { auth, isAdmin, isInstructor, isStudent } from '../middlewares/Auth.js';
import { createCourse, deleteCourse, editCourse, getAllCourses, getCourseDetails, getFullCourseDetails, getInstructorCourses } from '../controllers/Course.js';
import { categoryPageDetails, createCategory, showAllCategories } from '../controllers/Category.js';
import { createRating, getAllRatingReview, getAverageRating } from '../controllers/RatingAndReview.js';
import { createSection, deleteSection, updateSection } from '../controllers/Section.js';
import { createSubSection, deleteSubSection, updateSubSection } from '../controllers/SubSection.js';


const router = express.Router();

// ========================================================================================================
//                                      Course Routes
// ========================================================================================================

// Course routes-->>>
router.post('/createCourse', auth, isInstructor, createCourse);
router.get('/getAllCourses', getAllCourses);
router.get('/getCourseDetails', getCourseDetails);
router.post("/editCourse", auth, isInstructor, editCourse);
router.get("/getInstructorCourses", auth, isInstructor, getInstructorCourses);
router.delete("/deleteCourse", deleteCourse)
router.post("/getFullCourseDetails", auth, getFullCourseDetails)

// Section routes-->>>
router.post('/addSection', auth, isInstructor, createSection);
router.post('/updateSection', auth, isInstructor, updateSection);
router.post('/deleteSection', auth, isInstructor, deleteSection);

// SubSection routes
router.post('/addSubSection', auth, isInstructor, createSubSection);
router.post('/updateSubSection', auth, isInstructor, updateSubSection);
router.delete('/deleteSubSection', auth, isInstructor, deleteSubSection);


// ========================================================================================================
//                                      Category Routes
// ========================================================================================================

router.post('/createCategory', auth, isAdmin, createCategory); // admin route
router.get('/showAllCategories', showAllCategories);
router.post('/getCategoryPageDetails', categoryPageDetails);


// ========================================================================================================
//                                      Rating and Review Routes
// ========================================================================================================

router.post('/createRating', auth, isStudent, createRating);
router.get('/getAverageRating', getAverageRating);
router.get('/getReviews', getAllRatingReview);


export default router;
