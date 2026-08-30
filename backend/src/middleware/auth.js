import jwt from 'jsonwebtoken'
import User from '../models/User.js'
export async function optionalAuth(req,res,next){try{const token=(req.headers.authorization||'').replace(/^Bearer\s+/,''); if(token) req.user=await User.findById(jwt.verify(token,process.env.JWT_SECRET).id); }catch{} next()}
export async function auth(req,res,next){try{const token=(req.headers.authorization||'').replace(/^Bearer\s+/,''); if(!token) return res.status(401).json({message:'Login required'}); const p=jwt.verify(token,process.env.JWT_SECRET); req.user=await User.findById(p.id); if(!req.user) throw new Error(); next()}catch{return res.status(401).json({message:'Invalid or expired session'})}}
export function admin(req,res,next){if(req.user?.role!=='admin') return res.status(403).json({message:'Admin access required'}); next()}
export const signUser=u=>jwt.sign({id:u._id,role:u.role},process.env.JWT_SECRET,{expiresIn:'7d'})
