import React,{useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Banana,ShoppingCart,Plus,Minus,X,ArrowDown,ArrowLeft,ArrowRight} from 'lucide-react'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/plus-jakarta-sans'
import './style.css'

const groups=[['manis','Manis',[
 ['Original Manis','sugar crystals',15],['Karamel','amber caramel glaze',17],['Cokelat Bubuk','cocoa powder',17],['Cokelat Lumer','melted dark chocolate drizzle',19],['Susu Creamy','milk powder and white chocolate',17],['Matcha','green tea powder',19],['Kopi','espresso powder and coffee beans',17],['Gula Kayu Manis','cinnamon sugar, dark palm sugar chunks and cinnamon sticks',17]
]],['gurih','Gurih',[
 ['Asin','sea salt flakes',15],['Bawang Putih','garlic flakes',16],['BBQ','smoky barbecue seasoning',17],['Keju','orange cheddar powder',18],['Rumput Laut','green nori flakes',18],['Smoked Beef','smoked beef seasoning',19]
]],['pedas','Pedas',[
 ['Balado Pedas Manis','red chili sugar glaze',17],['Pedas Gurih','fiery chili flakes',17]
]]]
const photo=text=>'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt='+encodeURIComponent('Commercial food photograph, crunchy golden round banana chips, '+text+', raking sunlight, crisp shadows, detailed texture, no watermark')+'&image_size=square_hd'
const money=n=>'Rp'+(n*1000).toLocaleString('id-ID')
const phone=import.meta.env.VITE_WHATSAPP || ''
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {ScrollToPlugin} from 'gsap/ScrollToPlugin'
gsap.registerPlugin(ScrollTrigger,ScrollToPlugin)
const menu=groups.flatMap(g=>g[2])
const desc=['Manis ringan khas pisang.','Lapisan karamel yang legit.','Taburan kakao sedikit pahit.','Balutan cokelat lembut.','Manis susu yang ringan.','Wangi teh hijau khas matcha.','Aroma kopi panggang.','Gula merah dengan sentuhan kayu manis.','Garam tipis di tiap irisan.','Gurih bawang putih.','Bumbu panggang manis berasap.','Taburan keju gurih.','Serpihan nori yang ringan.','Bumbu sapi dengan aroma asap.','Cabai merah dengan sentuhan manis.','Pedas cabai yang lebih kuat.']
const bahan=[
 ['Pisang kepok pilihan','Minyak kelapa','Gula pasir','Garam laut'],
 ['Pisang kepok pilihan','Minyak kelapa','Gula aren','Mentega','Krim'],
 ['Pisang kepok pilihan','Minyak kelapa','Bubuk kakao','Gula pasir'],
 ['Pisang kepok pilihan','Minyak kelapa','Dark chocolate','Susu kental manis'],
 ['Pisang kepok pilihan','Minyak kelapa','Susu bubuk full cream','White chocolate'],
 ['Pisang kepok pilihan','Minyak kelapa','Bubuk teh hijau','Gula pasir'],
 ['Pisang kepok pilihan','Minyak kelapa','Kopi robusta bubuk','Gula pasir'],
 ['Pisang kepok pilihan','Minyak kelapa','Gula merah','Bubuk kayu manis'],
 ['Pisang kepok pilihan','Minyak kelapa','Garam laut'],
 ['Pisang kepok pilihan','Minyak kelapa','Bawang putih','Garam'],
 ['Pisang kepok pilihan','Minyak kelapa','Bubuk paprika','Gula aren','Asap cair','Garam'],
 ['Pisang kepok pilihan','Minyak kelapa','Bubuk keju cheddar','Garam'],
 ['Pisang kepok pilihan','Minyak kelapa','Rumput laut nori','Garam'],
 ['Pisang kepok pilihan','Minyak kelapa','Bumbu sapi asap','Lada hitam','Garam'],
 ['Pisang kepok pilihan','Minyak kelapa','Cabai merah','Gula aren','Bawang merah','Garam'],
 ['Pisang kepok pilihan','Minyak kelapa','Cabai rawit','Bawang putih','Garam']
]
const best=['Cokelat Lumer','Keju','Balado Pedas Manis']
function Shop(){
 React.useLayoutEffect(()=>{
  const mm=gsap.matchMedia()
  mm.add('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)',()=>{
   const tray=document.querySelector('.tray')
   const tilt=axis=>gsap.quickTo('.tray img',axis,{duration:.32,ease:'power2.out'})
   const rx=tilt('rotationX'), ry=tilt('rotationY')
   function move(e){
    const r=tray.getBoundingClientRect()
    rx((.5-(e.clientY-r.top)/r.height)*16)
    ry(((e.clientX-r.left)/r.width-.5)*20)
   }
   function reset(){rx(0);ry(0)}
   tray.addEventListener('pointermove',move)
   tray.addEventListener('pointerleave',reset)
   return ()=>{
    tray.removeEventListener('pointermove',move)
    tray.removeEventListener('pointerleave',reset)
   }
  })
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const compact=()=>innerWidth<800
   const tray=document.querySelector('.tray')
   const image=tray.querySelector('img')
   const intro=gsap.timeline({paused:true})
    .fromTo(tray,{rotation:-25,xPercent:40,scale:.68},{rotation:0,xPercent:0,scale:1,duration:1.25,ease:'back.out(1.3)',immediateRender:false})
    .to(tray,{y:-24,rotation:6,duration:.7,ease:'sine.inOut'})
    .to(tray,{y:0,rotation:0,duration:.7,ease:'sine.inOut'})
   let ready=image.complete, visible=false, played=false
   const observer=new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting
    if(visible&&ready&&!played) play()
   },{threshold:.2})
   const play=()=>{played=true;observer.disconnect();intro.restart()}
   const loaded=()=>{ready=true;if(visible&&!played) play()}
   const replay=document.querySelector('.replay')
   replay.addEventListener('click',play)
   observer.observe(tray)
   if(!ready){
    image.addEventListener('load',loaded,{once:true})
    image.addEventListener('error',loaded,{once:true})
   }
   gsap.timeline({defaults:{ease:'power3.out'}})
    .from('.hero h1',{x:-90,opacity:.2,filter:'blur(5px)',duration:.7},0)
    .from('.hero p, .hero .links',{x:-56,opacity:.4,duration:.52,stagger:.08},.12)
   gsap.to('.tray img',{rotation:()=>compact()?12:23,yPercent:()=>compact()?-6:-11,scale:.89,ease:'none',
    scrollTrigger:{trigger:'.hero',start:'top 80px',end:'bottom top',scrub:.28,invalidateOnRefresh:true}})
   gsap.utils.toArray('section:not(.story) h2').forEach(el=>gsap.from(el,{
    opacity:.35,y:20,filter:'blur(4px)',duration:.5,ease:'power2.out',
    scrollTrigger:{trigger:el,start:'clamp(top 95%)',once:true}
   }))
   gsap.from('#ulasan li',{y:i=>28-i*5,opacity:0,duration:.5,ease:'power2.out',stagger:{amount:.2,ease:'power1.out'},scrollTrigger:{trigger:'#ulasan',start:'clamp(top 92%)',once:true}})
   gsap.utils.toArray('.story').forEach(section=>{
    gsap.from(section.children,{
     x:i=>(i?1:-1)*Math.min(innerWidth*.045,72),y:24,opacity:.35,ease:'power1.out',
     scrollTrigger:{trigger:section,start:'clamp(top bottom)',end:'clamp(top 58%)',scrub:.25,invalidateOnRefresh:true}
    })
   })
   return ()=>{
    observer.disconnect()
    replay.removeEventListener('click',play)
    image.removeEventListener('load',loaded)
    image.removeEventListener('error',loaded)
   }
  })
  return ()=>mm.revert()
 },[])
 const [expanded,setExpanded]=useState(false)
 const reviews=[
  ['Dina','12 Des 2026',5,'Cokelat Lumer','Cokelatnya tebal tapi pisangnya masih kerasa. Enak sama kopi pahit.'],
  ['Rizky','10 Des 2026',4,'Balado Pedas Manis','Renyah, bumbunya rata. Kalau buat saya kurang pedas sedikit.'],
  ['Nadia','8 Des 2026',5,'Rumput Laut','Biasanya beli keju, coba yang ini malah jadi favorit baru.'],
  ['Fajar','6 Des 2026',5,'Original Manis','Manisnya pas, irisan pisangnya tipis.'],
  ['Ayu','2 Des 2026',5,'Keju','Anak-anak suka banget, satu bungkus langsung habis.'],
  ['Contoh pembeli','1 Des 2026',4,'Karamel','Contoh ulasan untuk varian Karamel.']
 ]
 const average=reviews.reduce((sum,r)=>sum+r[2],0)/reviews.length
 const [cart,set]=useState({}),dialog=useRef(null)
 const [idx,setIdx]=useState(0)
 const [detail,setDetail]=useState(null)
 const detailRef=useRef(null)
 React.useEffect(()=>{
  const d=detailRef.current
  if(!d)return
  if(detail===null){if(d.open)d.close();return}
  if(!d.open)d.showModal()
 },[detail])
 const track=useRef(null)
 const stepRef=useRef(1),snapRef=useRef(false),dragRef=useRef(false),settle=useRef(0)
 const calm=useRef(matchMedia('(prefers-reduced-motion: reduce)').matches).current
 React.useLayoutEffect(()=>{
  const t=track.current
  const measure=()=>{const next=t.children[1]?t.children[1].offsetLeft-t.children[0].offsetLeft:t.clientWidth;const old=stepRef.current;stepRef.current=next;if(old&&Math.abs(next-old)>.5){const i=Math.max(0,Math.min(menu.length-1,Math.round(t.scrollLeft/old)));setIdx(i);t.scrollLeft=i*next}}
  measure()
  const ro=new ResizeObserver(measure)
  ro.observe(t)
  addEventListener('resize',measure)
  return ()=>{ro.disconnect();removeEventListener('resize',measure);clearTimeout(settle.current);gsap.killTweensOf(t)}
 },[])
 const step=()=>stepRef.current
 function go(i,ms){
  const next=Math.max(0,Math.min(menu.length-1,i))
  setIdx(next)
  if(calm){track.current.scrollLeft=next*step();return}
  snapRef.current=true
  gsap.killTweensOf(track.current)
  gsap.to(track.current,{scrollTo:{x:next*step()},duration:(ms||560)/1000,ease:'power3.out',overwrite:true,onComplete:()=>{snapRef.current=false}})
 }
 function onScroll(e){
  const t=e.currentTarget
  const i=Math.max(0,Math.min(menu.length-1,Math.round(t.scrollLeft/step())))
  setIdx(old=>old===i?old:i)
  if(dragRef.current||snapRef.current)return
  clearTimeout(settle.current)
  settle.current=setTimeout(()=>{if(!dragRef.current)go(Math.round(t.scrollLeft/step()))},150)
 }
 const catOf=name=>groups.find(g=>g[2].some(v=>v[0]===name))
 const drag=useRef(null),geser=useRef(false)
 function dragStart(e){
  if(e.target.closest('button'))return
  geser.current=false
  if(e.pointerType!=='mouse')return
  drag.current={x:e.clientX,left:track.current.scrollLeft,id:e.pointerId,el:e.currentTarget}
 }
 function dragMove(e){
  if(!drag.current)return
  if(Math.abs(e.clientX-drag.current.x)<=6)return
  if(!geser.current){
   geser.current=true
   dragRef.current=true
   snapRef.current=false
   clearTimeout(settle.current)
   gsap.killTweensOf(track.current)
   try{drag.current.el.setPointerCapture(drag.current.id)}catch{}
  }
  e.preventDefault()
  track.current.scrollLeft=drag.current.left-(e.clientX-drag.current.x)
 }
 function dragEnd(e){
  if(!drag.current)return
  const pindah=geser.current
  drag.current=null
  dragRef.current=false
  if(pindah)go(Math.round(track.current.scrollLeft/step()),480)
 }
 const items=groups.flatMap(g=>g[2]).filter(([name])=>cart[name])
 const count=Object.values(cart).reduce((a,b)=>a+b,0)
 const total=items.reduce((sum,[name,,price])=>sum+cart[name]*price,0)
 const message=['Halo KriPing, saya mau pesan kemasan 100 g:',...items.map(([name])=>`${name} x ${cart[name]}`),`Subtotal ${money(total)}. Mohon konfirmasi stok dan ongkir.`].join('\n')
 function controls(name){
  const change=n=>set(old=>({...old,[name]:(old[name]||0)+n}))
  return <div className="qty">{!!cart[name]&&<><button aria-label={'Kurangi '+name} onClick={()=>change(-1)}><Minus/></button>{cart[name]}</>}<button aria-label={'Tambah '+name} onClick={()=>change(1)}><Plus/></button></div>
 }
 const shot=(name,flavor)=>photo('overhead closeup, small cream bowl of banana chips coated with '+flavor+', matching ingredients scattered around the bowl on '+(catOf(name)[0]==='manis'?'peach':'sage green')+' tabletop')
 const buka=(e,i)=>{if(geser.current||e.target.closest('button'))return;setDetail(i)}
 const links=[['','Beranda'],['tentang','Tentang'],['manis','Varian'],['faq','FAQ'],['testimoni','Ulasan']].map(([id,title])=><a key={id} href={'#'+id}>{title}</a>)
 return <><header><a href="#" className="brand"><Banana aria-hidden="true"/><span>KriPing</span></a><button aria-label={`Buka keranjang, ${count} produk`} onClick={()=>dialog.current.showModal()}><ShoppingCart aria-hidden="true"/>{count > 0 && <span aria-hidden="true">{count}</span>}</button></header>
 <main><div className="hero"><div><h1>Keripik pisang untuk <em>cemilan kapan saja</em></h1><p>Dari cokelat lumer sampai balado pedas manis. Pilih rasa favoritmu, nikmati sendiri atau saat santai.</p><div className="links"><a className="order" href="#manis" style={{background:'var(--ink)',color:'white',border:0}}>Lihat rasa <ArrowDown/></a><button className="replay" type="button">Ulangi animasi</button></div></div><div className="tray"><img alt="Keripik pisang dalam kemasan kuning KriPing" src={photo('playful floating bright yellow stand up pouch labeled KriPing in bold dark green typography, surrounded by flying banana chips, ripe bananas and large tropical leaves, sunny yellow studio backdrop')}/></div></div>
 <section className="story" id="tentang">
  <img loading="lazy" width="480" style={{width:'100%'}} alt="Keripik pisang dan pisang matang" src={photo('golden banana chips spilling from a bamboo basket beside ripe bananas, soft window light')}/>
  <div><h2>Tentang KriPing</h2><p>KriPing lahir dari satu hal sederhana: keripik pisang yang enak selalu punya tempat di tengah cerita.</p><p>Setiap irisan dibuat renyah dan dipadukan dengan 16 pilihan rasa, mulai dari manisnya Cokelat Lumer hingga gurihnya Keju dan pedasnya Balado. Tinggal pilih favoritmu, lalu nikmati kapan pun kamu mau: sendiri, saat kerja, atau waktu santai.</p></div>
 </section>
 <section id="manis">
  <h2>Varian rasa</h2>
  <div className="carousel">
   <button className="nav" type="button" aria-label="Rasa sebelumnya" disabled={idx===0} onClick={()=>go(idx-1)}><ArrowLeft aria-hidden="true"/></button>
   <div className="track" ref={track} onScroll={onScroll} onPointerDown={dragStart} onPointerMove={dragMove} onPointerUp={dragEnd} onPointerCancel={dragEnd} role="list" aria-label="Pilih rasa KriPing">
    {menu.map(([name,flavor,price],i)=><article key={name} className={best.includes(name)?'unggulan':''} role="listitem" aria-current={idx===i} tabIndex={0} title={'Lihat komposisi '+name} onClick={e=>buka(e,i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setDetail(i)}}}><img loading="lazy" alt={name} src={shot(name,flavor)}/><small>100G</small>{best.includes(name)&&<small className="best">Best seller</small>}<h3>{name}</h3><p>{desc[i]}</p><div className="row">{money(price)}{controls(name)}</div></article>)}
   </div>
   <button className="nav" type="button" aria-label="Rasa berikutnya" disabled={idx===menu.length-1} onClick={()=>go(idx+1)}><ArrowRight aria-hidden="true"/></button>
  </div>
 </section>
 <section id="faq" className="story"><img loading="lazy" alt="Keripik pisang dalam mangkuk di atas meja kayu" src={photo('in a ceramic bowl on a wooden table beside ripe bananas and a banana leaf, natural morning light, editorial still life')}/><div><h2>Sebelum pesan</h2><details><summary>Bisa beli satu bungkus?</summary><p>Bisa. Tekan tombol + pada rasa pilihanmu.</p></details><details><summary>Boleh campur manis dan gurih?</summary><p>Boleh, tambahkan rasa dari kedua kategori ke keranjang.</p></details><details><summary>Bagaimana dengan ongkir?</summary><p>Kirim alamat tujuan saat memesan lewat WhatsApp untuk konfirmasi ongkir dan stok.</p></details></div></section>
 <section id="testimoni"><div className="ratings">
  <h2>Rating dan ulasan</h2>
  <b><span className="stars" aria-hidden="true">★</span> {average.toLocaleString('id-ID')}/5</b><small>{reviews.length} ulasan contoh</small>
  <ul id="ulasan">{reviews.slice(0,expanded?reviews.length:4).map(([name,date,score,flavor,text])=>
   <li key={name}><span className="avatar" aria-hidden="true">{name[0]}</span><div>
    <strong>{name}<small>{date}</small></strong>
    <span className="stars" role="img" aria-label={`${score} dari 5 bintang`}>{'★'.repeat(score)}<span>{'★'.repeat(5-score)}</span></span>
    <p>{text}</p><small>Pesanan: {flavor}</small>
   </div></li>)}</ul>
  <button aria-expanded={expanded} aria-controls="ulasan" onClick={()=>setExpanded(!expanded)}>{expanded?'Tampilkan lebih sedikit':`Lihat semua ulasan (${reviews.length})`}</button>
 </div></section>
 </main>
 <footer id="kontak">
  <div><a className="brand" href="#"><Banana aria-hidden="true"/>KriPing</a><p>Keripik pisang lokal dengan 16 pilihan rasa, dari Original Manis sampai Balado Pedas Manis.</p></div>
  <div><strong>Jelajahi KriPing</strong><div className="map">{links}</div></div>
  <div><strong>Kontak dan pemesanan</strong><p>Pilih rasa, buka keranjang, lalu kirim pesanan lewat WhatsApp untuk konfirmasi stok dan ongkir.</p>{phone&&<a className="order" style={{background:'#ffcf35',color:'#3a2a18',border:0}} href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">Kontak <ArrowDown aria-hidden="true"/></a>}</div>
  <div className="row"><span>© {new Date().getFullYear()} KriPing</span></div>
 </footer><dialog ref={detailRef} className="detail" aria-label="Komposisi rasa" onClose={()=>setDetail(null)}>{detail!==null&&<><div className="row"><h3>{menu[detail][0]}</h3><button aria-label="Tutup" onClick={()=>detailRef.current.close()}><X/></button></div><img loading="lazy" alt={menu[detail][0]} src={shot(menu[detail][0],menu[detail][1])}/><p className="tag">{catOf(menu[detail][0])[1]} · kemasan 100 g</p><p>{desc[detail]}</p><strong>Komposisi</strong><ul className="bahan">{bahan[detail].map(b=><li key={b}>{b}</li>)}</ul><div className="row"><b>{money(menu[detail][2])}</b>{controls(menu[detail][0])}</div></>}</dialog><dialog ref={dialog} aria-label="Keranjang"><div className="row"><h3>Keranjang ({count})</h3><button aria-label="Tutup" onClick={()=>dialog.current.close()}><X/></button></div>{count?<>{items.map(([name,,price])=><div className="row" key={name}><div>{name}<br/>{money(price*cart[name])}</div>{controls(name)}</div>)}<h3>Subtotal {money(total)}</h3><p>Belum termasuk ongkir. {!phone&&'Pilih kontak penjual di WhatsApp.'}</p><a className="order" href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Pesan lewat WhatsApp</a></>:<p>Belum ada rasa yang dipilih.</p>}</dialog></>
}
createRoot(document.getElementById('root')).render(<Shop/>)