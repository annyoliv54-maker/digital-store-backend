const app=require('./app'); const {sequelize}=require('./models'); const port=process.env.PORT||3000;
(async()=>{try{await sequelize.authenticate(); console.log('Banco conectado.'); app.listen(port,()=>console.log(`API disponível em http://localhost:${port}`));}catch(err){console.error('Não foi possível iniciar:',err.message);process.exit(1);}})();
