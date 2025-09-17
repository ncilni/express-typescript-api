import express from 'express';

const app = express();

app.use(express.json());

app.get("/", (req, res) =>{
    return res.send({message:"Hello World",status:200})
});

app.all("/api/all", (req,res)=>{
    return res.sendStatus(200);
})
app.listen(3000, ()=>{
    console.log("Application listening at http://localhost:3000")
});