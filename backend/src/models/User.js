import mongoose from 'mongoose'
const schema=new mongoose.Schema({name:{type:String,trim:true},email:{type:String,required:true,unique:true,lowercase:true,trim:true},phone:{type:String,trim:true},passwordHash:String,role:{type:String,enum:['customer','admin'],default:'customer'},verified:{type:Boolean,default:false},addresses:[{label:String,name:String,phone:String,line1:String,line2:String,city:String,state:String,pincode:String,country:{type:String,default:'India'}}],wishlist:[String],createdAt:{type:Date,default:Date.now}},{timestamps:true})
export default mongoose.model('User',schema)
