import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import User from "./models/user.js";

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/belief")
.then(()=> {
    console.log("Mongodb connected");
})
.catch((err) =>{
   console.error(err);
});

app.get("/", (req,res) =>{
    res.send("<h2>hii this is beleaf teach</h2>")
});

 app.post("/users", async(req,res) =>{
    const user = new User(req.body);
    await user.save();
    res.send(user);
 });

 app.get("/users", async(req,res) =>{
     const users = await User.find();
    res.send(users);
 });

 app.put("/users/:id", async(req,res) =>{
     const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new: true}
     );
    res.send(user);

 });

 app.delete("/users/:id", async(req,res) => {
   await User.findByIdAndDelete(req.params.id);
   res.send({message: " deleted successfully"});

 })

app.listen(5000, () =>{
    console.log("server running on port 5000");
});