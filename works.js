/* works.js: connects your themed index.html to Supabase so uploaded works appear in "Our work".
   Loaded AFTER the main script in index.html. It reuses the page's own W, wk(), show(), th() and play. */
(function(){
var T=window.TOC||{};
if(!T.SUPABASE_URL||/YOUR_/.test(T.SUPABASE_URL))return;
function pub(p){return T.SUPABASE_URL+'/storage/v1/object/public/works/'+p}
/* new sb_publishable_ keys go in the apikey header only; old JWT keys (eyJ...) also go in Authorization */
function hdr(){var k=T.SUPABASE_ANON_KEY,h={apikey:k};if(/^eyJ/.test(k))h.Authorization='Bearer '+k;return h}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

/* Grid with image thumbnails */
window.wk=function(){
  vis=W.filter(function(w){return fc=="All"||w.c==fc});
  $('#wk').innerHTML=vis.length?vis.map(function(w,j){
    var bg=w.img?"linear-gradient(transparent 45%,rgba(0,0,0,.82)),url('"+w.img+"') center/cover":th(w.i);
    return '<button data-w="'+j+'" style="background:'+bg+'"><span>'+((w.s||w.e)?'▶ ':'')+esc(w.c)+'</span><b>'+esc(w.t)+'</b></button>'
  }).join(''):'<p class="intro" style="grid-column:1/-1">No work in this category yet.</p>';
  $$('#fl button').forEach(function(b){var o=b.dataset.f==fc;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)});
};

/* Viewer that understands images, uploaded videos and YouTube/Vimeo links */
window.show=function(list,i){
  L=list;ix=i;var o=L[i];
  $('#mb').innerHTML='<div class="th" id="mm" style="background:'+th(o.i)+'"></div><p class="cat" style="margin-top:1.2rem">'+esc(o.c)+'</p><h3>'+esc(o.t)+'</h3><p>'+esc(o.d)+'</p><div class="cta" style="margin-top:1rem">'+(L.length>1?'<button class="btn g s" data-n="-1">Previous</button><button class="btn g s" data-n="1">Next</button>':'')+'<button class="btn s" data-x>Close</button></div>';
  var m=$('#mm'),css='position:absolute;inset:0;width:100%;height:100%;z-index:2;background:#000;border:0';
  if(o.img){var im=document.createElement('img');im.src=o.img;im.alt=o.t;im.style.cssText=css+';object-fit:contain';m.append(im)}
  else if(o.e){var f=document.createElement('iframe');f.src=o.e+'?autoplay=1';f.title=o.t;f.allow='autoplay; encrypted-media; fullscreen';f.allowFullscreen=true;f.style.cssText=css;m.append(f)}
  else if(o.s){var v=document.createElement('video');v.src=o.s;v.controls=v.autoplay=true;v.setAttribute('playsinline','');v.style.cssText=css;m.append(v)}
  else m.innerHTML=play+'<i>Add your media URL in CONFIG</i>';
  $('#md').classList.add('open');$('[data-x]').focus();
};

fetch(T.SUPABASE_URL+'/rest/v1/works?select=id,title,type,kind,file_path,link,description&order=created_at.desc',{headers:hdr()})
.then(function(r){return r.ok?r.json():[]})
.then(function(a){
  if(!a.length)return;                 /* nothing uploaded yet: keep the sample tiles */
  W.length=0;
  a.forEach(function(w,i){W.push({t:w.title,c:w.type,d:w.description||'',i:i+6,
    img:w.kind==='image'?pub(w.file_path):'',s:w.kind==='video_file'?pub(w.file_path):'',e:w.kind==='video_link'?w.link:''})});
  window.wk();
}).catch(function(){});
})();
