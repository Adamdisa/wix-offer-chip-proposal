var lang='H',typ='sea',left=START.sea,open={w:false,n:false},gone=false;
function p(n){return(n<10?'0':'')+n}
function hms(){var d=Math.floor(left/86400),r=left%86400,h=Math.floor(r/3600);var t=p(h)+':'+p(Math.floor(r%3600/60))+':'+p(left%60);if(typ==='per'){return p(Math.floor(left/3600))+':'+p(Math.floor(left%3600/60))+':'+p(left%60)}return d>0?d+'d '+t:t}
var TAG='<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/></svg>';
var SW='<svg viewBox="0 0 24 24"><path d="M5 8h13l-3-3M19 16H6l3 3"/></svg>';
function chip(k,narrow){var o=C[lang][typ],tm=o.tm>0,isG=gone||(tm&&left<=0);
 var a='<span class="oc-avail">'+SW+'<span><u>flourandfold.us</u>'+(narrow?'':'<span class="oc-av2"> is available!</span>')+'</span></span>';
 var timeHtml=(tm&&!narrow)?'<span class="oc-dot">&middot;</span><time class="oc-time" data-t role="timer">'+hms()+'</time>':'';
 var tl=tm?'<time class="oc-time" data-t>'+hms()+'</time>':'';
 var pop='';
 if(open[k]){pop='<div class="oc-pop" role="dialog" aria-label="Offer terms"><b>'+o.pt+'</b>';
  if(o.bul)pop+='<ul>'+o.bul.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+(tm?'<p>Time left '+tl+'.</p>':'');
  else pop+='<p>'+o.pb+(tm?tl+'.':'')+'</p>';
  pop+='<small>'+o.terms+'</small></div>'}
 var offer=isG?'':'<span class="oc-offer" role="group" aria-label="Wix plan offer"><button class="oc-info" data-k="'+k+'" aria-expanded="'+open[k]+'" aria-label="'+o.t+(tm?'. Ends in '+hms():'')+'. Show terms">'+TAG+'<b>'+(narrow?o.n:o.t)+'</b>'+timeHtml+'</button><button class="oc-save" data-s="1">'+o.c.replace('&','&amp;')+'</button><button class="oc-x" data-x="1" aria-label="Dismiss offer">&times;</button>'+pop+'</span>';
 return '<span class="offerchip'+(lang==='H'?' harmony':'')+(narrow?' narrow':'')+(isG?' gone':'')+'">'+a+offer+'</span>'}
function draw(){document.getElementById('slot').innerHTML=chip('w',false);document.getElementById('slotn').innerHTML=chip('n',true);
 [].forEach.call(document.querySelectorAll('.oc-info'),function(b){b.onclick=function(){var k=b.dataset.k;open[k]=!open[k];draw();var n=document.querySelector('.oc-info[data-k='+k+']');n&&n.focus()}});
 [].forEach.call(document.querySelectorAll('.oc-x'),function(b){b.onclick=function(){gone=true;open={w:false,n:false};draw()}});
 [].forEach.call(document.querySelectorAll('.oc-save'),function(b){b.onclick=function(){var t=document.getElementById('toast');t.style.display='block';setTimeout(function(){t.style.display='none'},2500)}})}
setInterval(function(){if(C[lang][typ].tm&&left>0){left--;if(left===0)draw();else[].forEach.call(document.querySelectorAll('[data-t]'),function(e){e.textContent=hms()})}},1000);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&(open.w||open.n)){open={w:false,n:false};draw()}});
document.addEventListener('mousedown',function(e){if((open.w||open.n)&&!e.target.closest('.offerchip')){open={w:false,n:false};draw()}});
function sync(){[].forEach.call(document.querySelectorAll('[data-l]'),function(x){x.setAttribute('aria-pressed',x.dataset.l===lang)});[].forEach.call(document.querySelectorAll('[data-ty]'),function(x){x.setAttribute('aria-pressed',x.dataset.ty===typ)})}
[].forEach.call(document.querySelectorAll('[data-l]'),function(b){b.onclick=function(){lang=b.dataset.l;open={w:false,n:false};sync();draw()}});
[].forEach.call(document.querySelectorAll('[data-ty]'),function(b){b.onclick=function(){typ=b.dataset.ty;left=START[typ];gone=false;open={w:false,n:false};sync();draw()}});
document.getElementById('reset').onclick=function(){left=START[typ];gone=false;open={w:false,n:false};draw()};
function fit(){var w=document.getElementById('wrap'),s=Math.min(1,w.clientWidth/2000);var st=document.getElementById('stage');st.style.transform='scale('+s+')';w.style.height=(1160*s)+'px'}
addEventListener('resize',fit);fit();sync();draw();
