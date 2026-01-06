let mongoose = require("mongoose");
const { type } = require("node:os");
const { ref } = require("node:process");

const BlogSchema  = mongoose.Schema({
    author :{
        type : mongoose.Schema.Types.ObjectId,
        ref :"User"
    }
})


const Blog = mongoose.model("Blog" , BlogSchema)
module.exports = Blog;
