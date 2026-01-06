 const express  = require('express');
const ConnectDb = require("./db/db.js")
const app = express();
const UserModel = require("./Model/User.js")

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

// POST /users

// POST /blogs

// GET /blogs → populate author

app.post("/users" , async (req,res)=>{
 try {
    let UserData = await UserModel.create({
        name : "Kirteeraj",
        email : "jhala@gmail.com"
    })

  return  res.json({
        successs : true,
        Data : UserData
    })

 } catch (error) {

     return  res.json({
        successs : false,
        Message : error.message
    }) 
 }
})

app.post("/blogs" , async (req,res)=>{
 try {
   
 } catch (error) {

     return  res.json({
        successs : false,
        Message : error.message
    }) 
 }
})

app.use((req, res) => {
  res.status(404).send('404 Not Found');
});

app.listen(PORT, () => {
    ConnectDb()
  console.log('Server is running on port: ', PORT);
});