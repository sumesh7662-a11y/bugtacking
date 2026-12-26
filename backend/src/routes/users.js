const router=require('express').Router();const pool=require('../config/db');const auth=require('../middleware/auth');const roles=require('../middleware/roles');router.use(auth);
router.get('/',async(req,res,next)=>{try{const[r]=await pool.query('SELECT id,name,email,role FROM users ORDER BY name');res.json(r);}catch(e){next(e);}});
router.patch('/:id/role',roles('admin'),async(req,res,next)=>{try{const{role}=req.body;if(!['admin','manager','developer','tester'].includes(role))return res.status(400).json({message:'Invalid role.'});await pool.query('UPDATE users SET role=? WHERE id=?',[role,req.params.id]);res.json({message:'User role updated.'});}catch(e){next(e);}});
module.exports=router;
