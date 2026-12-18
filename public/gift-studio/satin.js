// The mailer's surface and satin use the same fixed camera registration.
const GiftStudio=(()=>{
 const W=1672,H=941,cream=9,cache=new Map()
 const clamp=(t,a=0,b=1)=>t<a?a:t>b?b:t
 const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 const source=src=>{
  if(!cache.has(src)){
   cache.set(src,new Promise((ok,bad)=>{
    const img=new Image()
    img.onload=()=>ok(img);img.onerror=bad;img.src='/gift-studio/assets/'+src+'.webp'
   }))
  }
  return cache.get(src)
 }
 const original=source('satin')
 let base,clothMask,shade,previous=null,currentKey='',lastFrame
 function pixels(img,w,h){
  const c=make(w,h),ctx=c.getContext('2d',{willReadFrequently:true})
  ctx.drawImage(img,0,0,w,h)
  return ctx.getImageData(0,0,w,h)
 }
 // Separate the fabric's luminance from its dye. Keep the knot, stitched hems and highlights.
 const colours=[
   null,
   [[2,7,27],[13,51,142],[83,144,255],[234,242,255]],
   [[36,19,47],[147,106,172],[212,174,236],[255,243,255]],
   [[14,33,42],[101,163,185],[172,222,239],[244,255,255]],
   [[6,5,10],[63,61,68],[154,151,164],[246,244,247]],
   [[1,26,18],[33,132,96],[116,210,161],[239,255,248]]
 ]
 const dye=colours.map(c=>{
  if(!c)return null
  const map=new Uint8ClampedArray(256*3)
  for(let i=0;i<256;i++){
   const n=i<125?0:i<200?1:2,p=[0,125,200,255],f=(i-p[n])/(p[n+1]-p[n])
   for(let k=0;k<3;k++)map[3*i+k]=c[n][k]*(1-f)+c[n+1][k]*f
  }
  return map
 })
 function prepare(photo){
  if(base)return
  base=pixels(photo,W,H);const rgb=base.data
  const matte=make(W,H),mc=matte.getContext('2d'),dat=mc.createImageData(W,H)
  clothMask=new Uint8Array(W*H)
  for(let y=105;y<H;y++){
   for(let x=136;x<1530;x++){
    if(Math.abs(x-833)>46&&(y<380||y>449)&&(x<515||x>1142||y<254||y>687))continue
    const i=y*W+x,d=4*i,r=rgb[d],g=rgb[d+1],b=rgb[d+2]
    const chroma=.46*r-g+.40*b
    const a=g<28?1:clamp((chroma+1)/(.185*r+2))*clamp((163-g)/30)
    const val=Math.round(255*a)
    dat.data[d+3]=clothMask[i]=val
   }
  }
  mc.putImageData(dat,0,0)
  const shadows=make(W,H),sc=shadows.getContext('2d',{willReadFrequently:true})
  for(const [blur,offset,weight] of [[3,3,.24],[10,7,.21],[23,14,.16]]){
   sc.globalAlpha=weight;sc.filter='blur('+blur+'px)';sc.drawImage(matte,1,offset)
  }
  shade=sc.getImageData(0,0,W,H).data
 }
 // A paper repeat for the unbound version of the ivory design.
 function goldPaper(photo){
  const tile=make(1160,998),ctx=tile.getContext('2d')
  ctx.fillStyle='#fbe8d6';ctx.fillRect(0,0,tile.width,tile.height)
  const sprig=make(120,123),brush=sprig.getContext('2d')
  brush.drawImage(photo,404,237,120,123,0,0,120,123)
  const fade=brush.createRadialGradient(60,61,39,60,61,59)
  fade.addColorStop(0,'#fff');fade.addColorStop(1,'#fff0')
  brush.globalCompositeOperation='destination-in'
  brush.fillStyle=fade;brush.fillRect(0,0,120,123)
  for(let j=-1;j<10;j++)for(let i=-1;i<7;i++){
   const x=i*207+((j&1)?104:0)+44,y=j*118+48
   ctx.save();ctx.translate(x,y);ctx.scale((i+j)%2?-1:1,1)
   ctx.drawImage(sprig,-50,-71,100,142)
   ctx.restore()
  }
  return tile
 }
 function projected(photo,material,paperId,colour){
  if(paperId===cream&&colour===0)return photo
  prepare(photo)
  const c=make(W,H),ctx=c.getContext('2d'),image=ctx.createImageData(W,H)
  const frame=image.data,photoRGB=base.data,lookup=dye[colour]
  frame.set(photoRGB)
  const gold=paperId===cream,plain=paperId===-1,fabric=colour>=0
  if(gold&&!fabric)material=goldPaper(photo)
  const tex=material?pixels(material,1160,998).data:null
  for(let y=105;y<H;y++){
   const t=(y-110)/681,across=Math.min(1,t)
   const left=268.5-216.5*across+Math.max(0,y-791)*.174
   const right=1393+228*across-Math.max(0,y-791)*.176
   const v=across*1569/(1124.5+444.5*across)
   const ty=clamp(Math.floor(846*v+Math.max(y-791,0)*.95),0,997)*1160
   const band=clamp((y-110+1.5)/3)
   const under=clamp((y-786)/14)
   const front=1-.205*under-.058*clamp((y-791)/150)
   const rim=(1+.047*Math.exp(-Math.pow((y-787)/5,2)))
   for(let x=Math.floor(left)-10;x<=right+10;x++){
    const j=y*W+x,i=4*j,alpha=fabric?clothMask[j]/255:0
    const u=(x-left)/(right-left),limit=Math.min(x-left,right-x)
    const edge=band*clamp((limit+1.6)/3.2)
    // On the two exposed ends, sample the backdrop just beyond the selvedge.
    let backdrop=i
    if(limit<2&&y>377&&y<462)backdrop+=x<833?-56:56
    if(y<112&&x>790&&x<880)backdrop-=W*4*10
    let r=photoRGB[i],g=photoRGB[i+1],b=photoRGB[i+2]
    if(alpha>0&&lookup){
     const p=r*3
     const spec=Math.max(0,g-40)*.26
     r=lookup[p]+spec;g=lookup[p+1]+spec;b=lookup[p+2]+spec
    }
    if(gold&&fabric){
     if(alpha===0)continue
     frame[i]=r*alpha+(1-alpha)*photoRGB[i]
     frame[i+1]=g*alpha+(1-alpha)*photoRGB[i+1]
     frame[i+2]=b*alpha+(1-alpha)*photoRGB[i+2]
     continue
    }
    if(alpha<1){
     const k=4*(ty+clamp(Math.floor(1160*u),0,1159))
     let lighting=front*rim*(1+.034*(.5-u)+.035*clamp(limit/9,0,1))*(fabric?1-shade[i+3]/255:1)
     if(plain)lighting+=((x*163+y*71+x*y*19)%193-96)/6900
     const w=(1-alpha)*lighting
     r=alpha*r+w*(plain?241:tex[k])
     g=alpha*g+w*(plain?233:tex[k+1])*(1-.025*under)
     b=alpha*b+w*(plain?226:tex[k+2])*(1-.055*under)
    }
    const coverage=Math.max(edge,alpha)
    frame[i]=r*coverage+photoRGB[backdrop]*(1-coverage)
    frame[i+1]=g*coverage+photoRGB[backdrop+1]*(1-coverage)
    frame[i+2]=b*coverage+photoRGB[backdrop+2]*(1-coverage)
   }
  }
  ctx.putImageData(image,0,0)
  return c
 }
 // Rectify the top quadrilateral for the alternate, overhead view.
 function above(layer){
  const c=make(W,H),ctx=c.getContext('2d')
  const g=ctx.createLinearGradient(80,80,1520,920)
  g.addColorStop(0,'#ecd1b4');g.addColorStop(1,'#c2977c')
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
  const p=make(1152,822),q=p.getContext('2d')
  for(let y=0;y<822;y++){
   const v=y/822,t=v*1124.5/(1569-444.5*v)
   const dh=681*1124.5*1569/Math.pow(1569-444.5*v,2)/822
   q.drawImage(layer,269-215.5*t,111+t*678,1122+442*t,dh,0,y,1152,1)
  }
  ctx.shadowColor='#47201765';ctx.shadowBlur=44;ctx.shadowOffsetY=25;ctx.shadowOffsetX=10
  ctx.drawImage(p,260,53)
  return c
 }
 function paint(wrap,bow,top){
  const key=[wrap,bow,top].join('/')
  if(key===currentKey&&previous)return previous
  currentKey=key
  const newSurface=Promise.all([original,wrap===cream||wrap===-1?null:source('texture'+wrap)]).then(([photo,texture])=>{
   const view=projected(photo,texture,wrap,bow)
   return top?above(view):view
  })
  previous=newSurface
  return newSurface
 }
 function mount(){
  const targets=[...document.querySelectorAll('.gift canvas:not([data-drawn])')]
  if(!targets.length)return
  for(const canvas of targets){
   const {wrap,bow,top}=canvas.dataset
   canvas.dataset.drawn='true'
   if(lastFrame){
    canvas.getContext('2d').drawImage(lastFrame,0,0)
    canvas.style.opacity='1'
   }
   canvas.ready=paint(+wrap,+bow,top==='true').then(view=>{
    if(!canvas.isConnected)return
    lastFrame=view
    canvas.getContext('2d').drawImage(view,0,0)
    canvas.parentElement.style.background='none'
    canvas.style.opacity='1'
   })
  }
 }
 return {mount,source}
})()
