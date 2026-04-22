import cloudinary from 'cloudinary'

export const cloudinaryConnect = () => {

    // Configuration
    try {
        cloudinary.config({
            cloud_name: process.env.CLOUD_NAME,
            api_key: process.env.CLOUD_KEY,
            api_secret: process.env.CLOUD_SECRET
        });
    }
    catch (err) {
        console.log("Cloudinary connection failed:", err);
        process.exit(1);
    }
    
}