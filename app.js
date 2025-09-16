const express=require('express');
const { title } = require('process');
const mongoose=require('mongoose')
const cors=require('cors')
const bcrypt=require('bcrypt')
const app=express();
const port=process.env.port || 3000
app.use(express.json())  
app.use(cors());
const dotenv=require('dotenv')
dotenv.config();
async function connection(){
    await mongoose.connect(process.env.mongodburl)
    console.log(process.env.mongodburl)
}

let productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    image:{
        type:String,
        required:true
    }
})
let productmodel=mongoose.model('products',productSchema)



app.get('/status',function(req,res){
 res.json({
    status:"Active"
 })
})
app.post('/products',async (req,res) =>{
    try{
        const{name,price,image}=req.body
        let product=productmodel({name,price,image})
        await product.save()
        res.status(201).json({
            message:"product is added📱"
        })
    }catch (error){
        res.json({
            error:error.message
        })
    }
})
app.get('/products',async (req,res) =>{
    try{
        let product=await productmodel.find()
        res.status(200).json({product});
    }catch (error){
        res.json({
            error:error.message
        })
    }
})
app.post('/register',async (req,res) => {
    try{
        const{username,password,email}=req.body;
    let user=await usermodel.findOne({username})
    if(user) return res.json({message:"user is already exists"})
    let hashedpassword=await bcrypt.hash(possword,5)
    let finaluser=usermodel({username,password:hashedpassword,email})
    await finaluser.save()

    res.status(201).json({
        message:"registration successfull"
    })
    }catch(error){
        res.json({
            error:error.message
        })
    }
})

app.listen(port,function(){
    console.log(`the server is running on ${port}`)
    connection();
})

app.post('/login', async function(req,res){
    try {
        const {username,password}=req.body;
        let user=await usermodel.findOne({username})
        if (!user) return res.json({message:"user not found"})
        let isMatch=await bcrypt.compare(password,user.password)
        if (!isMatch) return res.json({message:"invalid credentials"})
        res.status(200).json({
            message:"login successful"
        })
    } catch (error) {
        res.json({
            error:error.message
        })
    }
})  
