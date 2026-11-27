const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'availability.json');
fs.mkdirSync(DATA_DIR, {recursive:true});
if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, JSON.stringify({blocked:[]}, null, 2));
app.use(express.json({limit:'20kb'}));
app.use(express.static(path.join(__dirname,'public')));
const tokens = new Map();
function readDB(){try{return JSON.parse(fs.readFileSync(DB_FILE,'utf8'))}catch{return {blocked:[]}}}
function writeDB(data){fs.writeFileSync(DB_FILE,JSON.stringify(data,null,2))}
function auth(req,res,next){
 const token=(req.headers.authorization||'').replace(/^Bearer\s+/,'');
 if(!token || !tokens.has(token)) return res.status(401).json({error:'Não autorizado'});
 next();
}
app.get('/api/availability',(req,res)=>res.json(readDB()));
app.post('/api/admin/login',(req,res)=>{
 if(!ADMIN_PASSWORD) return res.status(503).json({error:'Senha administrativa não configurada no servidor'});
 const supplied=String(req.body.password||'');
 const a=Buffer.from(supplied),b=Buffer.from(ADMIN_PASSWORD);
 if(a.length!==b.length || !crypto.timingSafeEqual(a,b)) return res.status(401).json({error:'Senha incorreta'});
 const token=crypto.randomBytes(32).toString('hex');tokens.set(token,true);
 res.json({token});
});
app.post('/api/admin/blocked',auth,(req,res)=>{
 const date=String(req.body.date||'');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.status(400).json({error:'Data inválida'});
 const db=readDB();if(!db.blocked.includes(date))db.blocked.push(date);
 db.blocked.sort();writeDB(db);res.json(db);
});
app.delete('/api/admin/blocked',auth,(req,res)=>{
 const date=String(req.query.date||'');
 // For consistency, accept date in JSON body too on DELETE.
 const chosen=date || String(req.body?.date||'');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(chosen)) return res.status(400).json({error:'Data inválida'});
 const db=readDB();db.blocked=db.blocked.filter(x=>x!==chosen);writeDB(db);res.json(db);
});
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'public','index.html')));
app.listen(PORT,()=>console.log(`HM reservas ativo na porta ${PORT}`));
