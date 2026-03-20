const express = require('express');
cpnst cookieParser = require('cookie-parser');


const app = express();
app.use(cookieParser())
app.use(express.json());
app.get("/", (req,res)=>{

    res.send("Hello WOrld")
})
module.exports = app;
