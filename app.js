const express= require("express");
const connect =require("./config/connect");
const { errorHandeler,notfound } = require("./midealwear/error");
require("dotenv").config();
connect();



const app=express();

app.use(express.json());
app.use("/api/auth",require("./routes/authRoute"));
app.use("/api/user",require("./routes/userRoute"));
app.use("/api/posts",require("./routes/postsRoute"));
app.use("/api/comments",require("./routes/CommentRoute"));
app.use("/api/category",require("./routes/categoryRoute"));

app.use(notfound);
app.use(errorHandeler);
app.use("/api/user/profile",require("./routes/userRoute"));



const port =process.env.PORT || 5000;
app.listen(port,()=> {
    console.log(`server is running to ${process.env.NODE_ENV} node on port ${port}`)
});

