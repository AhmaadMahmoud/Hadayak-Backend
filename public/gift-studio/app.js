const $ = s => document.querySelector(s)
const HDK=window.HDK
const T=s=>(window.HDK&&HDK.i18n&&HDK.i18n[s])||s
const paths={
 user:'<circle cx="12" cy="7.5" r="4.2"/><path d="M4.5 21v-1a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v1"/>',
 bag:'<path d="M5 7h14a1 1 0 0 1 1 .9l1 11.5a2 2 0 0 1-2 2.1H5a2 2 0 0 1-2-2.1L4 8a1 1 0 0 1 1-1Z"/><path d="M8.5 9V6a3.5 3.5 0 1 1 7 0v3"/>',
 bagplus:'<path d="M4.7 7H19l1.2 14h-17ZM8.5 8V5.9a3.5 3.5 0 1 1 7 0V8M9.5 14h5M12 11.5v5"/>',
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 box:'<path d="m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5m-9 5v10M7.5 4.5l9 5v4"/>',
 gift:'<rect x="2.5" y="8" width="19" height="4.5" rx="1.2"/><path d="M4 12.5v7a1.5 1.5 0 0 0 1.5 1.5h13a1.5 1.5 0 0 0 1.5-1.5v-7M12 21V8c-9 .9-8-5.5-5-5.5 3 0 4.3 3 5 5.5.6-2.6 2.4-5.5 5-5.5 3 0 4 6.4-5 5.5Z"/>',
 bow:'<rect x="9.9" y="8.3" width="4.2" height="5.2" rx="1.6"/><path d="M9.9 9C8 6.4 5 4.7 3.5 5.2c-1.8.6-2.4 8-.7 8.8 1.2.6 4.1-.2 7.1-2m4.2-3c1.9-2.6 4.9-4.3 6.4-3.8 1.8.6 2.4 8 .7 8.8-1.2.6-4.1-.2-7.1-2m-3.3 1.3Q10 18 6 21l-.1-2.6-2.6-.3q3-1.5 4.4-5m5.5.2Q14 18 18 21l.1-2.6 2.6-.3q-3-1.5-4.4-5"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="2.7"/><path d="m2.5 6.3 6.4 4.5m12.6-4.5-6.4 4.5M12 14.4 9.1 11.6C7.7 9.9 9.8 7.8 12 9.7c2.2-1.9 4.3.2 2.9 1.9Z"/>',
 trash:'<path d="M3 6h18M9 6V4a1.4 1.4 0 0 1 1.4-1.4h3.2A1.4 1.4 0 0 1 15 4v2M5.3 6l.9 13.5c.1 1.2.7 1.9 1.8 1.9h8c1.1 0 1.7-.7 1.8-1.9L18.7 6M10 10l.3 7m3.7-7-.3 7"/>',
 plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',
 check:'<path d="m5 12 4.5 4.5L19.5 6.5"/>',
 expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
 rotate:'<path d="M7 10.5Q2 11.8 2 15c0 2.5 4.5 4.5 10 4.5s10-2 10-4.5q0-2.8-4.2-4.3M8 16l3.5 3.5L8 23"/><path d="m12 2 5.5 3.1v6.1L12 14.4l-5.5-3.2V5.1ZM6.5 5.2 12 8.4l5.5-3.2M12 8.4v6"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 truck:'<path d="M2 6h12v11H9m-5 0H2v-2M14 9h4.3l3.6 4v4h-2.3M14 17h1.2M1 9h6m-5 3h4"/><circle cx="6.6" cy="17.8" r="2.4"/><circle cx="17.4" cy="17.8" r="2.4"/>',
 edit:'<path d="m5 15 12-12c2-2 6 2 4 4L9 19l-6 2zM15 5l4 4"/>',
 save:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m4 17 5-5 4 4 3-3 5 5"/><circle cx="15" cy="9" r="1.5"/>',
 heart:'<path d="M12 21C9 18 2 13.3 2 8.6 2 3 8.6 1.2 12 6.1 15.4 1.2 22 3 22 8.6 22 13.3 15 18 12 21Z"/>',
}
const icon=id=>'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">'+paths[id]+'</svg>'
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon))
const paper=[[9,T('غصن ذهبي')],[0,T('كريز')],[4,T('ديزي')],[2,T('فراشات')],[3,T('فضاء')],[5,T('ورد ملوّن')],[18,T('زهور')],[6,T('جرائد')],[1,T('كرافت')]].filter(([id])=>id in HDK.papers)
const ribbon=[T('نبيتي'),T('أزرق ملكي'),T('لافندر'),T('سماوي'),T('رمادي'),T('أخضر نعناعي')].map((n,i)=>i in HDK.ribbons?n:null)
const env=[T('كريمي'),T('ذهبي'),T('برتقالي'),T('أسود'),T('أحمر')].map((n,i)=>i in HDK.envs?n:null)
const products=HDK.items.map(p=>({id:p.id,name:p.name,desc:p.desc||'',price:p.price,image:p.image}))
const FREE_AT=HDK.freeAt>0?HDK.freeAt:Infinity
function syncQty(id,qty){fetch(HDK.qtyUrl,{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-TOKEN':HDK.csrf},body:JSON.stringify({id,qty})}).then(()=>{try{window.Livewire&&Livewire.dispatch('cart-updated')}catch{}}).catch(()=>{})}
const cardPage=!!document.querySelector('.gift-studio-page.card-page')
const states=[['box',T('ورق التغليف')],['bow',T('الشريطة')],['edit',T('تصميم الكارت')],['mail',T('شكل الظرف')]]
let state={qty:{4:1,3:1},wrap:9,bow:0,env:4,card:'free',text:'',step:0,top:false,ship:0}
const storageKey='hdayak-satin-v2'
try{const data=JSON.parse(sessionStorage.getItem(storageKey));if(data&&data.qty)Object.assign(state,data)}catch{}
state.qty={};HDK.items.forEach(p=>state.qty[p.id]=p.qty)
if(HDK.gift&&HDK.gift.selections){const g=HDK.gift.selections;state.wrap=g.wrap;state.bow=g.bow;state.env=g.env;state.card=g.card}
if(cardPage){state.step=location.hash==='#envelope'?3:2;Cards.init()}
else state.step=state.step===0?0:1
function persist(){try{sessionStorage.setItem(storageKey,JSON.stringify(state))}catch{}}
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const fmt=n=>n.toLocaleString('en-US')
const price=n=>'<span class="price"><bdi>'+fmt(n)+T('</bdi> <small>ج.م</small></span>')
const currencies=[[T('اختار المحافظة'),0],...HDK.governorates]
const delivery=()=>currencies[state.ship]?.[1]||0
function totals(){
 const items=products.filter(p=>state.qty[p.id]>0)
 const count=items.reduce((a,p)=>a+state.qty[p.id],0)
 const sub=items.reduce((a,p)=>a+p.price*state.qty[p.id],0)
 const wrap=(state.wrap<0?0:(HDK.papers[state.wrap]||0))+(state.bow<0?0:(HDK.ribbons[state.bow]||0))
 const card=state.card==='none'?0:((state.card==='paid'?HDK.cardPaid:0)+(HDK.envs[state.env]||0))
 const shipping=sub>=FREE_AT?0:delivery()
 return {items,sub,wrap,count,shipping,card,total:sub+wrap+card+shipping}
}
function round(act,ic,desc,cl='',props=''){return '<button class="round '+cl+'" data-action="'+act+'" title="'+desc+'" aria-label="'+desc+'" '+props+'>'+icon(ic)+'</button>'}
const wrapTitle=()=>paper.find(x=>x[0]===state.wrap)?.[1]||T('بدون تغليف')
const ribbonTitle=()=>ribbon[state.bow]||T('بدون شريطة')
const defaultMessage=T('كل سنة وإنت طيب')
function giftScene(mode='main'){
 const hasCard=mode==='review'&&state.card!=='none'
 const angle=state.top?T('عرض أمامي'):T('عرض من فوق')
 return '<div class="scene '+(hasCard?'with-card':'')+'">'+
 '<div class="gift"><canvas role="img" width="1672" height="941" data-wrap="'+state.wrap+'" data-bow="'+state.bow+'" data-top="'+state.top+T('" aria-label="بوكس ')+wrapTitle()+T('، ')+(state.bow>=0?T('شريطة ستان ')+ribbonTitle():ribbonTitle())+'"></canvas></div>'+
 (hasCard?T('<div class="stationery"><img class="envelope" alt="ظرف ')+env[state.env]+'" src="/gift-studio/assets/env'+state.env+T('.webp"><canvas class="note drawn" data-face="0" width="1500" height="820" role="img" aria-label="غلاف كارت الهدية"></canvas></div>'):'')+
 (mode==='main'?round('expand','expand',T('تكبير المعاينة'),'expand'):'')+
 round('angle','rotate',angle,'angle','aria-pressed="'+state.top+'"')+'</div>'
}
function samples(group,entries,chosen,cl){
 const prefix={wrap:'sample',bow:'reel',env:'env'}[group]
 return '<div class="options '+cl+'" style="--n:'+entries.length+'">'+entries.map(([id,name])=>{
 let sel=chosen===id
 return '<button class="sample '+(sel?'selected':'')+'" aria-pressed="'+sel+'" data-action="'+group+'" data-id="'+id+'"><span class="tile">'+(id===9?'<span class="ivory-paper"></span>':'<img src="/gift-studio/assets/'+prefix+id+'.webp" alt="">')+(sel?'<b class="tick">'+icon('check')+'</b>':'')+'</span>'+name+'</button>'
 }).join('')+'</div>'
}
const pair=ar=>ar.map((v,k)=>[k,v]).filter(([,v])=>v!=null)
function choiceHead(name,skip,id,selected){
 return '<div class="choice-head"><h2>'+name+'</h2>'+(skip?'<button class="opt-out" data-action="'+id+'" data-id="-1" aria-pressed="'+selected+'">'+skip+'</button>':'')+'</div>'
}
function renderOptions(){
 const opt=$('#options')
 if(state.step===0)opt.innerHTML=choiceHead(T('اختار ورق التغليف'),T('بدون تغليف'),'wrap',state.wrap===-1)+samples('wrap',paper,state.wrap,'papers')
 else if(state.step===1)opt.innerHTML=choiceHead(T('اختار لون شريطة الستان'),T('بدون شريطة'),'bow',state.bow===-1)+samples('bow',pair(ribbon),state.bow,'reels')

}
function renderBuilder(){
 $('.tabs').innerHTML=states.map(([ic,name],i)=>(i>=2)!==cardPage?'':'<button class="tab '+(i===state.step?'active':'')+'" data-action="step" data-step="'+i+'" aria-pressed="'+(state.step===i)+'">'+icon(ic)+name+'</button>').join('')
 if(cardPage){Cards.render();return}
 $('#center').innerHTML=giftScene()
 GiftStudio.mount();renderOptions()
}
function itemRow(p,shop=false){
 const n=state.qty[p.id]||0,action=(a,i,desc)=>'<button data-action="'+a+'" data-id="'+p.id+'" aria-label="'+desc+' '+p.name+'" '+(a==='less'&&n===1?'disabled':'')+' class="'+(a==='delete'?'trash':'')+'">'+icon(i)+'</button>'
 return '<div class="item"><img src="'+(p.image||'/gift-studio/assets/logo.png')+'" alt="'+escapeText(p.name)+'"><div class="item-desc"><div class="item-top"><h3>'+p.name+'</h3>'+(shop?'':action('delete','trash',T('حذف')))+'</div><p class="detail">'+p.desc+'</p><div class="item-line">'+price(p.price*(shop?1:n))+(shop?'<button class="add" data-action="add" data-id="'+p.id+'">'+icon('plus')+T(' إضافة')+(n?' ('+n+')':'')+'</button>':'<div class="qty">'+action('more','plus',T('زيادة كمية'))+'<span>'+n+'</span>'+action('less','minus',T('تقليل كمية'))+'</div>')+'</div></div></div>'
}
function costRow(label,value,cl=''){
 return '<div class="price-row '+cl+'"><span>'+label+'</span>'+(typeof value==='number'?price(value):'<span class="value">'+value+'</span>')+'</div>'
}
function bill(t,review=false){
 return '<div class="bill">'+costRow(T('إجمالي المنتجات'),t.sub)+costRow(T('التغليف')+(state.bow>=0&&state.wrap>=0?T(' والشريطة'):''),t.wrap||T('بدون رسوم'))+
 (cardPage||t.card||review?costRow(T('الكارت والظرف'),t.card||(state.card==='none'?T('بدون كارت'):T('مجانًا'))):'')+
 costRow(T('التوصيل'),t.sub>=FREE_AT?T('مجانًا'):t.shipping||T('حسب المحافظة'))+
 costRow((!t.shipping&&t.sub<FREE_AT&&isFinite(FREE_AT)?T('الإجمالي <small>قبل الشحن</small>'):T('الإجمالي')),t.total,'total')+'</div>'
}
const countTitle=n=>n===1?T('منتج واحد'):n===2?T('منتجين'):n+' '+(n>10?T('منتج'):T('منتجات'))
function renderSummary(){
 let t=totals()
 $('#layout').hidden=!t.count;$('#empty').hidden=!!t.count
 $('#count').textContent=t.count
 $('#mobileBar').hidden=!t.count
 if(cardPage){document.body.classList.toggle('designing',state.step===2);$('#summary').classList.toggle('designer',state.step===2)}
 if(!t.count){
  $('#empty').innerHTML='<div class="empty-box panel">'+icon('bag')+T('<h2>سلتك فاضية لسه</h2><button class="primary" data-action="products">اختار هدية</button></div>')
  return
 }
 if(cardPage&&state.step===2){Cards.editor(t);return}
 const remain=FREE_AT-t.sub
 const btn='<button class="primary" data-action="next">'+icon(['bow','edit','mail','gift'][state.step])+[T('اختيار الشريطة'),T('تصميم الكارت والظرف'),T('اختيار شكل الظرف'),T('اعتماد ومراجعة الطلب')][state.step]+'</button>'
 $('#summary').innerHTML=T('<div class="sec-head"><h2>ملخص الطلب</h2><span class="count-stroke">')+icon('bag')+countTitle(t.count)+'</span></div>'+
 t.items.map(p=>itemRow(p)).join('')+
 (isFinite(FREE_AT)?'<div class="shipping"><div class="truck">'+icon('truck')+'<span>'+(remain>0?T('فاضلك <strong>')+fmt(remain)+T(' ج.م</strong> على الشحن المجاني'):T('مبروك! هديتك ليها <strong>شحن مجاني</strong>'))+'</span></div><div class="progress"><b style="width:'+Math.min(100,t.sub/FREE_AT*100)+'%"></b></div></div>':'')+
 bill(t)+btn
 $('#mobileBar').innerHTML='<button class="mini-total" data-action="cart">'+(t.shipping||t.sub>=3000?T('الإجمالي'):T('قبل الشحن'))+price(t.total)+'</button>'+btn
}
function render(){
 renderBuilder();renderSummary();persist()
}
const modal=$('#modal')
render()
function showModal(kind,heading,html){
 modal.className=kind
 $('#popup').innerHTML='<div class="modal-head"><h2 id="dialogTitle">'+heading+'</h2>'+round('close','close',T('إغلاق'))+'</div>'+html
 GiftStudio.mount()
 if(cardPage)Cards.mount()
 modal.setAttribute('aria-labelledby','dialogTitle')
 if(!modal.open){modal.showModal();document.body.classList.add('no-scroll');modal.scrollTop=0}
}
let lastExport;modal.addEventListener('close',()=>{document.body.classList.remove('no-scroll');if(lastExport)URL.revokeObjectURL(lastExport)})
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
function catalog(){
 showModal('catalog',T('كمّل تسوّق'),products.map(p=>itemRow(p,true)).join('')+T('<button class="primary" data-action="close">رجوع للسلة (')+totals().count+')</button>')
}
function review(){
 const t=totals()
 const labels=[wrapTitle(),ribbonTitle(),state.card==='none'?T('بدون كارت'):T('تصميم الكارت'),state.card==='none'?T('اختيار الظرف'):T('ظرف ')+env[state.env]]
 showModal('review',T('مراجعة الهدية'),'<div class="review-grid"><div><div id="reviewShot">'+giftScene('review')+'</div>'+Cards.reviewFaces()+'<div class="edits">'+labels.map((a,i)=>'<button class="review-edit" data-action="step" data-step="'+i+'">'+icon(states[i][0])+a+icon('edit')+'</button>').join('')+'</div></div>'+
 '<div class="review-details">'+t.items.map(p=>costRow(p.name+' × '+state.qty[p.id],p.price*state.qty[p.id])).join('')+
 T('<label for="province">محافظة التوصيل</label><div class="select"><select id="province">')+currencies.map(([a,v],i)=>'<option value="'+i+'" '+(i===state.ship?'selected':'')+'>'+a+(i?' · '+(t.sub<FREE_AT?v+T(' ج.م'):T('شحن مجاني')):'')+'</option>').join('')+'</select>'+icon('down')+'</div><div id="finalBill">'+reviewBill(t)+'</div><button class="primary" data-action="checkout">'+icon('gift')+T('إتمام الطلب</button><button class="light-btn" data-action="save">')+icon('save')+T('حفظ صورة الهدية</button></div></div>'))
}
function reviewBill(t){return (state.ship?'<p class="eta">'+icon('truck')+T('التوصيل خلال ')+(state.ship<=2?T('١–٣'):T('٣–٥'))+T(' أيام عمل</p>'):'')+bill(t,true)}
function zoom(){
 showModal('zoom',T('معاينة الهدية'),'<div id="large">'+giftScene('zoom')+'</div><button class="light-btn" data-action="save">'+icon('save')+T('حفظ صورة الهدية</button>'))
}
function updateShot(){
 if(!cardPage)$('#center').innerHTML=giftScene()
 if(modal.open&&$('#large'))$('#large').innerHTML=giftScene('zoom')
 if(modal.open&&$('#reviewShot'))$('#reviewShot').innerHTML=giftScene('review')
 GiftStudio.mount();if(cardPage)Cards.mount()
}
function flash(target){
 const el=$(target)
 if(el){el.classList.remove('choosing');void el.offsetWidth;el.classList.add('choosing')}
}
let timeout,undo
function toast(message,action=null){
 clearTimeout(timeout);undo=action;const t=$('#toast')
 t.innerHTML=message+(action?T('<button data-action="undo">تراجع</button>'):'')
 t.hidden=false;timeout=setTimeout(()=>t.hidden=true,4600)
}
function changeStep(step,record=true){
 if(modal.open)modal.close()
 if(cardPage)Cards.store()
 if((step>=2)!==cardPage){
  state.step=step;persist()
  location.href=cardPage?HDK.cartUrl:HDK.cardUrl
  return
 }
 state.step=step
 if(cardPage&&record){
  const anchor=step===3?'#envelope':''
  if(location.hash!==anchor)history.pushState(null,'',location.pathname+anchor)
 }
 render()
 if($('#builder').getBoundingClientRect().top<0)$('#builder').scrollIntoView({block:'start',behavior:'smooth'})
}
window.addEventListener('popstate',()=>{if(cardPage)changeStep(location.hash==='#envelope'?3:2,false)})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
document.addEventListener('change',e=>{
 if(e.target.id==='province'){state.ship=Number(e.target.value);$('#finalBill').innerHTML=reviewBill(totals());renderSummary();persist()}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#menu')?.classList.remove('open')})
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]'),a=el?.dataset.action
 if(a!=='menu')$('#menu')?.classList.remove('open')
 if(!el)return
 const id=+el.dataset.id
 switch(a){
  case 'menu':$('#menu')?.classList.toggle('open');break
  case 'cart':if(cardPage){changeStep(1);break}(totals().count?$('#summary'):$('#empty')).scrollIntoView({behavior:'smooth',block:'center'});flash('#summary');break
  case 'products':location.href=HDK.productsUrl;break
  case 'step':changeStep(+el.dataset.step);break
  case 'next':if(state.step===3||cardPage&&state.card==='none'){Cards.store();review()}else changeStep(state.step+1);break
  case 'expand':zoom();break
  case 'backReview':review();break
  case 'angle':state.top=!state.top;updateShot();flash(modal.open?'#popup .gift':'#center .gift');persist();break
  case 'close':modal.close();break
  case 'save':savePreview(el);break
  case 'checkout':submitOrder(el);break
  case 'undo':if(undo)undo();$('#toast').hidden=true;break
  case 'add':
  case 'more':
  case 'less':
  case 'delete':{
   const old=state.qty[id]||0,newCount=a==='delete'?0:a==='less'?Math.max(1,old-1):old+1
   state.qty[id]=newCount;syncQty(id,newCount)
   if(!totals().count)state.step=cardPage?2:0
   renderSummary();persist()
   if(a==='add'){if(cardPage)renderBuilder();catalog();flash('#count');window.hdkChime?.()}
   if(a==='delete')toast(T('اتشال المنتج من السلة'),()=>{state.qty[id]=old;syncQty(id,old);render();})
   if(!totals().count)renderBuilder()
   break
  }
  case 'wrap':case 'bow':case 'env':{

   const sy=window.scrollY
   if(a==='env'){
    state.env=id;Cards.enable();Cards.render()
   }else{
    if(id===-1&&state[a]===-1)state[a]=a==='wrap'?state.lastWrap??9:state.lastBow??0
    else{
     if(id===-1)state[a==='wrap'?'lastWrap':'lastBow']=state[a]
     state[a]=id
    }
    updateShot();renderOptions();flash('#center .gift canvas')
   }
   renderSummary();persist()
   if(e.detail===0)document.querySelector('#options [data-action="'+a+'"][aria-pressed="true"]')?.focus({preventScroll:true})
   if(window.scrollY!==sy)window.scrollTo({top:sy,behavior:'instant'})
   break
  }
 }
})
async function savePreview(btn){
 const prev=btn.innerHTML;btn.disabled=true;btn.textContent=T('جاري الحفظ…')
 try{
  const stage=$('#popup .scene'),images=[...stage.querySelectorAll('img')],envOn=stage.classList.contains('with-card')
  const surface=stage.querySelector('canvas')
  await Promise.all([surface.ready,document.fonts.ready,...images.map(el=>el.decode())])
  const canvas=document.createElement('canvas');canvas.width=1672;canvas.height=941
  const ctx=canvas.getContext('2d')
  ctx.drawImage(surface,0,0)
  if(envOn){
   ctx.save();ctx.translate(292,699);ctx.rotate(-.19);ctx.shadowColor='#5114234f';ctx.shadowOffsetY=18;ctx.shadowBlur=27;ctx.drawImage(images.at(-1),-251,-186,502,372);ctx.restore()
   ctx.save();ctx.translate(296,501);ctx.rotate(.097);ctx.shadowColor="#35091040";ctx.shadowOffsetY=10;ctx.shadowBlur=22;ctx.drawImage(Cards.faceCanvas(0),-235,-128,470,256);ctx.restore()
  }
  const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  const url=URL.createObjectURL(png)
  if(lastExport)URL.revokeObjectURL(lastExport)
  lastExport=url
  const fromReview=modal.classList.contains('review')
  showModal('export',T('صورة الهدية'),T('<img class="exported" alt="صورة هديتك" src="')+url+'"><div class="export-actions"><a class="primary" href="'+url+'" download="Hdayak-Gift.png">'+icon('save')+T('تنزيل الصورة PNG</a><button class="light-btn" data-action="')+(fromReview?'backReview':'close')+'">'+(fromReview?T('مراجعة الطلب'):T('رجوع للتعديل'))+'</button></div>')
  modal.scrollTop=0
 }catch{btn.textContent=T('تعذّر الحفظ، جرّب تاني')}
 finally{setTimeout(()=>{btn.innerHTML=prev;btn.disabled=false},1800)}
}
async function submitOrder(btn){
 const prev=btn.innerHTML;btn.disabled=true;btn.textContent=T('ثواني بنجهّز طلبك…')
 try{
  Cards.store()
  const body={wrap:state.wrap,bow:state.bow,env:state.env,card:state.card,faces:null}
  if(state.card!=='none'){
   await document.fonts.ready
   const f0=Cards.faceCanvas(0),f1=Cards.faceCanvas(1)
   const c=document.createElement('canvas');c.width=1500;c.height=1688
   const x=c.getContext('2d');x.fillStyle='#ffffff';x.fillRect(0,0,c.width,c.height)
   x.drawImage(f0,0,0);x.drawImage(f1,0,868)
   body.faces=c.toDataURL('image/jpeg',.92)
  }
  const r=await fetch(HDK.confirmUrl,{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-TOKEN':HDK.csrf},body:JSON.stringify(body)})
  if(!r.ok)throw 0
  location.href=HDK.checkoutUrl
 }catch{btn.innerHTML=prev;btn.disabled=false;toast(T('حصلت مشكلة، جرّب تاني'))}
}
