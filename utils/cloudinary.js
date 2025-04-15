

const cloudinary = require("cloudinary");
const { Error } = require("mongoose");



cloudinary.config({
    cloud_name: process.env.Cloudinary_Cloud_Name,
    api_key: process.env.cloudinary_Api_key,
    api_secret: process.env.cloudinary_Api_secret,
});

const cloudinaryUplodeImage = async (fileToUpload) => {
  try {
    const data = await cloudinary.uploader.upload(fileToUpload,{
        resource_type: 'auto',
    });
    return data;
  } catch (error) {
    console.log(error);
    throw new Error("internal server error(cloudinary)");
  }
};




const cloudinaryRemoveImage = async (imagepublicId) => {
    try {
       const result =await cloudinary.uploader.destroy(imagepublicId);
      return result;
    } catch (error) {
      console.log(error);
    throw new Error("internal server error(cloudinary)");
    }
  };

  
const cloudinaryRemoveMultableImage = async (publicIds) => {
  try {
     const result =await cloudinary.v2.api.delete_resources(publicIds);
    return result;
  } catch (error) {
    console.log(error);
    throw new Error("internal server error(cloudinary)");
  }
};

  module.exports = {
    cloudinaryUplodeImage,
    cloudinaryRemoveImage,
    cloudinaryRemoveMultableImage,
  }


