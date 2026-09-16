const express=require("express");
const app=express();
const PORT=1509

app.get('/',(req,res)=>{
    res.send("Hey Bitches");
})
app.get('/krish',(req,res)=>{
    res.send("Hey B Bitches");
})
app.get('/aman',(req,res)=>{
    res.send("Hey W Bitches");
})

app.listen(PORT,(res,req)=>{
    console.log("Listening on port: ${port}");
})