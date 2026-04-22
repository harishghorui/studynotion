import Course from '../models/Course.js';
import RatingAndReview from '../models/RatingAndReview.js';
import mongoose from 'mongoose';

// Create Rating
export const createRating = async (req, res) => {

    try {
        // fetch user, course, rating, review
        const userId = req.user.id;
        const {courseId, rating, review} = req.body;

        // data validation
        if(!userId || !courseId || !rating || !review) {
            res.status(400).json({
                success:false,
                message:"All fields are required"
            })
        }

        // validate user enrolled the course or not
        const courseEnrolled = await Course.findOne(
            {
                _id:courseId,
                studentsEnrolled: {$elemMatch: {$eq: userId}}
            }
        )
        if(!courseEnrolled) {
            res.status(403).json({
                success:false,
                message:"Course not enrolled to be reviewed by the user"
            })
        }
        
        // check user already reviewed
        const alreadyReviewed = await RatingAndReview.findOne(
            { user:userId, course:courseId }
        )
        if(alreadyReviewed) {
            res.status(403).json({
                success:false,
                message:"User already reviewed the course"
            })
        }

        // create DB entry
        const newRatingAndReview = await RatingAndReview.create(
            {
                user: userId, 
                rating, 
                review,
                course: courseId
            }
        );

        // update Course Db with ObjectId
        await Course.findByIdAndUpdate(
            {_id:courseId},
            {
                $push: {
                    ratingAndReviews:newRatingAndReview._id
                }
            },
            {new:true}
        )

        // return response
        res.status(200).json({
            success:true,
            message:"Rating and Review created successfully",
            newRatingAndReview
        });

    } catch (err) {
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}


// Get Average Rating of a course
export const getAverageRating = async (req, res) => {

    try {
        // fetch course
        const courseId = req.body.courseId;

        // calulate average rating of course
        const average = await RatingAndReview.aggregate([
            {
                $match: {
                    course: new mongoose.Types.ObjectId(`${courseId}`)
                },
            },
            {
                $group: {
                    _id:null,
                    averageRating: { $avg: "$rating" }
                }
            }
        ])

        // return response
        if(average > 0) {
            res.status(200).json({
                success:true,
                message:"Average rating fetched successfully",
                average: average[0].averageRating
            })
        }
        res.status(400).json({
            success:false,
            message:"No Ratings yet"
        })
        

    } catch (err) {

        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}


// Get Ratings and Reviews of all courses
export const getAllRatingReview = async (req, res) => {
    
    try {
        // fetch ratings
        const allRatingReview = await RatingAndReview.find({})
            .sort({rating: "desc"})
            .populate({
                path: "user",
                select: "firstName lastName email user"
            })
            .populate({
                path: "course",
                select: "courseName"
            })
            .exec();

        if(!allRatingReview) {
            res.status(400).json({
                success:false,
                message:"No Rating and Review yet"
            })
        }

        // return response
        res.status(200).json({
            success:true,
            message:"Fetched Ratings and Reviews successfully",
            allRatingReview
        })

    } catch (err) {
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}


// Get Ratings and Reviews of a single course
export const getRating = async (req, res) => {

    try {
        // fetch data
        const courseId = req.body.courseId;

        // course validation
        const cid = new mongoose.Types.ObjectId(`${courseId}`)
        const course = await Course.findById(cid);
        if(!course) {
            res.status(400).json({
                success:false,
                message:"Course not found"
            })
        }

        // get rating
        const rating = await RatingAndReview.findById({course:cid})
        .populate(
            {path: "user"},
            {select: "firstName lastName email image"}
        )
        .populate(
            {path:"course"},
            {select:"courseName"}
        )

        // return response
        res.status(200).json({
            success:true,
            message:"Rating and Review fetched successfully"
        })

    } catch (err) {
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}
