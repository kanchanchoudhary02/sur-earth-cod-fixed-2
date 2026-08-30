import mongoose from 'mongoose'
const schema=new mongoose.Schema({email:{type:String,index:true},code:String,purpose:{type:String,enum:['login','register','reset','checkout'],default:'login'},expiresAt:{type:Date,required:true},attempts:{type:Number,default:0}},{timestamps:true})
schema.index({expiresAt:1},{expireAfterSeconds:0})
export default mongoose.model('Otp',schema)
