/* One card look for every tap-piece buyer. Used by the live preview and the published page. */
(function(){
  var SOCIAL={instagram:'Instagram',tiktok:'TikTok'};
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
  function https(u){u=String(u||'').trim();if(!u)return '';if(!/^[a-z][a-z0-9+.-]*:/i.test(u))u='https://'+u;try{var x=new URL(u);return (x.protocol==='https:'||x.protocol==='http:')&&x.hostname.indexOf('.')>0?x.href:'';}catch(e){return '';}}
  function handle(kind,v){v=String(v||'').trim().replace(/^@/,'');if(!v)return '';if(/[\/.]com/.test(v))return https(v);if(!/^[A-Za-z0-9._]+$/.test(v))return '';return kind==='tiktok'?'https://www.tiktok.com/@'+v:'https://www.instagram.com/'+v+'/';}
  function esc(v){return String(v||'').replace(/([\\,;])/g,'\\$1').replace(/\r?\n/g,' ');}
  function vcard(d){
    var l=['BEGIN:VCARD','VERSION:3.0','FN:'+esc(d.name),'N:'+esc(d.name)+';;;;'];
    if(d.business)l.push('ORG:'+esc(d.business));
    if(d.role)l.push('TITLE:'+esc(d.role));
    if(d.phone)l.push('TEL;TYPE=CELL:'+String(d.phone).replace(/[^\d+]/g,''));
    if(d.email)l.push('EMAIL:'+esc(d.email));
    if(https(d.website))l.push('URL:'+https(d.website));
    l.push('END:VCARD');return l.join('\r\n');
  }
  window.TDSCard=function(root,d,photo){
    root.textContent='';
    var card=el('div','tc bg-'+(d.background||'midnight')+(photo?' has-photo':''));
    if(photo)card.style.backgroundImage='url("'+photo+'")';
    if(!photo){var mono=el('div','tc-mono',String(d.name||'Your Name').split(/\s+/).map(function(w){return w.charAt(0);}).slice(0,2).join('').toUpperCase());card.appendChild(mono);}
    var id=el('div','tc-id');
    if(d.business)id.appendChild(el('div','tc-biz',d.business));
    id.appendChild(el('h1','tc-name',d.name||'Your Name'));
    var meta=[d.role,d.area].filter(Boolean).join(' · ');if(meta)id.appendChild(el('div','tc-meta',meta));
    var acts=el('div','tc-actions'),tel=String(d.phone||'').replace(/[^\d+]/g,'');
    function pill(label,url){if(!url)return;var a=el('a','tc-pill',label);a.href=url;acts.appendChild(a);}
    pill('Call',tel?'tel:'+tel:'');pill('Text',tel?'sms:'+tel:'');pill('Email',d.email?'mailto:'+d.email:'');
    if(acts.childNodes.length)id.appendChild(acts);
    var links=el('div','tc-links');
    function link(label,url){if(!url)return;var a=el('a','',label);a.href=url;a.target='_blank';a.rel='noopener';links.appendChild(a);}
    var save=el('a','tc-save','Save Contact');save.href=URL.createObjectURL(new Blob([vcard(d)],{type:'text/vcard'}));
    save.download=(String(d.name||'contact').replace(/[^\w ]/g,'').trim().replace(/ +/g,'-')||'contact')+'.vcf';id.appendChild(save);
    link('Website',https(d.website));link('Book with me',https(d.booking));
    Object.keys(SOCIAL).forEach(function(k){link(SOCIAL[k],handle(k,d[k]));});
    if(links.childNodes.length)id.appendChild(links);
    var by=el('a','tc-by','The Digital Side');by.href='https://thedigitalside.org';id.appendChild(by);
    card.appendChild(id);root.appendChild(card);
  };
})();
