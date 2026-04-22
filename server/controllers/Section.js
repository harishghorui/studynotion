import Section from "../models/Section.js";
import Course from '../models/Course.js'
import SubSection from "../models/SubSection.js";


// Create section
export const createSection = async (req, res) => {

    try {
        // fetch data
        const {sectionName, courseId} = req.body;

        // data validation
        if(!sectionName || !courseId) {
            return res.status(400).json({
                success:false,
                message:"Missing Properties"
            })
        }

        // create entry in DB
        const section = await Section.create({sectionName});

        // update Course db with this ObjectID
        const updatedCourse = await Course.findByIdAndUpdate(
            courseId,
            {
                $push: {
                    courseContent:section._id
                }
            },
            {new:true}
        )
        .populate({ path: 'courseContent', populate: { path: 'subSection' } }); // populate nested objects

        // return res
        res.status(200).json({
            success:true,
            message:"Section created successfully",
            updatedCourse
        })


    } catch (err) {
        res.status(500).json({
            success:false,
            message:"Section creation failed, please try again",
            error:err.message
        })
    }
}


// Update section
export const updateSection = async (req, res) => {

    try {
        // fetch data
        const {sectionName, sectionId, courseId} = req.body;

        // data validation
        if(!sectionName || !sectionId) {
            return res.status(400).json({
                success:false,
                message:"Missing Properties"
            })
        }

        // update section
        const updatedSection = await Section.findByIdAndUpdate(sectionId, {sectionName}, {new:true});

        // update Course db with this ObjectID
        const updatedCourse = await Course.findById(courseId)
        .populate({ path: 'courseContent', populate: { path: 'subSection' } }); // populate nested objects

        // return res
        res.status(200).json({
            success:true,
            message:"Section updated successfully",
            data:updatedCourse
        })


    } catch (err) {

        res.status(500).json({
            success:false,
            message:"Section updation failed, please try again",
            error:err.message
        })
    }
}


// Delete section
export const deleteSection = async (req, res) => {

    try {

		const { sectionId, courseId }  = req.body;
		await Course.findByIdAndUpdate(courseId, {
			$pull: {
				courseContent: sectionId,
			}
		})
		const section = await Section.findById(sectionId);
		console.log(sectionId, courseId);
		if(!section) {
			return res.status(404).json({
				success:false,
				message:"Section not Found",
			})
		}

		//delete sub section
		await SubSection.deleteMany({_id: {$in: section.subSection}});

		await Section.findByIdAndDelete(sectionId);

		//find the updated course and return 
		const course = await Course.findById(courseId).populate({
			path:"courseContent",
			populate: {
				path: "subSection"
			}
		})
		.exec();

		res.status(200).json({
			success:true,
			message:"Section deleted",
			data:course
		});

	} catch (error) {
		console.error("Error deleting section:", error);
		res.status(500).json({
			success: false,
			message: "Internal server error",
		});
	}
}
