'use strict';
(()=>{
 const c=globalThis.FINORA_LAUNCH_CONFIG||{}, name=typeof c.controllerName==='string'?c.controllerName.trim():'', email=typeof c.supportEmail==='string'?c.supportEmail.trim():'';
 const valid=/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(email);
 for(const el of document.querySelectorAll('[data-controller]'))el.textContent=name||'Responsável ainda não configurado (homologação).';
 for(const el of document.querySelectorAll('[data-support]')){el.textContent=valid?email:'Canal de suporte ainda não configurado.';if(valid&&el.tagName==='A')el.href='mailto:'+email+'?subject='+encodeURIComponent('Finora — Suporte e privacidade');}
 for(const el of document.querySelectorAll('[data-launch-warning]'))el.hidden=!!(name&&valid);
 const apk=document.getElementById('apkLink');if(apk&&c.apkUrl){try{const u=new URL(c.apkUrl);if(u.protocol==='https:'&&!u.username&&!u.password){apk.href=u.href;apk.hidden=false;const msg=document.getElementById('apkPending');if(msg)msg.hidden=true}}catch{}}
 let deferred;const install=document.getElementById('installPwa');if(install){window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;install.hidden=false});install.addEventListener('click',async()=>{if(!deferred)return;const p=deferred;deferred=null;install.hidden=true;try{await p.prompt();await p.userChoice}catch{}});window.addEventListener('appinstalled',()=>{install.hidden=true;deferred=null});}
 // Standalone presentation should be installable; never register a SW in the native app.
 if(location.protocol!=='file:'&&location.hostname!=='localhost'&&globalThis.isSecureContext&&'serviceWorker'in navigator&&document.body.dataset.landing==='true')navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
