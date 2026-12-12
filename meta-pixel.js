const META_PIXEL_ID = "2391617938258271";
(function captureOYCampaign(){
 const key="oy-attribution-v1",params=new URLSearchParams(location.search),keys=["utm_source","utm_medium","utm_campaign","utm_content","fbclid"];
 let data={};try{data=JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{}
 let changed=false;keys.forEach(k=>{const v=params.get(k);if(v){data[k]=v.slice(0,500);changed=true}});
 if(changed){data.captured_at=new Date().toISOString();try{localStorage.setItem(key,JSON.stringify(data))}catch{}}
})();
(function(){
 const KEY="oy-marketing-consent-v1";let initialized=false,pendingView=null;
 const consent=()=>{try{return localStorage.getItem(KEY)==="accepted"}catch{return false}};
 function init(){
  if(initialized||!/^\d{5,}$/.test(String(META_PIXEL_ID)))return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',META_PIXEL_ID);fbq('track','PageView');initialized=true;
  if(pendingView){fbq('track','ViewContent',pendingView);pendingView=null}
 }
 window.oyTrackMeta=(name,params={},opts)=>{if(!consent())return false;if(!initialized)init();if(!initialized)return false;if(name==="PageView")fbq('track','PageView');else if(opts&&opts.eventID)fbq('track',name,params,{eventID:String(opts.eventID)});else fbq('track',name,params);return true;};
 window.oySetPendingViewContent=p=>{pendingView=p||null;if(consent()){init();if(initialized&&pendingView){fbq('track','ViewContent',pendingView);pendingView=null}}};
 window.oySetMarketingConsent=accepted=>{try{localStorage.setItem(KEY,accepted?"accepted":"rejected")}catch{}document.getElementById("oy-cookie-consent")?.remove();if(accepted)init()};
 function banner(){
  let v=null;try{v=localStorage.getItem(KEY)}catch{}if(v==="accepted"){init();return}if(v==="rejected")return;
  const st=document.createElement("style");st.textContent='#oy-cookie-consent{position:fixed;z-index:99999;left:12px;right:12px;bottom:12px;max-width:680px;margin:auto;padding:11px 14px;background:#10251d;color:#fff7e8;border:1px solid #c8a86a;border-radius:10px;box-shadow:0 8px 24px #0004;display:flex;align-items:center;justify-content:space-between;gap:12px;font:12px Arial}#oy-cookie-consent p{margin:3px 0 0;line-height:1.4;color:#e4dac8}#oy-cookie-consent .actions{display:flex;align-items:center;gap:14px;flex-shrink:0}#oy-cookie-consent button{font:inherit;cursor:pointer}#oy-cookie-consent [data-accept]{padding:9px 15px;border:1px solid #c8a86a;border-radius:7px;background:#c8a86a;color:#17140e;font-weight:bold}#oy-cookie-consent [data-reject]{padding:4px 0;border:0;background:transparent;color:#e4dac8;text-decoration:underline}@media(max-width:620px){#oy-cookie-consent{padding:10px 12px;gap:8px;font-size:11px}#oy-cookie-consent .actions{gap:10px}#oy-cookie-consent [data-accept]{padding:9px 12px}}';document.head.appendChild(st);
  const el=document.createElement("aside");el.id="oy-cookie-consent";el.innerHTML='<div><strong>Votre confidentialité compte</strong><p>Nous utilisons le Meta Pixel et des cookies/technologies similaires pour mesurer les publicités. Vous pouvez accepter ou refuser cette mesure.</p></div><div class="actions"><button type="button" data-reject>Refuser</button><button type="button" data-accept>Accepter</button></div>';document.body.appendChild(el);
  el.querySelector("[data-accept]").onclick=()=>window.oySetMarketingConsent(true);el.querySelector("[data-reject]").onclick=()=>window.oySetMarketingConsent(false);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",banner,{once:true});else banner();
})();