
// it contains schema /model of user

const mongoose= require ('mongoose');

const userSchema =new mongoose.Schema({
    name :String,
    email : String,
    password : String
});

module.exports=mongoose.model("users",userSchema);
                                                                                                           
