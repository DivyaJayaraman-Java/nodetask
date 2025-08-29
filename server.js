const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();
const app=(express());
app.use(express.json());

const authRoute = require("./routes/auth");
app.use("/api/auth", authRoute);


mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err))   

app.listen(process.env.PORT ,() => console.log('Server Running on  port ${process.env.PORT}'));
