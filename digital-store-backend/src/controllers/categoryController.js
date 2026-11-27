const service=require('../services/categoryService');
exports.list=async(req,res,next)=>{try{res.json(await service.list(req.query));}catch(e){next(e);}};
exports.get=async(req,res,next)=>{try{res.json(await service.get(req.params.id));}catch(e){next(e);}};
exports.getBySlug=async(req,res,next)=>{try{res.json(await service.getBySlug(req.params.slug));}catch(e){next(e);}};
exports.create=async(req,res,next)=>{try{res.status(201).json(await service.create(req.body));}catch(e){next(e);}};
exports.update=async(req,res,next)=>{try{await service.update(req.params.id,req.body);res.status(204).end();}catch(e){next(e);}};
exports.remove=async(req,res,next)=>{try{await service.remove(req.params.id);res.status(204).end();}catch(e){next(e);}};
