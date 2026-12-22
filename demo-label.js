/* Marks fictional-business demo pages as demonstration content. Added 2026-12-21. */
(function(){
  if(document.getElementById('tds-demo-label'))return;
  var s=document.createElement('style');
  s.textContent='#tds-demo-label{position:fixed;left:8px;bottom:8px;z-index:2147483000;max-width:calc(100vw - 16px);padding:5px 10px;border-radius:999px;background:rgba(8,10,12,.86);color:#f4f4f1;font:600 11px/1.3 "Trebuchet MS",system-ui,sans-serif;letter-spacing:.02em;pointer-events:none;border:1px solid rgba(244,244,241,.28)}';
  document.head.appendChild(s);
  var d=document.createElement('div');d.id='tds-demo-label';d.setAttribute('role','note');
  d.textContent='Demonstration content. Fictional business, example details.';
  document.body.appendChild(d);
})();
