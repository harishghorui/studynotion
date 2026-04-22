import Course from '../models/Course.js'
import User from '../models/User.js'
import { instance } from '../configs/razorpay.js';
import mongoose from 'mongoose';
import crypto from 'crypto'
import mailSender from '../utils/nodemailer.js';
import { courseEnrollmentEmail } from '../mail/templates/courseEnrollmentEmail.js';


// Create Order
export const capturePayment = async (req, res) => {

    const courses = req.body;
    const userId = req.user.id;

    if(courses.length === 0) {
        return res.status(500).json({
            success:false,
            message: "Please provide Course id"
        })
    }

    // calculate cart value
    const totalAmount = 0
    for(const course_id of courses) {

        let course = await Course.findById(course_id);
        
        // validations
        try {
            course = await Course.findById(course_id);
            if(!course) {
                return res.status(200).json({
                    success: false,
                    message: "Course not found"
                })
            }
            
            const uid = new mongoose.Types.ObjectId(String(userId)) //create an object userId
            if(course.studentsEnrolled.includes(uid)) {
                return res.status(500).json({
                    success: false,
                    message: "Student is already enrolled in the course"
                })
            }
        }
        catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
                error
            })
        }

        totalAmount += course.price;
    }

    // create order
    const options = {
        amount: totalAmount * 100,
        currency: "INR",
        receipt: Math.random(Date.now()).toString()
    }

    try {
        const paymentResponse = await instance.orders.create(options);
        req.status(200).json({
            success: true,
            message: "Order created successfully",
            paymentResponse
        })

    } 
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
            error
        })
    }
}

// Verify Payment
export const verifyPayment = async (req, res) => {
    const razorpay_order_id = req.body.razorpay_order_id;
    const razorpay_payment_id = req.body.razorpay_payment_id;
    const razorpay_signature = req.body.razorpay_signature;
    const courses = req.body.courses;
    const userId = req.user.id;

    // validation
    if( !razorpay_order_id || !razorpay_payment_id || 
        !razorpay_signature || !courses || ! userId
    ) {
        return res.status(500).json({
            success: false,
            message: "Please provide required data"
        })
    }

    const body = order_id + "|" + razorpay_payment_id;
    let expectedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_SECRET)
        .update(body.toString())
        .digest("hex")

    if(expectedSignature === razorpay_signature) {
        // enroll student
        await enrollStudent(courses, userId, res);
        // return res
        res.status(200).json({
            success: true,
            message: "Payment Verified"
        })
    }

    return res.status(500).json({
        success: false,
        message: "Payment Failed"
    });
}

// verifyPayment Helper to enroll into course
const enrollStudent = async (courses, userId, res) => {
    // validate
    if(!courses || !userId) {
        return res.status(500).json({success: false, message: "Please provide courses and userId data"})
    }

    for(const courseId of courses) {
        try {
            // enroll the student in course
            const enrolledCourse = await Course.findByIdAndUpdate(
                {_id: courseId},
                {$push: {studentsEnrolled: userId}},
                {new:true}
            )
            if(!enrolledCourse) {
                return res.status(500).json({success:false, message:"Course not found"})
            }

            // add the course to student's enrolledCourses
            const enrolledStudent = await User.findByIdAndUpdate(
                {_id:userId},
                {$push: {courses: courseId}},
                {new:true}
            )
            if(!enrolledStudent) {
                return res.status(500).json({success:false, message:"Student not found"})
            }

            // send confirmation mail to student
            const emailResponse = await mailSender(
                enrolledStudent.email,
                `Successfully enrolled into ${enrolledCourse.courseName}`,
                courseEnrollmentEmail(enrolledCourse.courseName, enrolledStudent.firstName)
            )
            console.log("Email sent successfully")
        }
        catch (error) {
            return res.status(500).json({success:false, message:error.message})
        }
    }
}








// create order- razorpay
// export const createOrder = async (req, res) => {

//     try {
//         // fetch data
//         const userId = req.user.id;
//         const {course_id} = req.body;

//         // data validation
//         if(!course_id) {
//             res.status(400).json({
//                 success:false,
//                 message:"Invalid Course details"
//             })
//         }

//         // validate course
//         let course;
//         try {

//             course = await Course.findById(course_id);
//             if(!course) {
//                 res.status(400).json({
//                     success:false,
//                     message:"Course not found"
//                 })
//             }

//             // check if user already has/owned the course
//             const uid = new mongoose.Types.ObjectId(`${userId}`)
//             if(course.studentsEnrolled.includes(uid)) {
//                 res.status(400).json({
//                     success:false,
//                     message:"This course is already owned by this profile, please check your dashboard"
//                 })
//             }
    
//             // create Order
//             const amount = course.price;
//             const currency = "INR";
//             const options = {
//                 amount: amount * 100,
//                 currency: currency,
//                 receipt: Math.random(Date.now()).toString(),
//                 notes: {
//                     userId,
//                     courseId: course_id
//                 }
//             }

//             try {
//                 const orderResponse = await instance.orders.create(options);

//                 // return response
//                 res.status(200).json({
//                     success: true,
//                     courseName: course.courseName,
//                     courseDescription: course.courseDescription,
//                     thumbnail: course.thumbnail,
//                     orderId: orderResponse.id,
//                     currency: orderResponse.currency,
//                     amount: orderResponse.amount
//                 })

//             } catch (err) {
//                 res.status(500).json({
//                     success:false,
//                     message:err.message
//                 })
//             }
            
//         } catch (err) {

//             res.status(500).json({
//                 success:false,
//                 message:err.message
//             })
//         }
        


//     } catch (err) {

//         res.status(500).json({
//             success:false,
//             message:"Order creation failed",
//             error:err.message
//         })
//     }
// }


// // verify signature of razorpay and server
// export const verifySignature = async (req, res) => {

//     try {
//         const webhookKey = process.env.WEBHOOK_SECRET

//         // fetch signature from header
//         const signature = req.headers["x-razorpay-signature"];

//         // create hashed value to verify signature- 3steps
//         const shasum = crypto.createHmac("sha256", webhookKey);
//         shasum.update(JSON.stringify(req.body));
//         const digest = shasum.digest("hex");
        
//         // verify signature
//         if(signature === digest) {

//             // fetch user,course from notes
//             const {userId, courseId} = req.body.payload.payment.entity.notes;

//             // assign course- update course db
//             const enrolledCourse = await Course.findByIdAndUpdate(
//                 {courseId},
//                 {
//                     $push: {
//                         studentsEnrolled: userId
//                     }
//                 },
//                 {new:true}
//             )

//             if(!enrolledCourse) {
//                 res.status(400).json({
//                     success:false,
//                     message:"Failed to update the Course while student enrolled"
//                 })
//             }

//             // update user db 
//             const enrolledStudent = await User.findByIdAndUpdate(
//                 {userId},
//                 {
//                     $push: {
//                         courses: courseId
//                     }
//                 },
//                 {new:true}
//             )

//             if(!enrolledStudent) {
//                 res.status(400).json({
//                     success:false,
//                     message:"Failed to update the User with the Course enrolled"
//                 })
//             }

//             // return response
//             res.status(200).json({
//                 success:true,
//                 message:"Razorpay Signature verified successfully"
//             })
//         }
//         else {
//             res.status(400).json({
//                 success:false,
//                 message:"Invalid Signature"
//             })
//         }

        
//     } catch (err) {
//         res.status(500).json({
//             success:false,
//             message:err.message
//         })
//     }
// }