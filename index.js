const express=require('express');
const app=express();

//logging Middleware
app.use((req,res,next)=>{
    console.log(`${req.method} request made to ${req.url}`);
    next();
})

//Products routes
app.get('/products',(req,res)=>{
    res.send(`Here is the list of all products.`);
})

app.post('/products',(req,res)=>{
    res.send("A new product has been added.");
})

//Category routes
app.get('/categories',(req,res)=>{
    res.send(`Here is the list of all categories.`)
})

app.post('/categories',(req,res)=>{
    res.send(`A new category has been created.`);
})

const port=3000;
app.listen(port,()=>{
    console.log(`Serever is running on http://localhost:${port}`);
})