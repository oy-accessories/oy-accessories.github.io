(function(){
const URL="https://ibmcpnlsejnyigqthpsh",KEY="sb_publishable_oD9x4FvatYYmxXW_Q4G9w_JgKYzSRm",WA="212660120463";
const id=document.body.dataset.productId||new URLSearchParams(location.search).get("id"),root=document.getElementById("product-root");
const money=v=>new Intl.NumberFormat("fr-MA",{style:"currency",currency:"MAD",maximumFractionDigits:0}).format(Number(v||0));
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ATTR_KEY="oy-attribution-v1";
let language="fr",currentProduct=null,viewContentQueued=false;
try{language=localStorage.getItem("oy-language")==="ar"?"ar":"fr"}catch{}
(function captureLandingAttribution(){
 const q=new URLSearchParams(location.search),keys=["utm_source","utm_medium","utm_campaign","utm_content","fbclid"];
 let saved={};try{saved=JSON.parse(localStorage.getItem(ATTR_KEY)||"{}")||{}}catch{}
 let changed=false;keys.forEach(k=>{const v=q.get(k);if(v){saved[k]=v.slice(0,500);changed=true}});
 if(changed){saved.captured_at=new Date().toISOString();try{localStorage.setItem(ATTR_KEY,JSON.stringify(saved))}catch{}}
})();
function t(fr,ar){return language==="ar"?ar:fr}
function setMeta(k,v){const e=document.querySelector('meta[property="'+k+'"]');if(e)e.content=v}
function getDescription(p){
 const raw=String(p.description||"");
 const arMarker="الوصف (العربية):",frMarker="Description (Français):";
 if(language==="ar"){
  const i=raw.indexOf(arMarker);if(i>=0)return raw.slice(i+arMarker.length).trim();
  const paragraphs=raw.split(/\n\s*\n/);const first=paragraphs.findIndex(x=>/[\u0600-\u06FF]/.test(x));return first>=0?paragraphs.slice(first).join("\n\n").trim():raw;
 }
 const i=raw.indexOf(frMarker);
 if(i>=0)return raw.slice(i+frMarker.length).split(arMarker)[0].trim();
 const arIndex=raw.search(/[\u0600-\u06FF]/);return arIndex>=0?raw.slice(0,arIndex).trim():raw;
}
function add(p){
 let cart=[];try{cart=JSON.parse(localStorage.getItem("oy-cart")||"[]");if(!Array.isArray(cart))cart=[]}catch{}
 const old=cart.find(x=>String(x.id)===String(p.id));
 if(old)old.qty=(Number(old.qty)||0)+1;else cart.push({...p,price:Number(p.price),basePrice:Number(p.original_price)||0,qty:1});
 try{localStorage.setItem("oy-cart",JSON.stringify(cart))}catch{}
 if(window.oyTrackMeta)window.oyTrackMeta("AddToCart",{content_ids:[String(p.id)],content_name:p.name,content_type:"product",value:Number(p.price),currency:"MAD"});
 location.href="/?openCart=1#home";
}
function ensureLanguageButton(){
 const header=document.querySelector(".header");
 if(!header||document.getElementById("product-language"))return;
 const b=document.createElement("button");b.type="button";b.id="product-language";b.className="lang-toggle";
 b.onclick=()=>{language=language==="ar"?"fr":"ar";try{localStorage.setItem("oy-language",language)}catch{}if(currentProduct)render(currentProduct)};
 header.appendChild(b);
}
function render(p){
 currentProduct=p;
 const ar=language==="ar",imgs=Array.isArray(p.image_urls)&&p.image_urls.length?p.image_urls:(p.image_url?[p.image_url]:[]);
 const price=Number(p.price||0),old=Number(p.original_price||0),stock=Number(p.stock||0);
 document.documentElement.lang=ar?"ar":"fr";document.documentElement.dir=ar?"rtl":"ltr";document.body.classList.toggle("rtl-product",ar);
 const langButton=document.getElementById("product-language");if(langButton)langButton.textContent=ar?"Français":"العربية";
 const top=document.querySelector(".top");if(top)top.textContent=t("Livraison gratuite dès 300 DH · Paiement à la livraison","توصيل مجاني ابتداءً من 300 درهم · الدفع عند الاستلام");
 const back=document.querySelector(".header>a:last-of-type");if(back)back.textContent=t("Retour à la boutique","العودة إلى المتجر");
 const back2=document.querySelector(".back");if(back2)back2.textContent=t("← Retour à la collection","العودة إلى المجموعة ←");
 const payload={content_ids:[String(p.id)],content_name:p.name,content_type:"product",value:price,currency:"MAD"};
 if(!viewContentQueued){if(window.oySetPendingViewContent)window.oySetPendingViewContent(payload);viewContentQueued=true;}
 document.title=p.name+" | OY Accessories";
 const description=getDescription(p),image=imgs[0]||"https://oy-accessories.github.io/oy-hero.png";
 setMeta("og:title",p.name+" | OY Accessories");setMeta("og:description",String(description).slice(0,260));setMeta("og:image",image);setMeta("og:url",location.href);
 const wa="https://wa.me/"+WA+"?text="+encodeURIComponent(t("Bonjour OY Accessories, je souhaite commander : ","مرحباً OY Accessories، أود طلب: ")+p.name+" — "+money(price)+". "+location.href);
 root.innerHTML='<div class="product-layout"><div><img id="main-image" class="main-image" src="'+esc(image)+'" alt="'+esc(p.name)+'" fetchpriority="high" decoding="async"><div class="thumbs">'+imgs.map((u,i)=>'<button data-image="'+i+'" type="button" aria-label="'+t("Photo ","الصورة ")+(i+1)+'"><img src="'+esc(u)+'" loading="lazy" decoding="async" alt="'+esc(p.name)+'"></button>').join("")+'</div></div><div class="info"><small>'+esc(p.category||"OY ACCESSORIES")+'</small><h1>'+esc(p.name)+'</h1><div class="price">'+(old>price?'<del>'+money(old)+'</del> ':"")+'<strong>'+money(price)+'</strong></div><p class="availability">'+(stock>0?t("Disponible","متوفر"):t("Rupture de stock","نفد من المخزون"))+'</p><p class="material"><b>'+t("Matière :","المادة:")+'</b> '+t("acier inoxydable, apprécié pour sa résistance et sa durabilité.","الفولاذ المقاوم للصدأ، المعروف بمقاومته ومتانته.")+'</p><div class="buttons"><button id="buy" '+(stock<=0?"disabled":"")+'>'+t("COMMANDER MAINTENANT","اطلب الآن")+'</button><button id="cart" class="secondary" '+(stock<=0?"disabled":"")+'>'+t("AJOUTER AU PANIER","أضف إلى السلة")+'</button><a target="_blank" rel="noopener" href="'+wa+'">'+t("Commander via WhatsApp","اطلب عبر واتساب")+'</a></div><div class="trust"><div><b>'+t("Livraison 24–48h","التوصيل خلال 24–48 ساعة")+'</b><span>'+t("Partout au Maroc","في جميع أنحاء المغرب")+'</span></div><div><b>'+t("Paiement à la livraison","الدفع عند الاستلام")+'</b><span>'+t("Payez à la réception","ادفع عند الاستلام")+'</span></div><div><b>'+t("Livraison gratuite dès 300 DH","توصيل مجاني ابتداءً من 300 درهم")+'</b><span>'+t("Sur le panier éligible","على الطلبات المؤهلة")+'</span></div><div><b>'+t("Échange facile","استبدال سهل")+'</b><span>'+t("Contactez notre équipe","تواصل مع فريقنا")+'</span></div></div><div class="description">'+esc(description).replace(/\n/g,"<br>")+'</div></div></div><section class="reviews"><h2>'+t("Avis clients","آراء الزبائن")+'</h2><p>'+t("Les avis et photos seront publiés ici avec l’accord de nos clients.","ستتم إضافة آراء وصور الزبائن هنا بعد موافقتهم.")+'</p><div class="review-slots"><span>'+t("Votre avis bientôt ici","رأيك قريباً هنا")+'</span><span>'+t("Votre photo bientôt ici","صورتك قريباً هنا")+'</span><span>'+t("Votre expérience bientôt ici","تجربتك قريباً هنا")+'</span></div></section><footer style="margin:28px 0;padding:20px 0;border-top:1px solid #d8c69e;text-align:center;font-size:12px;line-height:2"><a href="/politique-retour.html">'+t("Échanges et retours","الاستبدال والإرجاع")+'</a> · <a href="/conditions-vente.html">'+t("Conditions de vente","شروط البيع")+'</a> · <a href="/confidentialite.html">'+t("Confidentialité","الخصوصية")+'</a> · <a href="/contact.html">'+t("Contact","اتصل بنا")+'</a></footer><div class="mobile-sticky"><button id="sticky" '+(stock<=0?"disabled":"")+'>'+t("COMMANDER · ","اطلب · ")+money(price)+'</button></div>';
 root.querySelectorAll("[data-image]").forEach(b=>b.onclick=()=>document.getElementById("main-image").src=imgs[Number(b.dataset.image)]);
 ["buy","cart","sticky"].forEach(x=>document.getElementById(x)?.addEventListener("click",()=>add(p)));
}
ensureLanguageButton();
async function init(){
 if(!id){root.textContent="Produit introuvable.";return}
 try{
  const db=window.supabase.createClient(URL,KEY);
  const {data,error}=await db.from("products").select("id,name,slug,description,price,original_price,image_url,image_urls,category,stock,is_active").eq("id",id).eq("is_active",true).maybeSingle();
  if(error)throw error;if(!data)throw Error("Produit indisponible");render(data);
 }catch(e){console.error(e);root.innerHTML='<p>Impossible de charger ce produit. <a href="/">Retour à la boutique</a></p>'}
}
init();
})();