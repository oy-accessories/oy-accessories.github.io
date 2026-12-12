(function(){
const URL="https://ibmcpnlsejnyigqthpsh.supabase.co",KEY="sb_publishable_oD9x4FvatYYmxXW_Q4G9w_JgKYzSRm",WA="212660120463";
const id=document.body.dataset.productId||new URLSearchParams(location.search).get("id"),root=document.getElementById("product-root");
const ATTR_KEY="oy-attribution-v1";
(function captureLandingAttribution(){
 const q=new URLSearchParams(location.search),keys=["utm_source","utm_medium","utm_campaign","utm_content","fbclid"];
 let saved={};try{saved=JSON.parse(localStorage.getItem(ATTR_KEY)||"{}")||{}}catch{}
 let changed=false;keys.forEach(k=>{const v=q.get(k);if(v){saved[k]=v.slice(0,500);changed=true;}});
 if(changed){saved.captured_at=new Date().toISOString();try{localStorage.setItem(ATTR_KEY,JSON.stringify(saved))}catch{}}
})();
const money=v=>new Intl.NumberFormat("fr-MA",{style:"currency",currency:"MAD",maximumFractionDigits:0}).format(Number(v||0));
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function track(n,p){window.oyTrackMeta?.(n,p)}
function meta(k,v){const e=document.querySelector('meta[property="'+k+'"]');if(e)e.content=v}
function add(p){
 let cart=[];try{cart=JSON.parse(localStorage.getItem("oy-cart")||"[]");if(!Array.isArray(cart))cart=[]}catch{}
 const old=cart.find(x=>String(x.id)===String(p.id));if(old)old.qty=(Number(old.qty)||0)+1;else cart.push({...p,price:Number(p.price),basePrice:Number(p.original_price)||0,qty:1});
 try{localStorage.setItem("oy-cart",JSON.stringify(cart))}catch{}
 track("AddToCart",{content_ids:[String(p.id)],content_name:p.name,content_type:"product",value:Number(p.price),currency:"MAD"});
 location.href="/?openCart=1#home";
}
function render(p){
 const imgs=Array.isArray(p.image_urls)&&p.image_urls.length?p.image_urls:(p.image_url?[p.image_url]:[]),price=Number(p.price||0),old=Number(p.original_price||0),stock=Number(p.stock||0);
 const payload={content_ids:[String(p.id)],content_name:p.name,content_type:"product",value:price,currency:"MAD"};
 window.oySetPendingViewContent?.(payload);document.title=p.name+" | OY Accessories";
 meta("og:title",p.name+" | OY Accessories");meta("og:description",String(p.description||"Bijoux OY Accessories").slice(0,260));meta("og:image",imgs[0]||"https://oy-accessories.github.io/oy-hero.png");meta("og:url",location.href);
 const wa="https://wa.me/"+WA+"?text="+encodeURIComponent("Bonjour OY Accessories, je souhaite commander "+p.name+" — "+money(price)+". "+location.href);
 root.innerHTML='<div class="product-layout"><div><img id="main-image" class="main-image" src="'+esc(imgs[0]||"")+'" alt="'+esc(p.name)+'" fetchpriority="high" decoding="async"><div class="thumbs">'+imgs.map((u,i)=>'<button data-image="'+i+'" type="button"><img src="'+esc(u)+'" loading="lazy" decoding="async" alt="Photo '+(i+1)+'"></button>').join("")+'</div></div><div class="info"><small>'+esc(p.category||"OY ACCESSORIES")+'</small><h1>'+esc(p.name)+'</h1><div class="price">'+(old>price?'<del>'+money(old)+'</del> ':"")+'<strong>'+money(price)+'</strong></div><p class="availability">'+(stock>0?"Disponible":"Rupture de stock")+'</p><p class="material"><b>Matière :</b> acier inoxydable, apprécié pour sa résistance et sa durabilité.</p><div class="buttons"><button id="buy" '+(stock<=0?"disabled":"")+'>COMMANDER MAINTENANT</button><button id="cart" class="secondary" '+(stock<=0?"disabled":"")+'>AJOUTER AU PANIER</button><a target="_blank" rel="noopener" href="'+wa+'">Commander via WhatsApp</a></div><div class="trust"><div><b>Livraison 24–48h</b><span>Partout au Maroc</span></div><div><b>Paiement à la livraison</b><span>À la réception</span></div><div><b>Livraison gratuite dès 300 DH</b><span>Sur le panier éligible</span></div><div><b>Échange facile</b><span>Contactez notre équipe</span></div></div><div class="description">'+esc(p.description||"").replace(/\n/g,"<br>")+'</div></div></div><section class="reviews"><h2>Avis clients</h2><p>Les avis et photos seront publiés ici avec l’accord de nos clients.</p><div class="review-slots"><span>Votre avis bientôt ici</span><span>Votre photo bientôt ici</span><span>Votre expérience bientôt ici</span></div></section><footer style="margin:28px 0;padding:20px 0;border-top:1px solid #d8c69e;text-align:center;font-size:12px;line-height:2"><a href="/politique-retour.html">Échanges et retours</a> · <a href="/conditions-vente.html">Conditions de vente</a> · <a href="/confidentialite.html">Confidentialité</a> · <a href="/contact.html">Contact</a></footer><div class="mobile-sticky"><button id="sticky" '+(stock<=0?"disabled":"")+'>COMMANDER · '+money(price)+'</button></div>';
 root.querySelectorAll("[data-image]").forEach(b=>b.onclick=()=>document.getElementById("main-image").src=imgs[Number(b.dataset.image)]);
 ["buy","cart","sticky"].forEach(x=>document.getElementById(x)?.addEventListener("click",()=>add(p)));
}
async function init(){if(!id){root.textContent="Produit introuvable.";return}try{const db=window.supabase.createClient(URL,KEY);const {data,error}=await db.from("products").select("id,name,slug,description,price,original_price,image_url,image_urls,category,stock,is_active").eq("id",id).eq("is_active",true).maybeSingle();if(error)throw error;if(!data)throw Error("Produit indisponible");render(data)}catch(e){console.error(e);root.innerHTML='<p>Impossible de charger ce produit. <a href="/">Retour à la boutique</a></p>'}}
init();
})();