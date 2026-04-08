const express = require('express');
const app=express();
app.get('/',function (req,res){
res.send("Home Page");
});
app.get('/about',(req,res)=>{
res.send("About Page");
});
app.get('/contact',(req,res)=>{
res.send("Contact Page");
});
app.get('/'student:id',(req,res)=>
    {
res.send("Student ID"+req.query.course);
});
app.get('/'search',(req,res)=>
    {
const course=req.query.course;
res.send("Course"+course);
});
app.listen(4000,function(){
console.log("Server running on");
});