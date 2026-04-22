import User from '../models/User.js'
import Profile from '../models/Profile.js';
import Course from '../models/Course.js';
import { uploadImageToCloudinary } from '../utils/imageUploader.js';


// Update Profile
export const updateProfile = async (req, res) => {

    try {
        // fetch data
        const {gender, dateOfBirth="", about="", contactNumber} = req.body;

        // fetch profile
        const userDetails = await User.findById(req.user.id);
        const profile = await Profile.findById(userDetails.additionalDetails);

        // Update profile: since a default profile was created during User creation. 
        // so will update, not create() will save()
        profile.gender = gender;
        profile.dateOfBirth = dateOfBirth;
        profile.about = about;
        profile.contactNumber = contactNumber;
        await profile.save();

        // return res
        res.status(200).json({
            success:true,
            message:"Profile updated successfully",
            profile
        })
        
    } catch (err) {

        res.status(500).json({
            success:false,
            message:"Failed to update profile, please try again",
            error:err.message
        })
    }
}


// Delete Account
export const deleteAccount = async (req, res) => {

    try {
        // fetch data
        const userId = req.user.id;

        // validate
        const userDetails = await User.findById(userId);
        if(!userDetails) {
            return res.status(400).json({
                success:false,
                message:"User not found"
            })
        }

        // delete additionalDetails(profile) first
        await Profile.findByIdAndDelete({_id: userDetails.additionalDetails});

        // delete user from course- studentEnrolled
        await Course.updateMany(
            { studentsEnrolled: userId }, // Find courses where the user is enrolled
            {
                $pull: {
                    studentsEnrolled: userId
                }
            } // Remove user from the studentsEnrolled array
        )

        // delete account
        await User.findByIdAndDelete(userId);

        // send response
        res.status(200).json({
            success:true,
            message:"Account deleted successfully"
        })

    } catch (err) {
        
        res.status(500).json({
            success:false,
            message:"Failed to delete account, please try again",
            error:err.message
        })
    }
}


// Get profile details
export const getUserDetails = async (req, res) => {

	try {
		const id = req.user.id; // extract token
		const userDetails = await User.findById(id)
			.populate("additionalDetails")
			.exec();
            
		res.status(200).json({
			success: true,
			message: "User Data fetched successfully",
			data: userDetails,
		});

	} catch (error) {

		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};


// Update Display Picture
export const updateDisplayPicture = async (req, res) => {
    
    try {
        // fetched user, imagefile
        const userId = req.user.id;
        const displayPicture = req.files?.displayPicture;

        // data validation
        if(!displayPicture) {
            return res.status(400).json({
                success:false,
                message:"Please select file to update"
            })
        }

        // upload image to cloudinary
        const image = await uploadImageToCloudinary(displayPicture, process.env.FOLDER_NAME);

        // update user db with image link
        const updatedProfile = await User.findByIdAndUpdate(
            userId,
            {image: image.secure_url},
            {new:true}
        )

        // return response
        if(!updatedProfile) {
            return res.status(500).json({
                success:false,
                message:"User not found, please try again later"
            })
        }
        res.status(200).json({
            success: true,
            message: "Image Updated successfully",
            updatedProfile,
        })

    } catch (err) {
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}


// Get Enrolled Courses
export const getEnrolledCourses = async (req, res) => {

    try {
        // fetch user
        const userId = req.user.id;

        // validate and get courses
        const userDetails = await User.findById(userId).populate("courses").exec();
        if(!userDetails) {
            return res.status(400).json({
                success: false,
                message: `Could not find user with id: ${userId}`,
            })
        }

        // return response
        return res.status(200).json({
            success: true,
            data: userDetails.courses,
        })

    } catch (err) {
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}
