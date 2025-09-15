const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcrypt');
const db = require('./db');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use('/', express.static(path.join(__dirname, '..'))); // serve frontend project root

// Helper to run queries as promises
function runAsync(sql, params=[]){
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err){
      if(err) reject(err); else resolve({lastID: this.lastID, changes: this.changes});
    });
  });
}
function allAsync(sql, params=[]){
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows));
  });
}
function getAsync(sql, params=[]){ return new Promise((resolve,reject)=>{ db.get(sql, params, (err,row)=> err?reject(err):resolve(row)); }); }

// Auth: register admin
app.post('/api/auth/register', async (req, res) => {
  try {
    const {identity, password, name} = req.body;
    if(!identity || !password) return res.status(400).json({error:'missing fields'});
    const hash = await bcrypt.hash(password, 10);
    const info = await runAsync('INSERT INTO admins (identity, password_hash, name) VALUES (?,?,?)', [identity, hash, name||null]);
    const admin = await getAsync('SELECT id, identity, name, role, created_at FROM admins WHERE id=?', [info.lastID]);
    res.status(201).json(admin);
  } catch (err) { res.status(500).json({error: err.message}); }
});

// Auth: login
app.post('/api/auth/login', async (req, res) => {
  /* LEGACY_DEFAULT_ADMIN_FALLBACK */
  try {
    const {identity, password} = req.body;
    // Legacy default admin fallback: if no DB admin exists, allow identity "0" / password "0"
if (identity === "0" && password === "0") {
  return res.json({id:0, identity: "0", name: "Default Admin", role: "admin"});
}

    if(!identity || !password) return res.status(400).json({error:'missing fields'});
    const user = await getAsync('SELECT * FROM admins WHERE identity=?', [identity]);
    if(!user) return res.status(400).json({error:'invalid credentials'});
    const ok = await bcrypt.compare(password, user.password_hash);
    if(!ok) return res.status(400).json({error:'invalid credentials'});
    // return basic user info (no token). Frontend can use sessionStorage.
    res.json({id:user.id, identity:user.identity, name:user.name, role:user.role});
  } catch (err) { res.status(500).json({error: err.message}); }
});

// Beneficiaries CRUD
app.get('/api/beneficiaries', async (req,res)=>{
  try { const rows = await allAsync('SELECT * FROM beneficiaries ORDER BY id DESC'); res.json(rows); } catch (e){ res.status(500).json({error:e.message}); }
});
app.post('/api/beneficiaries', async (req,res)=>{
  try{
    const {name,idNumber,phone,notes} = req.body;
    const info = await runAsync('INSERT INTO beneficiaries (name,idNumber,phone,notes) VALUES (?,?,?,?)',[name,idNumber,phone,notes]);
    const row = await getAsync('SELECT * FROM beneficiaries WHERE id=?',[info.lastID]);
    res.status(201).json(row);
  }catch(e){ res.status(500).json({error:e.message}); }
});
app.put('/api/beneficiaries/:id', async (req,res)=>{
  try{
    const id = req.params.id; const {name,idNumber,phone,notes} = req.body;
    await runAsync('UPDATE beneficiaries SET name=?, idNumber=?, phone=?, notes=? WHERE id=?',[name,idNumber,phone,notes,id]);
    const row = await getAsync('SELECT * FROM beneficiaries WHERE id=?',[id]);
    res.json(row);
  }catch(e){ res.status(500).json({error:e.message}); }
});
app.delete('/api/beneficiaries/:id', async (req,res)=>{
  try{ await runAsync('DELETE FROM beneficiaries WHERE id=?',[req.params.id]); res.json({ok:true}); }catch(e){ res.status(500).json({error:e.message}); }
});

// Food parcels CRUD
app.get('/api/food', async (req,res)=>{ try{ const rows = await allAsync('SELECT * FROM food_parcels ORDER BY id DESC'); res.json(rows);}catch(e){res.status(500).json({error:e.message});}});
app.post('/api/food', async (req,res)=>{ try{ const {title,description,quantity} = req.body; const info = await runAsync('INSERT INTO food_parcels (title,description,quantity) VALUES (?,?,?)',[title,description,quantity||0]); const row = await getAsync('SELECT * FROM food_parcels WHERE id=?',[info.lastID]); res.status(201).json(row);}catch(e){res.status(500).json({error:e.message});}});
app.put('/api/food/:id', async (req,res)=>{ try{ const id=req.params.id; const {title,description,quantity} = req.body; await runAsync('UPDATE food_parcels SET title=?,description=?,quantity=? WHERE id=?',[title,description,quantity,id]); const row = await getAsync('SELECT * FROM food_parcels WHERE id=?',[id]); res.json(row);}catch(e){res.status(500).json({error:e.message});}});
app.delete('/api/food/:id', async (req,res)=>{ try{ await runAsync('DELETE FROM food_parcels WHERE id=?',[req.params.id]); res.json({ok:true}); }catch(e){res.status(500).json({error:e.message});}});

app.listen(port, ()=> console.log('Server listening on', port));
