const $=s=>document.querySelector(s),ctx=$('canvas').getContext('2d')
ctx.fillStyle='white'
const glyphs=['0e11101010110e','0e11111111110e','11191915131311','11111111110a04','1f10101e10101f','1e11111e141211','1f040404040404']
ctx.clearRect(0,0,392,52)
;[0,1,2,3,4,5,6,4,5].forEach((g,i)=>{
 for(let y=0;y<7;y++)for(let x=0;x<5;x++)if(parseInt(glyphs[g].slice(y*2,y*2+2),16)&16>>x){
 ctx.beginPath();ctx.arc(4+i*41+x*7,5+y*7,2.85,0,7);ctx.fill()}
})
ctx.fillStyle='#ff483e';ctx.beginPath();ctx.arc(379,40,8,0,7);ctx.fill()
const dialog=$('dialog'),article=$('article'),names=new Intl.DisplayNames('en',{type:'currency'})
const defaults=['GBP','USD','MYR','LKR']
let data=snapshot,codes=defaults.slice(),digits=2
try{const saved=JSON.parse(localStorage.converter);if(saved){({codes,digits}=saved);if(saved.data.time_last_update_unix>=data.time_last_update_unix)data=saved.data}}catch{}
function save(){try{localStorage.converter=JSON.stringify({data,codes,digits,layoutVersion:3})}catch{}}
if(['USD,GBP,JPY,INR','USD,GBP,MYR,LKR','USD,EUR,GBP,JPY,INR','USD,EUR,GBP,MYR,LKR'].includes(codes.join(',')) && !savedLayout()){
 codes=defaults.slice()
 save()
}
function savedLayout(){try{return JSON.parse(localStorage.converter).layoutVersion===3}catch{return false}}
let base=codes[0],entry='100',fresh=true,op='',left=0
const rate=c=>data.rates[c]/data.rates[base]
function flag(c){return /^(ANG|X..)$/.test(c)?'◎':'<img alt="" src="flags/'+c+'.svg">'}
function render(){
 $('#rows').innerHTML=codes.map(c=>`<div class="row ${base===c?'active':''}"><button class="code" aria-label="Change ${c}">${flag(c)}${c}<svg viewBox="0 0 24 24"><path d="m5 9 7 7 7-7"/></svg></button><button class="amount" aria-label="Enter ${c}"><span></span></button></div>`).join('')
 document.querySelectorAll('.row').forEach((row,i)=>{
 row.firstChild.onclick=()=>picker(codes[i])
 row.lastChild.onclick=()=>{let c=codes[i];entry=round(+entry*rate(c));base=c;op='';fresh=true;render()}
 })
 update()
}
function round(n){return String(+n.toPrecision(12))}
function update(){
 $('#expression').textContent=op?left+' '+op:''
 document.querySelectorAll('.amount span').forEach((el,i)=>{
 const v=+entry*rate(codes[i])
 let s=v.toLocaleString('en-US',{minimumFractionDigits:digits,maximumFractionDigits:digits})
 if(v && Math.abs(v)<.5*10**-digits)s=v.toPrecision(3)
 if(base===codes[i]&&!fresh)s=entry.replace(/\B(?=(\d{3})+(?!\d))/g,(m,j)=>entry.slice(0,j).includes('.')?'':',')
 el.textContent=s;el.style.fontSize=s.length>11?'18px':'';el.scrollLeft=el.scrollWidth
 })
}
function key(k){
 if(k==='AC'){entry='0';op='';fresh=true}
 else if(k==='⌫'){entry=entry.includes('e')?'0':entry.slice(0,-1);if(!entry||entry==='-')entry='0';fresh=false}
 else if(k==='%'){entry=round(+entry/100*(['+','−'].includes(op)?left:1));fresh=true}
 else if('÷×−+='.includes(k)){
 if(op&&(!fresh||k==='='||percentEntered)){
 let b=+entry,n=({'+':left+b,'−':left-b,'×':left*b,'÷':left/b})[op]
 if(!Number.isFinite(n)){op='';fresh=true;$('#expression').textContent='Cannot divide by zero';return}
 entry=round(n)
 }
 left=+entry;op=k==='='?'':k;fresh=true
 }else{
 if(fresh)entry='0'
 fresh=false
 if(k==='.'&&!entry.includes('.'))entry+='.'
 else if(k!=='.'&&entry.length<14)entry=entry==='0'?k:entry+k
 }
 percentEntered=k==='%';update()
}
let percentEntered=false
;['AC','⌫','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='].forEach((k,i)=>{
 let b=document.createElement('button');b.className=i<3?'fn':i%4===3?'op':k==='0'?'zero':k==='='?'eq':''
 b.innerHTML=k==='⌫'?'<svg viewBox="0 0 24 24"><path d="M8 4h14v16H8l-7-8zM12 9l6 6m0-6-6 6"/></svg>':k
 if(k==='⌫')b.ariaLabel='Backspace'
 b.onclick=()=>key(k);$('#pad').append(b)
})
onkeydown=e=>{
 if(dialog.open||e.ctrlKey||e.metaKey)return
 let k=({Enter:'=',Escape:'AC',Backspace:'⌫','/':'÷','*':'×','-':'−'})[e.key]||e.key
 if(/^[0-9.%÷×−+=]$|^(AC|⌫)$/.test(k)){e.preventDefault();key(k)}
}
function show(title,html){$('strong').textContent=title;article.innerHTML=html;dialog.showModal()}
$('#close').onclick=()=>dialog.close()
function picker(old){
 show(old?'Change '+old:'Add currency','<input autofocus placeholder="Search code or currency"><div id=list></div>')
 function change(c){
 if(!old)codes.push(c)
 else{
 if(old===base){base=c||codes.find(x=>x!==old);op='';fresh=true}
 codes.splice(codes.indexOf(old),1,...(c?[c]:[]))
 }
 save();render();dialog.close();if(!old)$('#rows').scrollTop=99999
 }
 const search=$('input')
 function filter(){
 $('#list').replaceChildren()
 function option(html,c){let b=document.createElement('button');b.innerHTML=html;b.onclick=()=>change(c);$('#list').append(b)}
 if(old&&codes.length>1&&!search.value)option('− Remove '+old)
 Object.keys(data.rates).sort().forEach(c=>{
 let name=names.of(c)
 if(!codes.includes(c)&&(c+' '+name).toLowerCase().includes(search.value.trim().toLowerCase()))option(flag(c)+c+'<span>'+name+'</span>',c)
 })
 if(!$('#list').childElementCount)$('#list').textContent='No matching currencies'
 }
 search.oninput=filter;filter();search.focus()
}
$('#settings').onclick=()=>{
 show('Settings','<label>Decimal places<select>'+[0,1,2,3,4,5,6].map(n=>'<option>'+n+'</option>').join('')+'</select></label><button id=add><svg viewBox="0 0 24 24"><path d="M4 12h16M12 4v16"/></svg>Add currency</button><button class=wide>Restore default currencies</button><p>Created by @InukaWijerathna</p><p>Daily rates from <a href="https://www.exchangerate-api.com/" target="_blank">ExchangeRate-API</a></p><p>'+data.time_last_update_utc+'</p>')
 $('select').value=digits;$('select').onchange=e=>{digits=+e.target.value;save();update()}
 $('#add').onclick=()=>{dialog.close();picker()}
 $('.wide').onclick=()=>{codes=defaults.slice();base=codes[0];op='';fresh=true;save();render();dialog.close()}
}
function stamp(){ $('#status').textContent='Rates · '+new Date(data.time_last_update_unix*1000).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}) }
async function refresh(){
 $('#refresh').disabled=true;$('#status').textContent='Updating…'
 try{
 const d=await (await fetch('https://open.er-api.com/v6/latest/USD',{signal:AbortSignal.timeout(6000)})).json()
 if(d.result!=='success'||!codes.every(c=>d.rates[c]>0))throw Error()
 if(d.time_last_update_unix>=data.time_last_update_unix)data=d
 save();update();stamp()
 }catch{stamp();$('#status').textContent=$('#status').textContent.replace('Rates','Saved')}
 $('#refresh').disabled=false
}
$('#refresh').onclick=refresh
render();stamp()
if(Date.now()>data.time_next_update_unix*1000)refresh()
