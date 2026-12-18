// Run from the web source folder with node make-offline.cjs
const fs=require('fs'),path=require('path'),read=f=>fs.readFileSync(f,'utf8')
const urls={}
function data(f){
 if(!urls[f]){
  const m={'.woff2':'font/woff2','.webp':'image/webp','.png':'image/png'}[path.extname(f)]
  urls[f]='data:'+m+';base64,'+fs.readFileSync(f).toString('base64')
 }
 return urls[f]
}
for(const f of fs.readdirSync('assets'))if(/^(satin|env\d+|p\d+|reel\d+|sample\d+|texture\d+)\.webp$/.test(f))data('assets/'+f)
let html=read('index.html').replace(/<link rel="(?:preload|stylesheet)"[^\n]+\n/g,'').replaceAll('assets/logo.png',data('assets/logo.png'))
const css=(read('style.css')+'\n'+read('studio.css')).replace(/url\((assets\/[^)]+)\)/g,(_,f)=>'url('+data(f)+')')
html=html.replace('</head>','<style>'+css+'</style></head>')
let app=read('app.js').replace('const cardPage=',"let cardPage=").replace('else state.step=state.step===0?0:1','else state.step=state.step===0?0:1')
app=app.replace("  location.href=cardPage?'./':'card.html'",`  cardPage=!cardPage
  document.body.classList.toggle('card-page',cardPage)
  document.body.classList.remove('designing')
  if(cardPage&&!cardStarted){Cards.init();cardStarted=true}
  document.title=(cardPage?'الكارت والظرف':'سلة الهدايا')+' | هداياك'
  $('h1').firstChild.nodeValue=cardPage?'الكارت والظرف':'سلة الهدايا'
  $('#builder').setAttribute('aria-label',cardPage?'تصميم الكارت واختيار الظرف':'تخصيص الهدية')
  const more=$('.page-title .more')
  more.dataset.action=cardPage?'step':'products';more.dataset.step=1
  more.innerHTML=cardPage?icon('box')+'رجوع للتغليف':icon('bagplus')+'كمّل تسوّق'
  $('#summary').classList.remove('designer')
  render();window.scrollTo(0,0)`)
app=app.replace('if(cardPage&&record){','if(false){')
 .replaceAll("assets/env'+state.env+'.webp","'+asset('env'+state.env)+'")
 .replaceAll("assets/'+prefix+id+'.webp","'+asset(prefix+id)+'")
 .replaceAll("assets/p'+p.id+'.webp","'+asset('p'+p.id)+'")
let studio=read('studio.js').replace('assets/env${state.env}.webp',"${asset('env'+state.env)}")
let satin=read('satin.js').replace("img.src='assets/'+src+'.webp'","img.src=asset(src)")
const code='let cardStarted=false;\nconst assets='+JSON.stringify(Object.fromEntries(Object.entries(urls).filter(([name])=>name.endsWith('.webp'))))+';\nconst asset=s=>assets["assets/"+s+".webp"];\n'+satin+'\n;\n'+studio+'\n;\n'+app
new Function(code)
const licenses=['assets/Alexandria-license.txt',...fs.readdirSync('assets/fonts').filter(f=>f.endsWith('.txt')).map(f=>'assets/fonts/'+f)].map(read).join('\n')
html=html.replace(/<script src="satin.js">[\s\S]+?<\/body>/,()=>'<script>'+code+'</script>\n<!--\n'+licenses.replaceAll('--','—')+'\n-->\n</body>')
if(/(?:src="assets|url\(assets)/.test(html))throw Error('asset missing')
fs.writeFileSync(path.join(__dirname,'Hdayak-Offline.html'),html)
console.log('Offline HTML includes '+Object.keys(urls).length+' resources')

