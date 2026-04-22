
import mongoose from "mongoose";

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);

        console.log("DB Connected");

    } catch (err) {
        console.log("DB Connection Failed:", err);
    }
}

export default dbConnect;
