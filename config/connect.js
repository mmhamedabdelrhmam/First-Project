const mongoose = require("mongoose");


module.exports = async () =>{
    try {
        await mongoose.connect(process.env.MONDO_URL);
        console.log("connected to mongodb***");
    } catch (error) {
        console.log("connected is wrong to mongodb", error);
    }
}  






