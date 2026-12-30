// it contains product schema


const mongoose= require ('mongoose');

const productSchema =new mongoose.Schema({
    name :String,
    company : String,
    category : String,
    price:String,
    userId:String

});

module.exports=mongoose.model("products",productSchema);
                                                                                                           
