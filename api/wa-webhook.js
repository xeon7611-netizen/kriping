import crypto from 'node:crypto'
import {siap,teks,formatUlasan,simpanUlasan,RASA} from './_kv.js'

export const config={api:{bodyParser:false}}

async function bacaBody(req){
 const buf=[]
 for await(const c of req)buf.push(typeof c==='string'?Buffer.from(c):c)
 return Buffer.concat(buf).toString('utf8')
}

export default async function handler(req,res){
 if(req.method==='GET'){
  const q=new URL(req.url,'https://x').searchParams
  const token=process.env.WA_VERIFY_TOKEN
  if(token&&q.get('hub.mode')==='subscribe'&&q.get('hub.verify_token')===token){
   return res.status(200).send(String(q.get('hub.challenge')||''))
  }
  return res.status(403).send('verifikasi gagal')
 }
 if(req.method!=='POST')return res.status(405).json({error:'Metode tidak didukung'})

 const raw=await bacaBody(req)
 const secret=process.env.WA_APP_SECRET
 if(secret){
  const sig=req.headers['x-hub-signature-256']||''
  const hash='sha256='+crypto.createHmac('sha256',secret).update(raw).digest('hex')
  if(sig!==hash)return res.status(401).send('tanda tangan tidak valid')
 }

 if(siap){
  try{
   const data=JSON.parse(raw||'{}')
   for(const e of data.entry||[])for(const c of e.changes||[]){
    const v=c.value||{}
    const kontak=Object.fromEntries((v.contacts||[]).map(k=>[k.wa_id,k.profile?.name||'']))
    for(const m of v.messages||[]){
     if(m.type!=='text'||!m.text?.body)continue
     const t=m.text.body.trim()
     const kode=t.match(/\b([1-5])\b/)
     if(!kode)continue
     const score=Number(kode[1])
     const flavor=RASA.find(r=>new RegExp(r,'i').test(t))||'KriPing'
     const isi=teks(t.replace(kode[0],'').replace(/^[\s\-|:.,/]+/,''),300)
     if(isi.length<5)continue
     await simpanUlasan(formatUlasan({name:teks(kontak[m.from]||'Pelanggan',40)||'Pelanggan',score,flavor,text:isi}))
    }
   }
  }catch(e){}
 }
 return res.status(200).send('OK')
}
