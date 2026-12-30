const express = require('express')
const app = express();

// importing schemas
const User = require("./db/User")
const Product=require("./db/Product")

const cors = require("cors");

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


// api route endpoints

//1 -- register route
app.post("/register", async (req, resp) => {
    resp.send(req.body); // ye help karta h ki apko result me inside terminal/ postman / react apko same data mile jo ,apne postman ya react ke through bheja h
    let user = new User(req.body); // naya user bana diya in db
    let result = await user.save();

    // deleting password
    result=result.toObject();
    delete result.password; 


    resp.send(result);


});

// 2--- login route
app.post("/login", async (req, resp) => {
    //resp.send(req.body); // jo req body se mili h wahi response bhej diya

    // now fetching data from the db
    let user = await User.findOne(req.body).select("-password");

    if ( req.body.password&& req.body.email){
         if (user) {
        resp.send(user);
    }
    else {
        resp.send({ result: "No user found" })
    }

    }
    else{
        resp.send({result:"No user found"})
    }
})


// add product route

app.post("/add-product",async(req,resp)=>{
    let product= new Product(req.body);
        let result = await product.save();
        resp.send(result)




})



//app.listen(5001);
app.listen(5001, () => {
    console.log("server is running on port 5001");
})