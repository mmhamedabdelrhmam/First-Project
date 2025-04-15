

const asynchandler=require("express-async-handler");
const {Category,validateCreateCategory}=require("../modles/Category");




module.exports.CreateCategoryCtlr = asynchandler(async(req,res)=>{
    const {error} = validateCreateCategory(req.body);
    if(error){
        return res.status(400).json({message:error.details[0].message});
    }
    const category = await Category.create({
        title:req.body.title,
        user:req.user.id
    });
    res.status(200).json(category);
});


module.exports.getAllCategoryCtlr = asynchandler(async(req,res)=>{
   const categories = await Category.find();
    res.status(200).json(categories);
});


module.exports.deleteCategoryCtrl = asynchandler(async(req,res)=>{
    const catogory = await Category.findById(req.params.id);
    if(!catogory){
        return res.status(404).json({message:"category is not found"});
    }
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({message:"category is deleted",catogoryId:catogory._id});
});


