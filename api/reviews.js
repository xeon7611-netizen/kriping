import {redis,siap,teks,formatUlasan,simpanUlasan,daftarUlasan,RASA} from './_kv.js'

export default async function handler(req,res){
 if(!siap)return res.status(503).json({error:'KV belum dikonfigurasi'})
 try{
  if(req.method==='GET'){
   return res.status(200).json({reviews:await daftarUlasan()})
  }
  if(req.method==='POST'){
   const body=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{})
   const name=teks(body.name,40)
   const score=Number(body.score)
   const flavor=teks(body.flavor,30)
   const text=teks(body.text,300)
   if(name.length<2||!Number.isInteger(score)||score<1||score>5||!RASA.includes(flavor)||text.length<5){
    return res.status(400).json({error:'Data ulasan tidak valid'})
   }
   const review=formatUlasan({name,score,flavor,text})
   await simpanUlasan(review)
   return res.status(200).json({review,reviews:await daftarUlasan()})
  }
  res.setHeader('Allow','GET, POST')
  return res.status(405).json({error:'Metode tidak didukung'})
 }catch(e){
  return res.status(500).json({error:'Gagal mengakses ulasan'})
 }
}
