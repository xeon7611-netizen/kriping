import {redis,siap,KEY_STOK as KEY} from './_kv.js'

const AWAL={'Asin Gurih':20,'Mentega':20,'Karamel Tipis':20}

const KURANG=`local cur=tonumber(redis.call('HGET',KEYS[1],ARGV[1]))
if not cur then return -1 end
local sisa=cur-tonumber(ARGV[2])
if sisa<0 then sisa=0 end
redis.call('HSET',KEYS[1],ARGV[1],sisa)
return sisa`

async function bacaStok(){
 const names=Object.keys(AWAL)
 const vals=await redis('HMGET',KEY,...names)
 const stock={}
 for(let i=0;i<names.length;i++){
  if(vals[i]==null){
   stock[names[i]]=AWAL[names[i]]
   await redis('HSETNX',KEY,names[i],AWAL[names[i]])
  }else stock[names[i]]=Number(vals[i])
 }
 return stock
}

export default async function handler(req,res){
 if(!siap)return res.status(503).json({error:'KV belum dikonfigurasi'})
 try{
  if(req.method==='GET'){
   return res.status(200).json({stock:await bacaStok()})
  }
  if(req.method==='POST'){
   const body=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{})
   const items=body.items
   if(!items||typeof items!=='object')return res.status(400).json({error:'items wajib diisi'})
   for(const [name,qty] of Object.entries(items)){
    if(!(name in AWAL)||!Number.isInteger(qty)||qty<1||qty>99)return res.status(400).json({error:'Item tidak valid'})
   }
   for(const [name,qty] of Object.entries(items)){
    const sisa=await redis('EVAL',KURANG,1,KEY,name,qty)
    if(sisa===-1)await redis('HSETNX',KEY,name,Math.max(0,AWAL[name]-qty))
   }
   return res.status(200).json({stock:await bacaStok()})
  }
  res.setHeader('Allow','GET, POST')
  return res.status(405).json({error:'Metode tidak didukung'})
 }catch(e){
  return res.status(500).json({error:'Gagal mengakses stok'})
 }
}
