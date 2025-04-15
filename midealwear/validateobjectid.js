

const mongooose = require("mongoose");


module.exports = (req,res,next) =>{
    if(!mongooose.Types.ObjectId.isValid(req.params.id)){
        return res.status(400).json({message: "invalied id"});
    }
    next();
}


