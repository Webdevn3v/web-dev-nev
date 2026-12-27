/* thedigitalside.org/name : a buyer's card, shown through the "page not found" file */
(function(){
  var m=location.pathname.match(/^\/([a-z0-9-]{1,60})\/?$/);if(!m)return;
  var hide=document.createElement('style');hide.textContent='body{visibility:hidden;background:#080808}';document.head.appendChild(hide);
  var done=function(){hide.remove();};
  var timer=setTimeout(done,6000);
  fetch('https://tds-cards.handled-4f7.workers.dev/api/card/'+m[1]).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(c){
    function css(h){return new Promise(function(ok){var l=document.createElement('link');l.rel='stylesheet';l.href=h;l.onload=l.onerror=ok;document.head.appendChild(l);});}
    function js(h){return new Promise(function(ok,no){var s=document.createElement('script');s.src=h;s.onload=ok;s.onerror=no;document.head.appendChild(s);});}
    Array.prototype.forEach.call(document.querySelectorAll('link[rel=stylesheet],style'),function(e){if(e!==hide)e.remove();});
    css('https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400&family=Karla:wght@400;700&display=swap');
    return Promise.all([css('/card/card.css?v=1'),js('/card/card.js?v=1')]).then(function(){
      var s=document.createElement('style');s.textContent='html,body{margin:0;padding:0;height:100%;background:#080808}#tds-card{min-height:100vh;min-height:100dvh;display:flex;flex-direction:column}#tds-card>.tc{flex:1}';document.head.appendChild(s);
      document.body.innerHTML='<main id="tds-card"></main>';document.body.className='';
      document.title=c.data.name+(c.data.business?' | '+c.data.business:'');
      TDSCard(document.getElementById('tds-card'),c.data,c.photo);
    });
  }).catch(function(){}).then(function(){clearTimeout(timer);done();});
})();
