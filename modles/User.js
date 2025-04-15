const mongoose = require("mongoose");
const Joi = require('joi');
const jwt = require("jsonwebtoken");


const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required:true,
        trim:true,
        minlength:4,
        maxlength:100,
    },
     email:{
        type: String,
        required:true,
        trim:true,
        minlength:4,
        maxlength:100,
        unique:true,
    },
    password:{
        type: String,
        required:true,
        trim:true,
        minlength:9,
    },
      profilePhoto:{
        type: Object,
        default:{
            url:"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",  
            publicId:null,
        }
    },
     bio:{
        type: String,
    },
     isAdmin:{
        type: Boolean,
      default:false,
    },
},{
    timestamps:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true},
});

  userSchema.virtual("posts",{
    ref:"Post",
    foreignField:"user",
    localField:"_id",
  });

userSchema.methods.genaretAuthToken = function (){
   return jwt.sign({id:this._id,isAdmin:this.isAdmin},process.env.JWT_SCRET);
}



const User = mongoose.model("User",userSchema);


function validateRegesterUser(obj){
    const Schema= Joi.object({
        username:Joi.string().trim().min(4).max(100).required(),
      email:Joi.string().trim().min(4).max(100).required().email(),
      password:Joi.string().trim().min(9).required(),
    });
    return Schema.validate(obj);
}

function validateLoginUser(obj){
    const Schema= Joi.object({
      email:Joi.string().trim().min(4).max(100).required().email(),
      password:Joi.string().trim().min(9).required(),
    });
    return Schema.validate(obj);
}

function validateUpdateUser(obj){
    const Schema= Joi.object({
      username:Joi.string().trim().min(4).max(100),
      password:Joi.string().trim().min(9),
      bio:Joi.string(),
    });
    return Schema.validate(obj);
}






module.exports = {
    User,
    validateRegesterUser,
    validateLoginUser,
    validateUpdateUser,
}

