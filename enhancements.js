const themes=[
 ['Sage|مریم‌گلی','#E5EBE6','#D5E1DA','#165448','#183832'],
 ['Sand|ماسه‌ای','#EEE5DC','#E6D6C7','#813F34','#432E28'],
 ['Mist|مه‌آبی','#E5E7EF','#D7DAE8','#414F88','#242D4A']
];
function palettes(){
 modal(title('Light palettes|رنگ‌های حالت روشن')+themes.map(([name,...colors],i)=>B(t(name)+'<span class="strip">'+colors.map(c=>'<b style="background:'+c+'"></b>').join('')+'</span>','setTone('+i+')','paletteChoice','aria-pressed="'+(!S.dark&&i===(S.tone||0))+'"')).join(''))
}
function setTone(i){S.tone=i;S.dark=false;save();shell();D.close()}
let lastPage=location.hash||'#home', trail=[],routeShop=null;
function rememberRoute(){
 let next=location.hash||'#home';
 if(next===lastPage)return;
 if(next==='#home'){trail=[];routeShop=null}else if(trail.at(-1)?.path===next){
  let entry=trail.pop();routeShop=entry.filters;
  requestAnimationFrame(()=>scrollTo(0,entry.y));
 }else{
  trail.push({path:lastPage,y:scrollY,filters:lastPage.startsWith('#shop')?{...F}:null});
  if(trail.length>80)trail.shift();routeShop=null;
 }
 lastPage=next;
}
function backPage(){
 if(location.hash==='#advisor'&&answers.length){
  let old=answers.slice(0,-1);quiz();old.forEach((v,i)=>quiz(i+1,v));return
 }
 go((trail.at(-1)?.path||'#home').slice(1))
}
function backBar(){
 if(!location.hash||location.hash==='#home')return;
 M.insertAdjacentHTML('beforebegin','<div class="backbar">'+B((S.fa?'→ ':'← ')+t('Back|بازگشت'),'backPage()')+A('Home|صفحه اصلی','home')+'</div>')
}
function restoreFilters(){
 let el=$('.filters');if(!el)return;
 el.querySelector('input').value=F.q;
 el.querySelectorAll('select').forEach((x,i)=>x.value=[F.g,F.b,F.type,F.sort][i]);
 el.querySelector('input[type=range]').value=F.max;
 el.querySelectorAll('input[type=checkbox]').forEach((x,i)=>x.checked=i?!!F.r:F.stock)
}
const norm=s=>String(s).normalize('NFKC').toLowerCase().replace(/ي|ى/g,'ی').replace(/ك/g,'ک').replace(/[\u064b-\u065f\u200c\s]+/g,' ').trim();
const aliases=['lipstick lipgloss رژ لب رژلب','shadow چشم سایه','makeup آرایشی میکاپ','skincare skin care مراقبت پوست','perfume scent ادکلن عطر','hair شامپو مو','polish لاک ناخن','lotion soap بدن صابون','brush براش قلم','gift هدیه پک'];
function match(p,q){
 const source=norm([p.name,p.brand,groups[p.g][0],aliases[p.g]].join(' ')).replaceAll('|',' ');
 return norm(q).split(' ').every(w=>source.includes(w))
}
let facets={},pendingFilters={};
function acceptFacets(p,f){return (!f.categories?.length||f.categories.includes(p.g))&&(!f.labels?.length||f.labels.includes(brands.indexOf(p.brand)))}
function checks(f,scope){return [['categories',groups.map(x=>x[0]),'Categories|دسته‌ها'],['labels',brands,'Brands|برندها']].map(([key,values,name])=>'<details '+(key==='categories'&&scope==='modal'?'open':'')+'><summary>'+t(name)+' <span id="'+scope+key+'">'+(f[key]?.length||'')+'</span></summary><div class="chips">'+values.map((v,i)=>'<label><input type="checkbox" '+(f[key]?.includes(i)?'checked':'')+' onchange="facetChange(this, &quot;'+scope+'&quot;, &quot;'+key+'&quot;,'+i+')">'+t(v)+'</label>').join('')+'</div></details>').join('')}
function facetChange(el,scope,key,i){
 let f=scope==='modal'?facets:F,a=f[key]||[];
 f[key]=el.checked?[...a,i]:a.filter(n=>n!==i);
 $('#'+scope+key).textContent=f[key].length||'';
 if(scope==='modal')suggest($('#query').value);else{F.n=12;results()}
}
function shopChips(){
 let box=$('.filters');box.insertAdjacentHTML('beforeend',checks(F,'shop'));
 if(box.querySelectorAll('select')[1])box.querySelectorAll('select')[1].hidden=true
}
function searchBox(){
 facets={};

 modal('<div class="searchLine">'+icon('search')+'<input autocomplete="off" type="text" inputmode="search" maxlength="70" id="query" aria-label="'+t('Search|جست‌وجو')+'" placeholder="'+t('Search products, brands, categories…|نام محصول، برند یا دسته‌بندی…')+'">'+B('×','searchFill()','resetQuery','aria-label="Clear"')+'</div><div id="scopeChoices">'+checks(facets,'modal')+'</div><div id="matches"></div>');
 D.classList.add('searchPanel');D.setAttribute('aria-label',t('Store search|جست‌وجوی فروشگاه'));
 D.querySelector('.x').textContent=t('← Back|بازگشت →');
 let input=$('#query');input.oninput=()=>suggest(input.value);input.focus();suggest('')
}
function searchFill(value=''){let input=$('#query');input.value=value;suggest(value);input.focus()}
function rememberTerm(){
 let q=$('#query')?.value.trim();if(!q)return;
 S.recent=[q,...(S.recent||[]).filter(s=>norm(s)!==norm(q))].slice(0,5);save()
}
function suggest(q){
 let value=norm(q),active=!!(facets.categories?.length||facets.labels?.length),items=available().filter(p=>match(p,value)&&acceptFacets(p,facets));
 if(value)items.sort((a,b)=>Number(norm(b.name).includes(value))-Number(norm(a.name).includes(value)));
 let recent=S.recent||[],out='';
 $('.resetQuery').hidden=!q;
 if(!active&&!value&&recent.length)out+='<div class="bar"><small>'+t('Recent searches|جست‌وجوهای اخیر')+'</small>'+B('Clear|پاک کردن',"S.recent=[];save();searchFill()",'plain muted')+'</div><div class="row">'+recent.map((v,i)=>B(e(v).replaceAll('|','&#124;'),'searchFill(S.recent['+i+'])','pill')).join('')+'</div>';
 if(!items.length||(!value&&!active)){
 if(value||active)out+='<p>'+t('No results. Try a category below.|محصولی پیدا نشد. یک دسته را امتحان کن.')+'</p>';
 out+='<small>'+t('Browse categories|کاوش در دسته‌ها')+'</small><div class="searchCats">'+[0,3,4,8].map(i=>A(img(groups[i][1][0])+t(groups[i][0]),'shop/'+i)).join('')+'</div>';
 items=available().filter(p=>[0,18,24,48].includes(p.id))
 }
 let found=(value||active)&&items.some(p=>match(p,value)&&acceptFacets(p,facets));
 out+='<small aria-live="polite">'+(found?items.length+' '+t('results|نتیجه'):t('Selected for you|پیشنهادهای فروشگاه'))+'</small><div class="searchHits">'+items.slice(0,6).map(p=>A(img(p.photo,p.name)+'<span><small>'+e(p.brand)+'</small><strong>'+e(t(p.name))+'</strong></span><b>'+money(p.price)+'</b>','p/'+p.id)).join('')+'</div>';
 if(found)out+=A(t('View all results →|همه نتایج ←')+' ('+items.length+')','shop/all/'+encodeURIComponent(q.trim()),'primary seeAll');
 $('#matches').innerHTML=out;D.scrollTop=0
}
function initSearch(){
 D.addEventListener('click',ev=>{if(D.classList.contains('searchPanel')&&ev.target.closest('a')){rememberTerm();if(ev.target.closest('.seeAll')){pendingFilters={...facets};if(ev.target.closest('a').hash===location.hash)render()}}},true);
 D.addEventListener('keydown',ev=>{
 if(!D.classList.contains('searchPanel')||ev.isComposing)return;
 let links=[...D.querySelectorAll('.searchHits a')],i=links.indexOf(document.activeElement);
 if(ev.key==='Enter'&&ev.target.id==='query'){ev.preventDefault();(D.querySelector('.seeAll')||(!ev.target.value.trim()&&links[0]))?.click()}
 if(['ArrowDown','ArrowUp'].includes(ev.key)&&links.length){ev.preventDefault();let next=ev.key==='ArrowDown'?i+1:i-1;(next<0||next>=links.length?$('#query'):links[next]).focus()}
 });
 document.addEventListener('keydown',ev=>{if(!D.open&&((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'||ev.key==='/'&&!ev.target.matches('input,textarea,select'))){ev.preventDefault();searchBox()}})
}
