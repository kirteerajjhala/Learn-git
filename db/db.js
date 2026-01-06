let mongoose = require("mongoose");

const ConnectDb = ()=>{
    mongoose.connect("mongodb://localhost:27017/Populate").then(()=>{
        console.log("mongoDB is connected")
    })
}

module.exports = ConnectDb