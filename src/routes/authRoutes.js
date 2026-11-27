const router=require('express').Router(); const c=require('../controllers/authController'); const auth=require('../middleware/auth');
router.post('/user',c.register); router.post('/user/token',c.login); router.get('/user/:id',c.getUser); router.put('/user/:id',auth,c.update); router.delete('/user/:id',auth,c.remove); module.exports=router;
