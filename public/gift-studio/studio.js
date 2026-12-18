// 1500 x 820 print surface. All coordinates and transformations belong to the card, not the viewport.
const T=s=>(window.HDK&&HDK.i18n&&HDK.i18n[s])||s
const Cards=(()=>{
 const W=1500,H=820,faces=[T('الغلاف'),T('من جوّه')],colors=['#fffaf0','#fbe1e4','#eddbc1','#541429','#132a47','#124937'],names=[T('كريمي'),T('وردي حالم'),T('رملي دافي'),T('عنابي ملكي'),T('كحلي ليلي'),T('زمردي')]
 const inks=['#a01838','#b27c22','#36262a','#fff6dc'],fonts=['Cairo','Naskh','Kufi','Ruqaa'],stickers=['🎁','❤️','🌹','✨','🎉','🎂','💍','🦋','🌙','⭐','🎈','💐']
 const session='hd-card-live3',draft='hd-card-draft3'
 const sheet=(blank=false)=>({paper:0,frame:true,faces:[0,1].map(i=>({items:[
 {kind:'text',id:'title',x:750,y:344,a:0,size:116,font:3,color:inks[0],text:blank?'':i?T('من القلب'):T('كل سنة وإنت طيب')},
 {kind:'text',id:'body',x:750,y:505,a:0,size:49,font:1,color:inks[2],text:blank||i?'':T('أتمنّى لك سنة مليانة فرح وحاجات حلوة')}],lines:[]}))})
 let art,side=0,tab='text',selected=null,field='title',tool=0,weight=1,pen=inks[0],drawing=true,live=null,busy=null,timer,request,base,baseKey,hasDraft=false
 const images=new Map(),undo=[[],[]],face=()=>art.faces[side],item=id=>face().items.find(o=>o.id===id),active=()=>item(selected),textObj=()=>item(field)
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n)),rad=n=>n*Math.PI/180
 const canvas=()=>Object.assign(document.createElement('canvas'),{width:W,height:H}),measure=canvas().getContext('2d'),layer=canvas()
 function read(scope,k){try{let d=JSON.parse(window[scope].getItem(k));return d?.faces?.length===2?d:null}catch{return null}}
 function init(){
  let old=read('sessionStorage',session),saved=read('localStorage',draft)
  hasDraft=!!saved;art=old||saved||sheet()
  if(!old&&saved){state.card=saved.card;state.env=saved.env}
  addEventListener('pagehide',()=>store())
  document.addEventListener('click',act)
  document.addEventListener('input',edit)
  document.addEventListener('change',upload)
  document.addEventListener('focusin',e=>{if(e.target.dataset.text)choose(e.target.dataset.text)})
  document.addEventListener('keydown',keys)
  Promise.all(fonts.flatMap(f=>[400,700].map(w=>document.fonts.load(w+' 48px '+f,T('هدية'))))).then(mount).catch(mount)
 }
 function store(save=false){
  clearTimeout(timer)
  const val=JSON.stringify({...art,env:state.env,card:state.card})
  try{sessionStorage.setItem(session,val)}catch{toast(T('مساحة المتصفح مش كفاية لحفظ التصميم'))}
  if(save)try{localStorage.setItem(draft,val);hasDraft=true;toast(T('اتحفظ الوشّين والظرف على الجهاز ده'))}catch{toast(T('المساحة مش كفاية لحفظ المسودة'))}
 }
 const later=()=>{clearTimeout(timer);timer=setTimeout(()=>store(),250)}
 function picture(src){
  if(!images.has(src)){const pic=new Image();pic.onload=mount;images.set(src,pic);pic.src=src}
  return images.get(src)
 }
 function paper(){
  const k=[art.paper,art.frame,state.card].join('-')
  if(base&&baseKey===k)return base
  baseKey=k;base=canvas()
  const g=base.getContext('2d')
  g.fillStyle=colors[art.paper];g.fillRect(0,0,W,H)
  const wash=g.createLinearGradient(0,0,W,H)
  wash.addColorStop(0,'#fff2dc24');wash.addColorStop(1,'#75370c0c')
  g.fillStyle=wash;g.fillRect(0,0,W,H)
  const t=document.createElement('canvas');t.width=t.height=173
  const c=t.getContext('2d'),d=c.createImageData(173,173);let seed=57
  for(let i=0;i<d.data.length;i+=4){
   seed=seed*16807%2147483647
   const z=seed%32;d.data[i]=d.data[i+1]=d.data[i+2]=z<16?0:255;d.data[i+3]=Math.abs(z-16)*.75
  }
  c.putImageData(d,0,0);g.fillStyle=g.createPattern(t,'repeat');g.fillRect(0,0,W,H)
  if(!art.frame&&state.card!=='paid')return base
  const gold=g.createLinearGradient(0,0,W,H)
  ;['#a46a28','#e4c37e','#b98332','#eccc89','#a8732a'].forEach((col,i)=>gold.addColorStop(i/4,col))
  g.strokeStyle=g.fillStyle=gold
  function star(x,y,r){
   g.save();g.translate(x,y);g.scale(r,r*1.34);g.fill(new Path2D('M0 -1 Q.1 -.1 1 0 Q.1 .1 0 1 Q-.1 .1 -1 0 Q-.1 -.1 0 -1'));g.restore()
  }
  for(let sx of [-1,1])for(let sy of [-1,1]){
   g.save();g.translate(sx<0?W:0,sy<0?H:0);g.scale(sx,sy)
   g.lineWidth=3;g.stroke(new Path2D('M32 411V84Q80 80 84 32H751'))
   g.lineWidth=1.6;g.stroke(new Path2D('M43 411V94Q89 89 94 43H751'))
   star(42,42,16);star(91,91,8)
   if(state.card==='paid'){
    for(let flip of [true,false]){
     g.save();if(flip)g.transform(0,1,1,0,0,0)
     g.lineWidth=3;g.stroke(new Path2D('M78 97Q171 135 340 78'))
     for(let i=0;i<7;i++){g.beginPath();g.ellipse(112+31*i,104+2*i-.82*i*i,20-i,7,i%2?.72:-.68,0,Math.PI*2);g.fill()}
     g.restore()
    }
   }
   g.restore()
  }
  for(let s of [1,-1]){star(750+s*72,165,8);star(750+s*105,165,4);star(750+s*160,684,5)}
  g.lineWidth=2;g.stroke(new Path2D('M600 684H718M782 684H900'));star(750,684,12)
  g.fillStyle=art.paper>2?'#f8db99':'#b21b40'
  g.fill(new Path2D('M750 196 C670 149 732 117 750 147 C768 117 830 149 750 196'))
  return base
 }
 const textFont=(o,n)=>`${o.id==='title'?700:400} ${n}px ${fonts[o.font]},Cairo,Arial,sans-serif`
 function metrics(o){
  let w=o.size*(o.ratio||1.12),h=o.size*(o.kind==='image'?1:1.12),n=o.size,gap,lines=[]
  if(o.kind==='text'){
   for(;;){
    lines=[];measure.font=textFont(o,n)
    for(const p of o.text.trim().split(/\n/)){
     let l=''
     for(const word of p.split(/\s+/)){
      let s=l?l+' '+word:word
      if(measure.measureText(s).width<W-130){l=s;continue}
      if(l)lines.push(l)
      l=''
      for(let ch of word){if(measure.measureText(l+ch).width>W-130){lines.push(l);l=''}l+=ch}
     }
     lines.push(l)
    }
    gap=n*(o.font===2?1.64:1.44);h=gap*lines.length
    if(h<H-92||n<=18)break
    n=Math.floor(n*.91)
   }
   w=Math.max(50,...lines.map(l=>measure.measureText(l).width+20))
  }
  const a=rad(o.a),co=Math.abs(Math.cos(a)),si=Math.abs(Math.sin(a)),ww=w*co+h*si,hh=w*si+h*co
  const scale=Math.min(1,(W-12)/ww,(H-12)/hh),dx=ww*scale/2+5,dy=hh*scale/2+5
  o.x=clamp(o.x,dx,W-dx);o.y=clamp(o.y,dy,H-dy)
  return {w,h,n,gap,scale,lines}
 }
 function drawItem(g,o){
  if(o.kind==='text'&&!o.text.trim())return
  let {w,h,n,gap,scale,lines}=metrics(o)
  g.save();g.translate(o.x,o.y);g.rotate(rad(o.a));g.scale(scale,scale)
  g.textAlign='center';g.textBaseline='middle'
  if(o.kind==='text'){
   g.font=textFont(o,n);g.fillStyle=o.color;g.direction='rtl'
   lines.forEach((s,i)=>g.fillText(s,0,(i-(lines.length-1)/2)*gap-(o.font===3?.105:.025)*n))
  }else if(o.kind==='image'){
   const img=picture(o.src);if(img.complete&&img.naturalWidth){g.beginPath();g.roundRect(-w/2,-h/2,w,h,12);g.clip();g.drawImage(img,-w/2,-h/2,w,h)}
  }else{g.font=n+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';g.fillText(o.char,0,0)}
  g.restore()
 }
 function stroke(g,s){
  g.save();g.strokeStyle=s.color;g.lineWidth=s.width;g.lineCap=g.lineJoin='round'
  if(s.tool===2)g.globalCompositeOperation='destination-out'
  if(s.tool===1){g.globalAlpha=.65;g.shadowColor=s.color;g.shadowBlur=s.width*.24}
  const p=s.pts;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+.1,p[1])
  for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
  g.stroke();g.restore()
 }
 function paint(c,i){
  const g=c.getContext('2d'),ink=layer.getContext('2d'),f=art.faces[i]
  g.drawImage(paper(),0,0);ink.clearRect(0,0,W,H)
  f.lines.forEach(l=>stroke(ink,l));if(i===side&&live)stroke(ink,live)
  g.drawImage(layer,0,0);f.items.forEach(o=>drawItem(g,o))
 }
 function faceCanvas(i){const c=canvas();paint(c,i);return c}
 function mount(){document.querySelectorAll('canvas[data-face]').forEach(c=>paint(c,+c.dataset.face));outline()}
 function update(){if(!request)request=requestAnimationFrame(()=>{request=0;mount()})}
 const svg=k=>({rotate:'<path d="M4 12a8 8 0 1 0 3-6M4 3v6h6"/>',size:'<path d="M14 4h6v6M4 14v6h6M20 4 4 20"/>',type:'<path d="M4 7V4h16v3M12 4v16M8 20h8"/>',draw:'<path d="m15 5 4 4M4 20l4-1L21 6l-4-4L4 15Z"/>',art:'<path d="M21.5 12A9.5 9.5 0 1 0 12 21.5L21.5 12zm0 0H16a4 4 0 0 0-4 4v5.5M7 9h.1m6 0h.1M7 13q1 1.5 3 1.5"/>',move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M5 9l-3 3 3 3m4 6 3 3 3-3m4-12 3 3-3 3"/>',book:'<path d="M12 6C9 3 6 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 2v14"/>',draft:'<path d="M6 3h12v18l-6-4-6 4z"/>'})[k]
 const sym=k=>svg(k)?`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">${svg(k)}</svg>`:icon(k)
 const btn=(a,label,v='',on,cl='',name='')=>`<button type="button" data-do="${a}" data-v="${v}" class="${cl}" ${on===undefined?'':`aria-pressed="${on}"`} ${name?`title="${name}" aria-label="${name}"`:''}>${label}</button>`
 const surface=i=>`<canvas role="img" aria-label="${T('كارت الهدية،')} ${faces[i]}" data-face="${i}" width="1500" height="820"></canvas>`
 const skip=()=>state.card==='none'
 function enable(){if(skip())state.card=state.lastCard||'free';later()}
 function render(){
  let design=state.step===2
  const controls=`<div class="bounds" hidden><button class="handle turn" data-handle="turn" aria-label="${T('تدوير العنصر')}">${sym('rotate')}</button><button class="handle resize" data-handle="size" aria-label="${T('تكبير وتصغير العنصر')}">${sym('size')}</button></div>`
  $('#center').innerHTML=`<div class="studio-top">${design?`<div class="sides">${faces.map((s,i)=>btn('side',sym(i?'book':'mail')+s,i,side===i)).join('')}</div>`:T('<h2>الكارت مع الظرف</h2>')}${btn('skip',T('بدون كارت'),'',skip(),'opt-out')}</div>
  <div class="desk ${design?'editing':'packing'}">${skip()?`<div class="skip">${sym('mail')}<b>هدية من غير كارت</b>${btn('skip',T('إضافة كارت'),'',undefined,'light-btn')}</div>`:`
   <img class="sleeve" src="/gift-studio/assets/env${state.env}.webp" draggable="false" alt="${T('ظرف')} ${env[state.env]}">
   <div class="board" ${design?T('tabindex="0" aria-label="مساحة تعديل الكارت"'):''}>${surface(design?side:0)}${design?controls:''}</div>
   ${btn('inspect',sym('expand'),design?side:0,undefined,'round expand',T('تكبير الكارت'))}`}</div>`
  $('#options').innerHTML=skip()?'':design?`<div id="hint"></div><div class="choice-head"><h2>لون خلفية الكارت</h2>${btn('frame',T('<i></i>إطار ذهبي'),'',art.frame,'switcher')}</div>
   <div class="tones">${names.map((s,i)=>btn('paper',`<span style="background:${colors[i]}">${i===art.paper?sym('check'):''}</span><b>${s}</b>`,i,art.paper===i,'',s)).join('')}</div>`:choiceHead(T('اختار لون الظرف'))+samples('env',pair(env),state.env,'envs')
  const board=$('.board')
  if(design&&board){
   board.onpointerdown=press;board.onpointermove=move;board.onpointerup=board.onpointercancel=board.onlostpointercapture=release
   board.ondblclick=e=>{if(active()?.kind==='emoji'&&!e.target.closest('button'))remove()}
  }
  mount()
 }


 const range=(s,k,v,min,max)=>`<label class="slider"><span>${s}</span><input type="range" dir="ltr" min="${min}" max="${max}" value="${v}" data-range="${k}" aria-label="${s}"><output dir="ltr" data-out="${k}">${v}${k==='a'?'°':''}</output></label>`
 function transforms(o){
  const t=o.kind==='text'
  return range(t?T('حجم الخط'):T('حجم العنصر'),'size',o.size,t?18:42,t?205:675)+range(T('الميل'),'a',o.a,-180,180)
 }
 function palette(val,a){
  return `<div class="palette">${inks.map((c,i)=>btn(a,`<i style="background:${c}"></i>`,c,c===val,'ink',[T('نبيتي'),T('ذهبي'),T('بني داكن'),T('عاجي')][i])).join('')}
  <label class="custom" title="${T('لون مخصص')}"><input type="color" aria-label="${T('لون مخصص')}" data-color="${a}" value="${val}"><span style="background:${inks.includes(val)?'':val}"></span></label></div>`
 }
 function format(){
  const o=textObj()
  return `<div class="line"><b>تنسيق ${field==='title'?T('العنوان'):T('الرسالة')}</b>${palette(o.color,'ink')}</div><div class="font-picks">${fonts.map((f,i)=>btn('font',`<span style="font-family:${f}">${[T('هداياك'),T('نسخ فاخر'),T('كوفي'),T('رقعة')][i]}</span>`,i,o.font===i)).join('')}</div>${transforms(o)}`
 }
 function fields(){
  return ['title','body'].map((id,i)=>{
   const value=item(id).text
   return `<div class="field ${field===id?'focused':''}" data-field="${id}"><div class="line"><label for="edit-${id}">${i?T('الرسالة'):T('العنوان')}</label><small dir="ltr" id="n-${id}">${value.length} / ${i?160:40}</small></div>${i?`<textarea rows="2" dir="auto" data-text="body" maxlength="160" id="edit-body" placeholder="اكتب رسالتك هنا…">${escapeText(value)}</textarea>`:`<input dir="auto" data-text="title" maxlength="40" id="edit-title" value="${escapeText(value)}" placeholder="اكتب عنوان الكارت">`}</div>`
  }).join('')+'<div id="format">'+format()+'</div>'
 }
 function additions(){
  const o=active()
  return `<div class="line"><b>${T('استيكرات')}</b><small dir="ltr">${face().items.filter(o=>o.kind==='emoji').length} / 8</small></div>
  <div class="stickers">${stickers.map((s,i)=>btn('emoji',s,i)).join('')}</div>
  <label class="upload">${sym('save')}${item('photo')?T('تغيير الصورة'):T('إضافة صورة من جهازك')}<input type="file" accept="image/*" id="photo"></label>
  ${o&&o.kind!=='text'?`<div class="line"><b>${o.kind==='emoji'?T('الاستيكر المحدد'):T('الصورة المحددة')}</b>${btn('remove',sym('trash')+T('حذف العنصر'))}</div>${transforms(o)}`:T('<p class="help">اختار صورة أو استيكر وحرّكه على الكارت. استخدم المقابض لتغيير حجمه وميله.</p>')}
  <div class="choices">${btn('kind',T('كارت عادي <small>مجاني</small>'),'free',state.card==='free')+btn('kind',T('كارت مزخرف <small>+50 ج.م</small>'),'paid',state.card==='paid')}</div>`
 }
 function pens(){
  return `<div class="line"><b>ارسم بإيدك</b>${btn('drawing','<i></i>'+(drawing?T('مفعّل'):T('متوقف')),'',drawing,'switcher')}</div>
  <div class="choices">${[T('قلم'),T('فرشاة'),T('ممحاة')].map((s,i)=>btn('tool',s,i,tool===i)).join('')}</div>
  <div class="line"><b>${T('لون الرسم')}</b>${palette(pen,'pen')}</div>
  <div class="line"><b>السُمك</b><div class="weights">${[4,7,11,17].map((w,i)=>btn('weight',`<i style="width:${w}px;height:${w}px"></i>`,i,i===weight,'',T('سُمك ')+(i+1))).join('')}</div></div>
  <div class="choices">${btn('undo',sym('rotate')+T('تراجع'))+btn('clear',sym('trash')+T('مسح الرسم'))}</div>
  <p class="help">${T('ارسم بإصبعك أو بالماوس. الممحاة بتشيل الرسم بس وبتسيب النص والصور مكانهم.')}</p>`
 }
 function editor(t=totals()){
  const next=`<button class="primary" data-action="next">${sym(skip()?'gift':'mail')}${skip()?T('مراجعة الطلب'):T('اختيار شكل الظرف')}</button>`
  $('#summary').innerHTML=(skip()?T('<div class="sec-head"><h2>ملخص الطلب</h2></div>')+bill(t,true):`
   <div class="edit-tabs">${['text','draw','art'].map((k,i)=>btn('tab',sym(i?k:'type')+[T('النص'),T('الرسم'),T('إضافات')][i],k,tab===k)).join('')}</div>
   ${tab==='text'?fields():tab==='draw'?pens():additions()}
   <div class="draft-tools">${btn('draft',sym('draft')+T('حفظ مسودة'))}${hasDraft?btn('restore',sym('rotate')+T('استرجاع')):''}${btn('reset',sym('trash')+T('مسح الكل'))}</div>`)+next
  $('#mobileBar').innerHTML=`<button class="mini-total" data-action="cart">${t.shipping||t.sub>=3000?T('الإجمالي'):T('قبل الشحن')}${price(t.total)}</button>${next}`
 }
 function reviewFaces(){return skip()?'':`<div class="both">${faces.map((s,i)=>btn('inspect',surface(i)+`<span>${s} ${sym('expand')}</span>`,i)).join('')}</div>`}
 let download
 async function inspect(i,back){
  showModal('enlarged',T('معاينة الكارت'),`<div class="large-card">${surface(i)}</div><div class="view-bar">${faces.map((n,j)=>btn('view',n,j,j===i)).join('')}<a id="downloadCard" download="Hdayak-${i?'Inside':'Cover'}.png">${sym('save')} تنزيل</a></div>${back?T('<button class="light-btn" data-action="backReview">رجوع لمراجعة الطلب</button>'):''}`)
  modal.dataset.back=back?'yes':''
  const link=$('#downloadCard')
  await Promise.all([document.fonts.ready,...art.faces[i].items.filter(o=>o.src).map(o=>picture(o.src).decode().catch(()=>{}))])
  faceCanvas(i).toBlob(blob=>{
   if(!link.isConnected||!blob)return
   if(download)URL.revokeObjectURL(download)
   download=URL.createObjectURL(blob);link.href=download
  },'image/png')
 }
 function outline(){
  const b=$('.bounds')
  if(!b)return
  const o=active(),p=tab==='draw'&&drawing
  b.hidden=!o||p||o.kind==='text'&&!o.text.trim()
  $('.board').classList.toggle('pen',p)
  $('#hint').innerHTML=p?sym('draw')+T('ارسم على الكارت بإصبعك أو بالماوس'):sym('move')+(b.hidden?T('اسحب أي نص أو استيكر عشان تغيّر مكانه'):T('اسحب العنصر لتحريكه، واستخدم المقابض لتغيير الحجم والميل'))
  if(b.hidden)return
  const {w,h,scale}=metrics(o)
  Object.assign(b.style,{width:w*scale/W*100+'%',height:h*scale/H*100+'%',left:o.x/W*100+'%',top:o.y/H*100+'%',transform:`translate(-50%,-50%) rotate(${o.a}deg)`})
  b.querySelectorAll('button').forEach(el=>el.style.transform=`translate(-50%,-50%) rotate(${-o.a}deg)`)
  document.querySelectorAll('[data-range]').forEach(input=>{
   const key=input.dataset.range
   input.value=o[key];$('[data-out="'+key+'"]').textContent=o[key]+(key==='a'?'°':'')
  })
 }
 function choose(id){
  const old=tab
  selected=id
  if(active()?.kind==='text'){tab='text';field=id}
  else if(active())tab='art'
  if(old!==tab||tab==='art')editor()
  else if($('#format')){
   document.querySelectorAll('[data-field]').forEach(el=>el.classList.toggle('focused',el.dataset.field===field))
   $('#format').innerHTML=format()
  }
  outline()
 }
 function remove(){
  const o=active();if(!o||o.kind==='text')return
  if(o.src)images.delete(o.src)
  face().items=face().items.filter(a=>a!==o);selected=null;editor();mount();later()
 }
 function hit(p){
  return face().items.slice().reverse().find(o=>{
   if(o.kind==='text'&&!o.text.trim())return false
   const m=metrics(o),a=rad(o.a),x=p.x-o.x,y=p.y-o.y
   return Math.abs(x*Math.cos(a)+y*Math.sin(a))<=m.w*m.scale/2+10&&Math.abs(y*Math.cos(a)-x*Math.sin(a))<=m.h*m.scale/2+10
  })
 }
 function point(e){
  const r=e.currentTarget.getBoundingClientRect()
  return {x:Math.round((e.clientX-r.left)*W/r.width),y:Math.round((e.clientY-r.top)*H/r.height)}
 }
 const angle=(p,o)=>Math.atan2(p.y-o.y,p.x-o.x)*180/Math.PI
 const dist=(p,o)=>Math.hypot(p.x-o.x,p.y-o.y)
 function press(e){
  if(busy||e.button!==0)return
  const board=e.currentTarget,p=point(e),mode=e.target.closest('[data-handle]')?.dataset.handle
  if(tab==='draw'&&drawing){
   live={tool,color:pen,width:[5,10,20,35][weight]*[1,1.7,2.4][tool],pts:[p.x,p.y]};busy={mode:'draw'};update()
  }else{
   const o=mode?active():hit(p)
   if(!o){choose(null);return}
   if(!mode)choose(o.id)
   busy={mode,o,x:p.x-o.x,y:p.y-o.y,a:o.a,start:angle(p,o),d:Math.max(1,dist(p,o)),size:o.size}
  }
  busy.id=e.pointerId;e.preventDefault();board.setPointerCapture(e.pointerId)
 }
 function move(e){
  if(!busy||e.pointerId!==busy.id)return
  const b=busy,o=b.o,p=point(e)
  if(live)live.pts.push(p.x,p.y)
  else{
   if(b.mode==='size')o.size=Math.round(clamp(b.size*dist(p,o)/b.d,o.kind==='text'?18:42,o.kind==='text'?205:675))
   else if(b.mode==='turn')o.a=Math.round((b.a+angle(p,o)-b.start+540)%360-180)
   else{o.x=p.x-b.x;o.y=p.y-b.y}
   metrics(o)
  }
  update()
 }
 function release(e){
  if(!busy||e.pointerId!==busy.id)return
  if(live){face().lines.push(live);live=null}
  busy=null;later();update()
 }
 function keys(e){
  const o=active()
  if(!o||state.step!==2||modal.open||e.target.matches('input,textarea,button,select'))return
  if(e.key==='Escape')return choose(null)
  if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();remove();return}
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
  if(d){e.preventDefault();o.x+=d[0]*(e.shiftKey?20:4);o.y+=d[1]*(e.shiftKey?20:4);update();later()}
 }
 function edit(e){
  const el=e.target,{text,color,range}=el.dataset
  if(text){if(selected!==text)choose(text);item(text).text=el.value;$('#n-'+text).textContent=el.value.length+' / '+el.maxLength}
  else if(range){let o=tab==='text'?textObj():active();if(!o)return;selected=o.id;o[range]=+el.value}
  else if(color){
   if(color==='ink'){textObj().color=el.value;selected=field}
   else{pen=el.value;drawing=true}
   el.nextElementSibling.style.background=el.value
   el.closest('.palette').querySelectorAll('.ink').forEach(b=>b.setAttribute('aria-pressed','false'))
  }else return
  update();later()
 }
 async function upload(e){
  if(e.target.id!=='photo'||!e.target.files[0])return
  const target=face()
  try{
   const bmp=await createImageBitmap(e.target.files[0]),r=Math.min(1,960/Math.max(bmp.width,bmp.height)),c=document.createElement('canvas')
   c.width=Math.max(1,Math.round(bmp.width*r));c.height=Math.max(1,Math.round(bmp.height*r))
   c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close()
   const src=c.toDataURL('image/webp',.86),ratio=c.width/c.height
   await picture(src).decode()
   const prev=target.items.find(o=>o.kind==='image')
   if(prev){images.delete(prev.src);Object.assign(prev,{src,ratio})}
   else target.items.unshift({id:'photo',kind:'image',x:353,y:378,size:Math.min(365,Math.round(550/ratio)),ratio,src,a:0})
   if(target===face()&&state.step===2){choose('photo');mount()}
   later()
  }catch{toast(T('جرّب صورة بصيغة JPG أو PNG'))}
 }
 function act(e){
  const el=e.target.closest('[data-do]');if(!el)return
  const a=el.dataset.do,v=el.dataset.v,n=+v
  if(a==='inspect'||a==='view'){inspect(n,a==='view'?modal.dataset.back==='yes':modal.classList.contains('review')&&modal.open);return}
  if(a==='draft'){store(true);editor();return}
  if(a==='restore'||a==='reset'){
   const back=a==='restore'
   showModal('confirm',back?T('استرجاع المسودة؟'):T('مسح تصميم الوشّين؟'),`<p>${back?T('هترجع النسخة المحفوظة مكان التعديلات الحالية.'):T('هنشيل النصوص والصور والرسم من الوشّين. مسودتك المحفوظة هتفضل موجودة.')}</p><div class="export-actions">${btn('yes',back?T('استرجاع'):T('مسح الكل'),a,undefined,'primary')}<button class="light-btn" data-action="close">إلغاء</button></div>`)
   return
  }
  if(a==='yes'){
   let d=v==='restore'?read('localStorage',draft):null;modal.close()
   if(v==='restore'&&!d){toast(T('المسودة مش موجودة على الجهاز'));return}
   art=d||sheet(true);state.card=d?.card||'free';state.env=d?.env??state.env
   selected=null;tab='text';side=0;field='title';pen=inks[0];images.clear();undo[0]=[];undo[1]=[]
  }else if(a==='skip'){
   if(skip())enable();else{state.lastCard=state.card;state.card='none'}
   selected=null
  }else if(a==='tab'){tab=v;selected=null;drawing=true;editor();outline();return}
  else if(a==='side'){side=n;selected=null;field='title'}
  else if(a==='paper'){
   const dark=n>2
   const dim=c=>{let [r,g,b]=c.slice(1).match(/../g).map(x=>parseInt(x,16));return r*.3+g*.59+b*.11<143}
   for(let f of art.faces)for(let o of f.items)if(o.kind==='text'&&dim(o.color)===dark)o.color=dark?(o.id==='title'?'#f9d298':inks[3]):(o.id==='title'?inks[0]:inks[2])
   if(dim(pen)===dark)pen=dark?inks[3]:inks[0]
   art.paper=n
  }else if(a==='frame'){art.frame=!art.frame;if(!art.frame&&state.card==='paid')state.card='free'}
  else if(a==='kind'){state.card=v;if(v==='paid')art.frame=true}
  else if(a==='ink'||a==='font'){if(a==='ink')textObj().color=v;else textObj().font=n;selected=field;$('#format').innerHTML=format();mount();later();return}
  else if(a==='remove'){remove();return}
  else if(a==='emoji'){
   const count=face().items.filter(o=>o.kind==='emoji').length
   if(count>=8){toast(T('ممكن تضيف لحد ٨ استيكرات لكل وش'));return}
   const [x,y]=[[300,224],[1200,560],[1210,215],[290,595],[545,180],[957,637],[526,632],[956,180]][count]
   const id='s'+Date.now();face().items.push({kind:'emoji',id,x,y,size:135,a:0,char:stickers[n]});choose(id);mount();later();return
  }else{
   if(a==='drawing')drawing=!drawing
   if(a==='tool'){tool=n;drawing=true}
   if(a==='pen'){pen=v;drawing=true}
   if(a==='weight'){weight=n;drawing=true}
   if(a==='clear'&&face().lines.length){undo[side]=face().lines;face().lines=[]}
   if(a==='undo'){if(face().lines.length)face().lines.pop();else{face().lines=undo[side];undo[side]=[]}}
   editor();mount();later();return
  }
  render();renderSummary();persist();later()
 }
 return {init,render,editor,store,enable,reviewFaces,faceCanvas,mount}
})()

