const express = require("express");
const router = express.Router(); 
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

//Regsiter
router.post("/register" , async(req , res)=>{
const {name , email, password} = req.body;
const  existinguser = await User.findOne({email});
if (existinguser) return res.status(400).json({msg:"User Exist"});

const hashed = await bcrypt.hash(password,10);
const user =  new User({name , email, password:hashed})
await user.save();

const token = jwt.sign({id : User._id} , process.env.JWT_SECRET, {expiresIn :"1h"});
res.json({token , user : {id :User._id , name , email}});
});

//Login
router.post("/login" , async(req , res)=>{
const {email, password} = req.body;
const  user = await User.findOne({email});
if (!user) return res.status(400).json({msg:"Invaild exits"});

const ismatch  = await bcrypt.compare(password , user.password);
if (!ismatch) return res.status(400).json({msg:"Invaild exits"});

const token = jwt.sign({id : User._id} , process.env.JWT_SECRET, {expiresIn :"1h"});
res.json({token , user : {id :User._id  , email}});
});

router.get("/user" ,async(req, res) => {
     const  user = await User.findById(req.user).select("-password");
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});


module.exports = router;