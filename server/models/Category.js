import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
    {
        name: {
            type:String,
            required:true,
            trim:true
        },
        description: {
            type:String
        },
        courses: [
            {
                type:mongoose.Schema.Types.ObjectId,
                required:true,
                ref:"Course"
            }
        ],
    }
)

export default mongoose.model("Category", categorySchema);