const asynchandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const {User,validateRegesterUser,validateLoginUser} = require("../modles/User");



module.exports.RegisterUserCtrl = asynchandler(async (req,res) =>{
    const {error} = validateRegesterUser(req.body);
    if(error){
        return res.status(400).json({message:error.details[0].message});
    }
    let user = await User.findOne({email:req.body.email});
    if(user){
        return res.status(400).json({message: "user is ordy exsit"});
    }

    const salt = await bcrypt.genSalt(10);
    const hashpassword = await bcrypt.hash(req.body.password,salt);
    
    user = new User({
        username:req.body.username,
        email:req.body.email,
        password:hashpassword ,
    });
    await user.save();
    res.status(201).json({message: "you registerd successfuly"})
});


module.exports.LoginUserCtrl = asynchandler(async (req,res)=>{
    const {error} = validateLoginUser(req.body);
    if(error){
        return res.status(400).json({message:error.details[0].message});
    }
    const user = await User.findOne({email:req.body.email});
    if(!user){
        return res.status(400).json({message:"invaled email or passored"});
    }
    const chekPasswored = await bcrypt.compare(req.body.password,user.password);
    if(!chekPasswored){
        return res.status(400).json({message:"invaled email or passwored"});
    }

     const token = user.genaretAuthToken();

    res.status(200).json({
        _id: user._id,
        isAdmin:user.isAdmin,
        profilePhoto:user.profilePhoto,
        token,
        username:user.username,
    });
}); 


