const asynchandler = require("express-async-handler");
const {User,validateUpdateUser} = require("../modles/User");
const bcrypt = require("bcryptjs");
const path = require("path");
const fs = require("fs");
const {cloudinaryUplodeImage,cloudinaryRemoveImage,cloudinaryRemoveMultableImage} = require("../utils/cloudinary");
const {Post} = require("../modles/post");
const {Comment} = require("../modles/comment");



module.exports.getuserCtrl = asynchandler(async (req,res)=>{

    const user = await User.find().select("-password").populate("posts");
    res.status(200).json(user);
});



module.exports.getprofileuserCtrl = asynchandler(async (req,res)=>{

    const user = await User.findById(req.params.id).select("-password").populate("posts");
    if(!user){
     return res.status(403).json({message:"profile id is not found"})
    };

    res.status(200).json(user);
});


module.exports.updateUserprofilectrL = asynchandler( async (req,res) =>{
    const {error} = validateUpdateUser(req.body);
    if(error){
        return res.status(400).json({message:error.details[0].message});
    }
    if(req.body.password){
        const salt = await bcrypt.genSalt(10);
        req.body.password = await bcrypt.hash(req.body.password,salt);
    }
    const UpdateUser = await User.findByIdAndUpdate(req.params.id,{
        $set:{
          username:req.body.username,
          password:req.body.password,
          bio:req.body.bio,
        }
    },{new:true}).select("-password");
    res.status(200).json(UpdateUser);
});



module.exports.getuserCountCtrl = asynchandler(async (req,res)=>{
    const count = await User.countDocuments({});
    res.status(200).json(count);
});


module.exports.profilephotoUplodeCtrl = asynchandler(async (req,res) =>{
   if(!req.file){
    return res.status(400).json({message: "no file provided"});
   }
 
   const imagpath = path.join(__dirname, `../image/${req.file.filename}`);

   const results = await  cloudinaryUplodeImage(imagpath);
   const user = await User.findById(req.user.id)
   if(user.profilePhoto.publicId !==null){
    await cloudinaryRemoveImage(user.profilePhoto.publicId);
   };

   user.profilePhoto = {
    url: results.secure_url,
    publicId: results.public_id,
   }
   await user.save();


    res.status(200).json({
        message: "your profile photo uploded succsessfuly",
        profilePhoto:{ url: results.secure_url, publicId: results.public_id}
    });
    fs.unlinkSync(imagpath);
});


module.exports.DeleteUserProfileCtl = asynchandler(async (req,res) =>{
  const user = await User.findById(req.params.id);
  if(!user){
    return res.status(400).json({message: "user not found"});
  }

  const post = await Post.find({user:user._id});
  const publicIds = post?.map((post) =>post.image.publicId);
  if(publicIds?.length > 0){
    await cloudinaryRemoveMultableImage(publicIds);
  }

  await cloudinaryRemoveImage(user.profilePhoto.publicId);
  await Post.deleteMany({user:user._id});
  await Comment.deleteMany({user:user._id});

  await User.findByIdAndDelete(req.params.id);

  res.status(200).json({message: "your profile has been deleted"});
});




