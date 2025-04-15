const fs = require("fs");
const path = require("path");
const asynchandler = require("express-async-handler");
const {Post, validateCreatePost,validateUpdatePost} = require("../modles/post");
const {cloudinaryUplodeImage,cloudinaryRemoveImage} = require("../utils/cloudinary");
const {Comment} = require("../modles/comment");




module.exports.createpostCtrl = asynchandler(async (req,res) =>{
    if(!req.file){
        return res.status(400).json({message:"no image provided"});
    };
    const {error } = validateCreatePost(req.body);
    if(error){
        return res.status(400).json({message:error.details[0].message});
    };
   const imagpath = await path.join(__dirname, `../image/${req.file.filename}`);
   const results = await cloudinaryUplodeImage(imagpath);

  const post = await Post.create({
    title:req.body.title,
    description:req.body.description,
    category:req.body.category,
    user:req.user.id,
    image:{
        url:results.secure_url,
        publicId:results.public_id,
    }
  });
  res.status(201).json(post);
  fs.unlinkSync(imagpath);
});

module.exports.AllgetPostCtrl = asynchandler(async (req,res) =>{
    const Post_per_page = 2;
   const {pageNumber,category}= req.query;
   let posts;

   if(pageNumber){
    posts = await Post.find()
    .skip((pageNumber - 1) * Post_per_page)
    .limit(Post_per_page)
    .sort({createdAt: -1 })
    .populate("user",["-password"]);
   }else if(category){
    posts = await Post.find({ category }).sort({createdAt: -1 }).populate("user",["-password"]);
   }else{
    posts = await Post.find().sort({createdAt: -1 })
            .populate("user",["-password"]);
   }
   res.status(200).json(posts);
});


module.exports.getSinglepostCntrl = asynchandler(async (req,res)=>{
    const post = await Post.findById(req.params.id)
    .populate("user",["-password"])
    .populate("Comment");
    if(!post){
        return res.status(404).json({message: "post not found"});
    }
    res.status(200).json(post);
});


module.exports.grtpostCountCtrl = asynchandler(async (req,res)=>{
    const count = await Post.countDocuments();
    res.status(200).json(count);
});


module.exports.deletepostCtrl = asynchandler(async (req,res)=>{
    const post = await Post.findById(req.params.id);
    if(!post){
        return res.status(404).json({message: "post not found"});
    }  
    if(req.user.isAdmin || req.user.id === post.user.toString()) {
        await Post.findByIdAndDelete(req.params.id);
        await cloudinaryRemoveImage(post.image.publicId);
        await Comment.deleteMany({postId:post._id});
        res.status(200).json({message:"post has been deleted succsessfuly",postId:post._id});
    }else{
        res.status(403).json({message:"accses denide forbeden"});
    }
});

module.exports.updatepostCtrl = asynchandler(async (req,res)=>{
    const {error} = validateUpdatePost(req.body);
    if(error){
        return res.status(400).json({message:error.details[0].message});
    }
    const post = await Post.findById(req.params.id);
    if(!post){
        return res.status(404).json({message:"post not found"});
    }

    if(req.user.id !== post.user.toString()){
        return res.status(403).json({message: "you are not allow"});
    }

    const updatepost = await Post.findByIdAndUpdate(req.params.id,{
        $set:{
            title:req.body.title,
            description:req.body.description,
            category:req.body.category
        }
    },{new:true});
    res.status(200).json(updatepost);
});




module.exports.updateimagepostCtrl = asynchandler(async (req,res)=>{
    if(!req.file){
        return res.status(400).json({message:"no image provided"});
    }
    const post = await Post.findById(req.params.id);
    if(!post){
        return res.status(404).json({message:"post not found"});
    }

    if(req.user.id !== post.user.toString()){
        return res.status(403).json({message: "you are not allow"});
    }
    
     await cloudinaryRemoveImage(post.image.publicId);


     const imagpath = path.join(__dirname,`../image/${req.file.filename}`);
     const results = await cloudinaryUplodeImage(imagpath);


    const updatepost = await Post.findByIdAndUpdate(req.params.id,{
        $set:{
            image:{
                url:results.secure_url,
                publicId:results.public_id,
            }
        }
    },{new:true}).populate("user",["-password"]);
    res.status(200).json(updatepost);
    fs.unlinkSync(imagpath);
});

module.exports.logerpostlikesctrl=asynchandler(async (req,res)=>{
    const loggenInUser =req.user.id;
    const {id:postId} =req.params;
    let post = await Post.findById(req.params.id);
    if(!post){
        return res.status(404).json({message:"post not found"});
    }
    const isPostAllreadyliked=await Post.likes.find((user)=>user.toString()===loggenInUser);
    if(isPostAllreadyliked){
        post= await Post.findByIdAndUpdate(req.params.id,{
         $pull:{
            likes:loggenInUser
            }
        },{new:true});
    }else{
        post= await Post.findByIdAndUpdate(postId,{
         $push:{
            likes:loggenInUser
            }
        },{new:true});
    };
    res.status(200).json(post);
});
