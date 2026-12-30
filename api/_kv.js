export const KEY_STOK='kriping:stok'
export const KEY_ULASAN='kriping:ulasan'
export const RASA=['Asin Gurih','Mentega','Karamel Tipis']

const url=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL
const token=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN
export const siap=!!(url&&token)

export async function redis(...cmd){
 const r=await fetch(url,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify(cmd)})
 if(!r.ok)throw new Error('Redis '+r.status)
 const data=await r.json()
 if(data.error)throw new Error(data.error)
 return data.result
}

export function formatUlasan({name,score,flavor,text}){
 return {
  name,
  date:new Date().toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}),
  score,
  flavor,
  text
 }
}

export async function simpanUlasan(u){
 await redis('LPUSH',KEY_ULASAN,JSON.stringify(u))
 await redis('LTRIM',KEY_ULASAN,0,99)
}

export async function daftarUlasan(){
 const rows=await redis('LRANGE',KEY_ULASAN,0,99)||[]
 return rows.map(s=>{try{return JSON.parse(s)}catch{return null}}).filter(Boolean)
}

export const teks=(v,max)=>typeof v==='string'?v.trim().slice(0,max):''
