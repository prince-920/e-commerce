const express=require('express')
const app= express();

const User =require("./db/User")

const cors =require("cors");

require('./db/config')

// app.get("/",( req,resp)=>{
//     resp.send("app is working fine ...")

// });

// const connectDB =async ()=>{
//     mongoose.connect('mongodb://localhost:27017/e-comm');

//     const productSchema= new mongoose.Schema({});
//     const product = mongoose.model('product',productSchema);
//     const data = await product.find();
//     console.log(data);


// }
// connectDB();

// middleware
app.use(express.json());

// using cors as middleware
app.use(cors());


// api route endpoint
app.post("/register", async (req,resp)=>{
    resp.send(req.body); // ye help karta h ki apko result me inside terminal/ postman / react apko same data mile jo ,apne postman ya react ke through bheja h
let user = new User(req.body); // naya user bana diya in db
let result = await user.save();
resp.send(result);

});







//app.listen(5001);

app.listen(5001,()=>{
    console.log("server is running on port 5001");
})