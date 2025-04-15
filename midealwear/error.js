

  const notfound = (req,res,next)=>{
    const error = new Error(`not found - ${req.originalUrl}`);
    res.status(404);
    next(error);
  }

 
 const errorHandeler = (err,req,res,next)=>{
   const statusCode = res.statusCode === 200 ? 500 :res.statusCode;
   res.status(statusCode).json({
    message:err.message,
    stack:process.env.NODE_ENV==="develobment" ? null :err.stack,
});
 }
 module.exports = {
    errorHandeler,
    notfound,
 }