const mongoose = require('mongoose');
function connection()
{
    mongoose.connect("mongoose://localhost:27017/food-view")
        .then(() =>{
            console.log("Mongoose connected");
        })
        .catch((err)=>{
            console.log("MongDB connection error:", err);
        })
}
module.exports = connectDB;