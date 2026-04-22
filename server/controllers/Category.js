import Category from '../models/Category.js'
function getRandomInt(max) {
    return Math.floor(Math.random() * max)
}

export const createCategory = async (req, res) => {

    try {
        // fetch
        const { name, description } = req.body;

        // validation
        if (!name || !description) {
            return res.status(400).json({
                success: false,
                message: "Name and Description of a Category is required"
            })
        }

        // match existing categories
        const existingCategory = await Category.findOne({ name });
        if (existingCategory) {
            return res.status(403).json({
                success: false,
                message: "Category already exists"
            })
        }

        // create entry in DB
        const category = await Category.create({
            name,
            description
        })

        // send response
        res.status(200).json({
            success: true,
            message: "Category created successfully",
            data: category
        })


    } catch (err) {

        res.status(500).json({
            success: false,
            message: "Category creation failed:",
            error: err.message
        })
    }
}

export const showAllCategories = async (req, res) => {

    try {
        // fetch all Categorys
        const categories = await Category.find({});

        res.status(200).json({
            success: true,
            message: "Successfully fetched all categories",
            categories
        })

    } catch (err) {

        res.status(500).json({
            success: false,
            message: "Failed to fetch all categories",
            error: err.message
        })
    }
}


// show category page details
// export const categoryPageDetails = async (req, res) => {

//     try {
//         // fetch data
//         const {categoryId} = req.body;

//         // get courses of specified category
//         const selectedCategory = await Category.findById(categoryId);
//         if(!selectedCategory) {
//             res.status(500).json({
//                 success:false,
//                 message:"Category not found, please enter valid category"
//             })
//         }

//         // get courses of different categories
//         const differentCategories = await Category.find(
//             {
//                 _id: {$ne: categoryId}
//             }
//         ).populate("courses").exec();

//         // get top-selling courses
//         const topSellingCourses = await Category.aggregate([
//             {
//                 $match: {
//                     category: { $ne: categoryId }  // Exclude the specified category
//                 }
//             },
//             {
//                 $addFields: {
//                     studentsCount: { $size: "$studentsEnrolled" }  // Calculate the length of studentsEnrolled
//                 }
//             },
//             {
//                 $sort: { studentsCount: -1 }  // Sort by studentsCount in descending order
//             },
//             {
//                 $limit: 10  // Optionally, limit to top 5 courses
//             },
//         ])

//         // return response
//         res.status(200).json({
//             success:true,
//             message:"Category courses fetched successfully",
//             selectedCategory,
//             differentCategories,
//             topSellingCourses
//         })


//     } catch (err) {
//         res.status(500).json({
//             success:false,
//             error:err.message
//         })
//     }
// }
export const categoryPageDetails = async (req, res) => {
    try {
        const { categoryId } = req.body;

        // Get courses for the specified category
        const selectedCategory = await Category.findById(categoryId)
            .populate({
                path: "courses",
                match: { status: "Published" },
                populate: "ratingAndReviews",
            })
            .exec()

        // Handle the case when the category is not found
        if (!selectedCategory) {
            return res
                .status(404)
                .json({ success: false, message: "Category not found" })
        }
        // Handle the case when there are no courses
        if (selectedCategory.courses.length === 0) {

            return res.status(404).json({
                success: false,
                message: "No courses found for the selected category.",
            })
        }

        // Get courses for other categories
        const categoriesExceptSelected = await Category.find({
            _id: { $ne: categoryId },
        })
        let differentCategory = await Category.findOne(
            categoriesExceptSelected[getRandomInt(categoriesExceptSelected.length)]
                ._id
        )
        .populate({
            path: "courses",
            match: { status: "Published" },
        }).exec()

        // Get top-selling courses across all categories
        const allCategories = await Category.find()
            .populate({
                path: "courses",
                match: { status: "Published" },
                populate: {
                    path: "instructor",
                },
            })
            .exec()
        const allCourses = allCategories.flatMap((category) => category.courses)
        const mostSellingCourses = allCourses
            .sort((a, b) => b.sold - a.sold)
            .slice(0, 10)
            
        res.status(200).json({
            success: true,
            data: {
                selectedCategory,
                differentCategory,
                mostSellingCourses,
            },
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        })
    }
}