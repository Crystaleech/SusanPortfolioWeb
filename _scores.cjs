'use strict';
const { DatabaseSync } = require('node:sqlite');
const { randomUUID, randomInt, createHash } = require('node:crypto');
const { join, dirname } = require('node:path');
const rules=require('./atelier/play/rules.js');
const posts=require('./atelier/play/MessageData.json');
const file=process.env.POCKET_DB||join(process.env.LOCALAPPDATA||require('node:os').homedir(),'CelinePocket','scores.sqlite');
require('node:fs').mkdirSync(dirname(file),{recursive:true});
const db=new DatabaseSync(file);
db.exec(`PRAGMA busy_timeout=3000;
CREATE TABLE IF NOT EXISTS records(game TEXT, player TEXT, name TEXT, score INTEGER, bonus INTEGER, stamp INTEGER, PRIMARY KEY(game,player));
CREATE INDEX IF NOT EXISTS ranking ON records(game,score DESC,bonus DESC,stamp);`);
const save=db.prepare(`INSERT INTO records VALUES (?,?,?,?,?,?)
ON CONFLICT(game,player) DO UPDATE SET score=excluded.score,bonus=excluded.bonus,stamp=excluded.stamp
WHERE excluded.score>records.score OR (excluded.score=records.score AND excluded.bonus>records.bonus)`);
const ranks='SELECT name,score,bonus,player,ROW_NUMBER() OVER (ORDER BY score DESC,bonus DESC,stamp,rowid) AS rank FROM records WHERE game=?';
const list=db.prepare('SELECT name,score,bonus,rank FROM ('+ranks+') ORDER BY rank LIMIT 10 OFFSET ?');
const personal=db.prepare('SELECT score,bonus,rank FROM ('+ranks+') WHERE player=?');
const total=db.prepare('SELECT COUNT(*) AS n FROM records WHERE game=?');
const sessions=new Map();
function start(game){
  const order=[];
  if(game==='moderator'){
    const pool=posts.map((_,i)=>i);
    while(order.length<10)order.push(...pool.splice(randomInt(pool.length),1));
  }
  if(sessions.size>=6000)sessions.delete(sessions.keys().next().value);
  const id=randomUUID();
  sessions.set(id,{game,order,started:Date.now()});
  return {id,order};
}
setInterval(()=>{for(const [key,item] of sessions)if(Date.now()-item.started>3600000)sessions.delete(key)},60000).unref();
module.exports=async (req,res,url)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  const send=(code,data)=>{res.writeHead(code);res.end(JSON.stringify(data))};
  const bad=()=>send(400,{error:'invalid round'});
  const match=url.pathname.match(/^\/api\/(play|scores)\/(sushi|moderator)$/);
  if(!match)return send(404,{});
  const [,op,game]=match;
  const localPreview=req.headers.origin==='http://127.0.0.1:8771'&&req.headers.host==='127.0.0.1:8772';
  if(localPreview){
    res.setHeader('Access-Control-Allow-Origin',req.headers.origin);
    res.setHeader('Vary','Origin');
    res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers','Content-Type');
    if(req.method==='OPTIONS'){res.writeHead(204);return res.end()}
  }
  if(req.method==='GET'&&op==='scores'){
    const offset=Math.max(0,Number(url.searchParams.get('offset'))|0);
    return send(200,{rows:list.all(game,offset),total:total.get(game).n});
  }
  if(req.method!=='POST'||req.headers['content-type']?.split(';')[0]!=='application/json')return bad();
  if(!localPreview&&req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return send(403,{});
  let raw='';
  req.setEncoding('utf8');
  for await(const part of req){raw+=part;if(raw.length>65536)return bad()}
  if(op==='play')return send(200,start(game));
  let payload;
  try{payload=JSON.parse(raw)}catch{return bad()}
  const {id,name,visitor,actions}=payload||{},s=sessions.get(id);
  if(!s||s.game!==game||typeof name!=='string'||!name.trim()||name.length>24||/[\x00-\x1f\x7f-\x9f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/u.test(name)||
    typeof visitor!=='string'||!/^[a-f0-9-]{32,40}$/i.test(visitor)||!Array.isArray(actions)||actions.length>1600)return bad();
  const nick=name.trim().normalize('NFC');
  const player=createHash('sha256').update(visitor+'|'+nick.toLowerCase()).digest('hex');
  if(s.saved)return player===s.saved?send(200,personal.get(game,player)):bad();
  let result;
  try{
    if(game==='moderator'){
      if(actions.length!==10)return bad();
      result=rules.shift(posts,s.order,actions);
    }else{
      if(Date.now()-s.started<59980)return bad();
      result=rules.replay(actions);
    }
  }catch{return bad()}
  save.run(game,player,nick,result.score,result.bonus,Date.now());
  s.saved=player;
  send(200,personal.get(game,player));
};
