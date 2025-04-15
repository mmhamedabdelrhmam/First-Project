

const mongoose = require("mongoose");
const Joi = require("joi");




const CatogorySchema = new mongoose.Schema({
   
    
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
       required:true,
    },
    title:{
        type:String,
        required:true,
        trim:true,
    },
},{
    timestamps:true,
});
const Category = mongoose.model("Category",CatogorySchema);


function validateCreateCategory(obj){
    const Schema = Joi.object({
        title:Joi.string().trim().required().label("title"),
    });
    return Schema.validate(obj);
};


module.exports = {
    Category,
    validateCreateCategory,
}