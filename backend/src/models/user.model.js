import mongoose, { Schema } from 'mongoose'
import bcrypt from "bcryptjs"
import jwt from 'jsonwebtoken'

const userSchema = new Schema({
    fullname:{
        type:String,
        required:true,
        trim:true
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
         
    },
    avatar:{
        type:String,
        required:true,
         
    },
    coverimage:{
        type:String,
         
    }
    // we will add some more fields .
},{timestamps:true})

userSchema.pre('save',async function (){
    if(!this.isModified("password")) next()
    this.password = await bcrypt.hash(this.password,10)
    next()
})

userSchema.methods.comparePassword = async function (plainPassword){
   return await bcrypt.compare(plainPassword,this.password)
}

export default userSchema