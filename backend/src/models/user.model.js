const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    mail: {
        type: String,
        requirted: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
    }
},
{
    timestamps: true
}
    
)
const userModel = mongoose.model("user",userSchema);
module.exports = userModel;