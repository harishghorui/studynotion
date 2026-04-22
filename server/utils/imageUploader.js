import cloudinary from 'cloudinary';

export const uploadImageToCloudinary = async (file, folder, height, quality) => {
    try {
        const options = { folder };
        if (height) options.height = height;
        if (quality) options.quality = quality;
        options.resource_type = "auto";

        const result = await cloudinary.v2.uploader.upload(file.tempFilePath, options);
        return result;
    } catch (error) {
        console.error("Error uploading image to Cloudinary:", error);
        return { success: false, message: error.message };
    }
};
