
const jwt = require("jsonwebtoken");



function veryfiytoken (req,res,next){
    const authtoken = req.headers.authorization;
    if(authtoken){
        const token = authtoken.split(" ")[1];
        try {
           const decadedpsylode = jwt.verify(token,process.env.JWT_SCRET);
           req.user =decadedpsylode;
           next();
        } catch (error) {
            return res.status(401).json({message: "invaled token"});
        }
    }else{
        res.status(403).json({message: "no token provided"});
    }
};

 function verifytokenandadman (req,res,next){
    veryfiytoken (req,res,()=>{
        if(req.user.isAdmin){
            next();
        }else{
            return res.status(403).json({message:"not allow, anly adman"});
        }
    })
 };

 function verifytokenonlyuser (req,res,next){
    veryfiytoken (req,res,() => {
      if(req.user.id === req.params.id){
        next();
      }else{
        return res.status(403).json({message:"not allowed only user himself"});
      }
    })
 };



 function verifytokenandAthorizatian (req,res,next){
    veryfiytoken (req,res,() => {
      if(req.user.id === req.params.id|| req.user.isAdmin){
        next();
      }else{
        return res.status(403).json({message:"not allowed only user himself or adman"});
      }
    })
 };




module.exports = {
    veryfiytoken,
    verifytokenandadman,
    verifytokenonlyuser,
    verifytokenandAthorizatian ,
}