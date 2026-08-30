import mongoose from 'mongoose'
const schema=new mongoose.Schema({sku:{type:String,unique:true},title:{type:String,required:true},slug:{type:String,index:true},description:String,price:{type:Number,required:true,min:0},oldPrice:Number,category:{type:String,index:true},images:[String],image:String,stock:{type:Number,default:20,min:0},active:{type:Boolean,default:true},featured:{type:Boolean,default:false},tags:[String],sizes:[String],colors:[String]},{timestamps:true})
export default mongoose.model('Product',schema)
