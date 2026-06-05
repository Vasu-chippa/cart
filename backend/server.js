import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import User from "./model/user.js";
import Product from "./model/product.js";

const app = express();

app.use(express.json());
app.use(cors());

mongoose
.connect("mongodb://localhost:27017/cart")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// REGISTER
app.post("/register", async (req, res) => {

    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });

    if(existing){
        return res.status(400).json({
            message:"User already exists"
        });
    }

    const user = await User.create({
        name,
        email,
        password
    });

    res.json(user);
});


// LOGIN
app.post("/login", async (req,res)=>{

    const { email,password } = req.body;

    const user = await User.findOne({
        email,
        password
    });

    if(!user){
        return res.status(401).json({
            message:"Invalid Credentials"
        });
    }

    res.json({
        success:true,
        user
    });

});


// GET PRODUCTS
app.get("/products", async(req,res)=>{

    const products = await Product.find();

    res.json(products);

});


// CREATE PRODUCT
app.post("/products", async(req,res)=>{

    const product = await Product.create(req.body);

    res.json(product);

});

app.listen(3000,()=>{
    console.log("Server Running on Port 3000");
});