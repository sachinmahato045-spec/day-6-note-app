
const express = require('express');
const app = express();
const notemodel=require("./models/notes.models")
const path=require("path")
const cors=require("cors")
app.use(cors())
app.use(express.json())
app.use(express.static('./public'))
app.post('/notes',async(req,res)=>{
const {title,description}=req.body
const note=await notemodel.create({
    title,description
})
res.status(201).json({
    message:"note created successfully",
    note
})
})
app.get('/notes',async(req,res)=>{
const note=await notemodel.find()
res.status(200).json({
    message:"note fetch successfully",
    note
})
})
app.delete('/notes/:id',async(req,res)=>{
const noteid=req.params.id
await notemodel.findByIdAndDelete(noteid)
res.status(200).json({
    message:"note deleted successfully"
})
})
app.patch('/notes/:id',async(req,res)=>{
const noteid=req.params.id
const {title}=req.body
await notemodel.findByIdAndUpdate(noteid,{title})
res.status(200).json({
    message:"note updated successfully"
})
})
app.use('*name',(req,res)=>{
    res.sendFile(path.join(__dirname,"..","/public/index.html"))
})
module.exports = app;