(function(){
"use strict";
if(window.top!==window.self){try{window.top.location.replace(window.self.location.href)}catch(e){document.addEventListener("DOMContentLoaded",function(){document.body.textContent="لحمايتك، افتح المتجر مباشرة بدل إطار خارجي."})}}
var C=window.STORE_CONFIG||{}, $=function(id){return document.getElementById(id)};
var L=C.labels||{};
function lab(k,def){return String(L[k]||def).slice(0,300)}
var byId={};
function safeImg(u){u=String(u||"");return /^https:\/\/images\.unsplash\.com\//.test(u)||/^[a-z0-9._\/-]+\.(?:png|jpe?g|webp|svg)$/i.test(u)?u:""}
function num(v,min,max){v=Number(v);return isFinite(v)?Math.min(max,Math.max(min,v)):min}

function normVariants(p,k){var d={};var arr=(Array.isArray(p[k])?p[k]:[]).slice(0,20).map(function(v){if(v&&typeof v==="object"){var l=String(v.label||"").slice(0,60);d[l]=num(v.delta,-100000,100000);return l}return String(v).slice(0,60)}).filter(Boolean);p[k==="sizes"?"sizeDelta":"colorDelta"]=d;return arr}
function vDelta(p,kind,label){var d=kind==="size"?p.sizeDelta:p.colorDelta;return d&&isFinite(d[label])?d[label]:0}
function unitPrice(p,size,color){return Math.max(0,p.price+vDelta(p,"size",size)+vDelta(p,"color",color))}
function priceFrom(p){var s=p.sizes.length?p.sizes.map(function(x){return vDelta(p,"size",x)}):[0],c=p.colors.length?p.colors.map(function(x){return vDelta(p,"color",x)}):[0];return Math.max(0,p.price+Math.min.apply(null,s)+Math.min.apply(null,c))}
function priceVaries(p){return Object.values(p.sizeDelta||{}).some(function(v){return v!==0})||Object.values(p.colorDelta||{}).some(function(v){return v!==0})}
function cleanText(v,n){return String(v||"").replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069<>*_~`]+/g," ").replace(/\s+/g," ").trim().slice(0,n)}
C.shopName=String(C.shopName||"متجر").slice(0,80);C.tagline=String(C.tagline||"").slice(0,200);C.currency=String(C.currency||"جنيه").slice(0,20);
C.whatsapp=String(C.whatsapp||"").replace(/\D/g,"");if(!/^20\d{10}$/.test(C.whatsapp))C.whatsapp="201000000000";
C.products=(Array.isArray(C.products)?C.products:[]).filter(function(p){return p&&Number.isInteger(p.id)}).slice(0,500);
C.products.forEach(function(p){p.price=num(p.price,0,10000000);p.oldPrice=num(p.oldPrice,0,10000000);p.image=safeImg(p.image);p.name=String(p.name||"").slice(0,120);p.category=String(p.category||"").slice(0,60);p.description=String(p.description||"").slice(0,300);p.sizes=normVariants(p,"sizes");p.colors=normVariants(p,"colors");byId[p.id]=p});
C.shipping=(Array.isArray(C.shipping)&&C.shipping.length?C.shipping:[{name:"التوصيل",cost:0}]).slice(0,50).map(function(g){return{name:String(g.name||"").slice(0,60),cost:num(g.cost,0,100000),time:String(g.time||"").slice(0,60),pickup:!!g.pickup,etaMinutes:num(g.etaMinutes,0,10080),etaDays:num(g.etaDays,0,60),unknownZone:!!g.unknownZone}});
C.freeShippingOver=num(C.freeShippingOver,0,10000000);
C.coupons=(C.coupons&&typeof C.coupons==="object")?C.coupons:{};
Object.keys(C.coupons).forEach(function(k){var c=C.coupons[k]||{};c.type=c.type==="percent"?"percent":"fixed";c.value=c.type==="percent"?num(c.value,0,90):num(c.value,0,1000000);C.coupons[k]=c});
C.colors=(C.colors&&typeof C.colors==="object")?C.colors:{};
["primary","accent","background"].forEach(function(k){if(!/^#[0-9a-f]{6}$/i.test(C.colors[k]||""))C.colors[k]="#0c2340"});
C.payment=(C.payment&&typeof C.payment==="object")?C.payment:{};
["vodafoneCash","instapay","codLabel","codInfo","note"].forEach(function(k){C.payment[k]=String(C.payment[k]||"").slice(0,160)});
document.documentElement.style.setProperty("--primary",C.colors.primary);
document.documentElement.style.setProperty("--accent",C.colors.accent);
document.documentElement.style.setProperty("--bg",C.colors.background);
document.title=C.shopName+" | "+C.tagline;
$("shopName").textContent=C.shopName; $("footerName").textContent=C.shopName; if($("footerName2"))$("footerName2").textContent=C.shopName;
$("heroTitle").textContent="أهلًا بك في "+C.shopName; $("heroTagline").textContent=C.tagline;
var isDemoWa=C.whatsapp==="201000000000";
function demoWaNotice(){alert(lab("demoNotice","دي نسخة تجريبية للعرض: رقم واتساب المحل هنا رقم وهمي ومش هيفتح محادثة. عند تركيب القالب لمحلك بيتحط رقم واتساب محلك الحقيقي.\n\nلو عايز تطلب القالب نفسه، دوس زر «اطلب قالبك الآن واتساب»."))}
function openWa(text){var target=(typeof branchWa==="function")?branchWa():C.whatsapp;if(target==="201000000000"){demoWaNotice();return true}return window.open("https://wa.me/"+target+(text?"?text="+encodeURIComponent(text):""),"_blank","noopener")}
var waLink=isDemoWa?"#":"https://wa.me/"+C.whatsapp;
[$("waFloat"),$("heroWa"),$("footerWa")].forEach(function(a){if(!a)return;a.href=waLink;if(isDemoWa){a.removeAttribute("target");a.title="رقم واتساب تجريبي — يُستبدل برقم المحل عند التركيب";if(!/تجريبي/.test(a.textContent))a.textContent+=" (تجريبي)";a.addEventListener("click",function(e){e.preventDefault();demoWaNotice()})}});
var heroP=C.products.find(function(x){return x.featured})||C.products[0];
if($("heroImg")&&heroP){$("heroImg").onerror=function(){var alt=C.products.find(function(x){return x.image!==heroP.image});if(alt)this.src=alt.image};$("heroImg").src=heroP.image;$("heroImg").alt=heroP.name}
if($("year"))$("year").textContent=new Date().getFullYear();
if($("payVodafone")&&C.payment.vodafoneCash)$("payVodafone").textContent="حوّل على: "+C.payment.vodafoneCash;
if($("payInstapay")&&C.payment.instapay)$("payInstapay").textContent="حوّل على: "+C.payment.instapay;
function payMethod(){var r=document.querySelector('input[name="pay"]:checked');return r?r.value:"cod"}
function payName(m){return m==="vodafone"?"فودافون كاش":m==="instapay"?"إنستاباي InstaPay":(C.payment.codLabel||"الدفع عند الاستلام")}
function payDetail(m){return m==="vodafone"&&C.payment.vodafoneCash?"رقم فودافون كاش: "+cleanText(C.payment.vodafoneCash,120):m==="instapay"&&C.payment.instapay?"إنستاباي: "+cleanText(C.payment.instapay,120):""}
function updatePayInfo(){var m=payMethod(),el=$("payInfo");if(!el)return;el.textContent=m==="cod"?(C.payment.codInfo||"هتدفع كاش عند الاستلام."):("حوّل الإجمالي على "+payDetail(m)+" وابعت صورة التحويل واتساب — بيانات تجريبية وهمية في نسخة العرض.")}
document.querySelectorAll('input[name="pay"]').forEach(function(r){r.addEventListener("change",updatePayInfo)});updatePayInfo();
function toast(msg){var t=$("toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},2600)}
function rating(p){return (4.3+((p.id*37)%7)/10).toFixed(1)}
function norm(s){return String(s||"").replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").toLowerCase().trim()}
function money(n){return n.toLocaleString("ar-EG")+" "+C.currency}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

// Cart: only id/size/color/qty stored; prices always read from config.
var NS="tpl_"+location.pathname.replace(/[^a-z0-9]/gi,"_")+"_";
var cart=(Array.isArray(load(NS+"cart",[]))?load(NS+"cart",[]):[]).filter(function(i){if(!i||!byId[i.id])return false;var p=byId[i.id];
  return (!(p.sizes||[]).length||(p.sizes||[]).includes(i.size))&&(!(p.colors||[]).length||(p.colors||[]).includes(i.color))}).slice(0,50)
  .map(function(i){return{id:i.id,size:i.size||"",color:i.color||"",qty:Math.min(20,Math.max(1,i.qty|0||1)),note:pClean(i.note,120)}});
var favs=Array.from(new Set((Array.isArray(load(NS+"favs",[]))?load(NS+"favs",[]):[]).filter(function(id){return byId[id]})));
var couponCode=null, current=null, favOnly=false, lastFocus=null;
var recent=Array.from(new Set((Array.isArray(load(NS+"recent",[]))?load(NS+"recent",[]):[]).filter(function(id){return byId[id]}))).slice(0,8);

var cats=["الكل"].concat(Array.from(new Set(C.products.map(function(p){return p.category}))));
function catCount(c){return c==="الكل"?C.products.length:C.products.filter(function(p){return p.category===c}).length}
cats.forEach(function(c){var o=document.createElement("option");o.value=c;o.textContent=c+" ("+catCount(c)+")";$("category").appendChild(o)});
var chipsBox=$("chips");
function renderChips(){if(!chipsBox)return;chipsBox.textContent="";
 cats.forEach(function(c){var b=document.createElement("button");b.type="button";b.className="chip"+($("category").value===c?" on":"");
  b.textContent=c+" ("+catCount(c)+")";b.setAttribute("aria-pressed",$("category").value===c);
  b.onclick=function(){$("category").value=c;render()};chipsBox.appendChild(b)})}
C.shipping.forEach(function(g,i){var o=document.createElement("option");o.value=i;o.textContent=g.name+" — "+(g.cost?money(g.cost):"بدون رسوم")+(g.time?" • "+g.time:"");$("gov").appendChild(o)});

function inPriceRange(p,pr){
  if(!pr||pr==="all")return true;
  var parts=String(pr).split("-"), lo=parts[0]===""?null:+parts[0], hi=parts[1]===""||parts[1]==null?null:+parts[1];
  if(lo!=null&&isFinite(lo)&&p.price<lo)return false;
  if(hi!=null&&isFinite(hi)&&p.price>=hi)return false;
  return true;
}
function render(){
  var q=norm($("search").value), cat=$("category").value, sort=$("sort").value, pr=$("priceRange")?$("priceRange").value:"all";
  var list=C.products.filter(function(p){return (!favOnly||favs.includes(p.id))&&(cat==="الكل"||p.category===cat)&&inPriceRange(p,pr)&&(!q||norm(p.name+" "+p.category+" "+(p.description||"")+" "+(p.sizes||[]).join(" ")+" "+(p.colors||[]).join(" ")).includes(q))});
  if($("clearFilters"))$("clearFilters").hidden=!(q||cat!=="الكل"||pr!=="all"||sort!=="featured"||favOnly);
  if(sort==="price-asc")list.sort(function(a,b){return a.price-b.price});
  if(sort==="price-desc")list.sort(function(a,b){return b.price-a.price});
  if(sort==="discount")list.sort(function(a,b){return (b.oldPrice-b.price)-(a.oldPrice-a.price)});
  if(sort==="featured")list.sort(function(a,b){return (b.featured?1:0)-(a.featured?1:0)});
  var grid=$("grid"); grid.textContent="";
  list.forEach(function(p){
    var card=document.createElement("article");card.className="card reveal in";
    var thumb=document.createElement("div");thumb.className="thumb";
    var img=document.createElement("img");img.src=p.image;img.alt=p.name;img.loading="lazy";img.decoding="async";img.referrerPolicy="no-referrer";img.onerror=function(){this.onerror=null;this.src=heroP?heroP.image:""};thumb.appendChild(img);
    var badges=document.createElement("div");badges.className="badges";
    if(p.oldPrice>p.price){var sb=document.createElement("span");sb.className="badge sale";sb.textContent="خصم "+Math.round((1-p.price/p.oldPrice)*100)+"%";badges.appendChild(sb)}
    if(p.featured){var b=document.createElement("span");b.className="badge";b.textContent="★ الأكثر طلبًا";badges.appendChild(b)}
    thumb.appendChild(badges);card.appendChild(thumb);
    var body=document.createElement("div");body.className="body";
    var catEl=document.createElement("span");catEl.className="cat";catEl.textContent=p.category;body.appendChild(catEl);
    var h=document.createElement("h3");h.textContent=p.name;body.appendChild(h);
    if(p.description){var ds=document.createElement("p");ds.className="desc";ds.textContent=p.description;body.appendChild(ds)}
    var rt=document.createElement("div");rt.className="rating";rt.textContent="★★★★★ "+rating(p)+" ";
    var rts=document.createElement("span");rts.textContent="(تقييم تجريبي)";rt.appendChild(rts);body.appendChild(rt);
    var prEl=document.createElement("p");prEl.className="price";prEl.textContent=(priceVaries(p)?"يبدأ من ":"")+money(priceFrom(p));
    if(p.oldPrice>p.price){var o=document.createElement("span");o.className="old";o.textContent=money(p.oldPrice);prEl.appendChild(o)}
    body.appendChild(prEl);
    var row=document.createElement("div");row.className="row";
    var view=document.createElement("button");view.type="button";view.className="btn primary";view.textContent="عرض سريع";
    view.onclick=function(){openModal(p)};
    var fav=document.createElement("button");fav.type="button";fav.className="fav"+(favs.includes(p.id)?" on":"");fav.textContent="♥";
    fav.setAttribute("aria-label","المفضلة: "+p.name);fav.setAttribute("aria-pressed",favs.includes(p.id));
    fav.onclick=function(){var was=favs.includes(p.id);favs=was?favs.filter(function(x){return x!==p.id}):favs.concat(p.id);save(NS+"favs",favs);render();renderRecent();toast(was?"اتشال من المفضلة":"اتضاف للمفضلة ♥ "+p.name)};
    var add=document.createElement("button");add.type="button";add.className="btn primary add-btn";add.textContent="+";
    add.setAttribute("aria-label",(C.mode==="booking"?"أضف للحجز: ":"أضف للسلة: ")+p.name);
    add.onclick=function(){quickAdd(p)};
    row.appendChild(view);row.appendChild(add);row.appendChild(fav);body.appendChild(row);card.appendChild(body);grid.appendChild(card);
  });
  $("empty").hidden=list.length>0;$("empty").textContent=favOnly&&!favs.length?("لسه معندكش مفضلة — دوس ♥ على أي "+lab("item","منتج")+" عشان يظهر هنا."):"لا توجد نتائج مطابقة — جرّب كلمة بحث تانية أو امسح الفلاتر.";
  $("resultCount").textContent=list.length===1?(lab("item","منتج")+" واحد"):(list.length+" "+lab("items","منتجات"));
  $("favCount").textContent=favs.length;
  $("cartCount").textContent=cart.reduce(function(s,i){return s+i.qty},0);
  renderChips(); updateOrderBar();
}
function updateOrderBar(){
  var bar=$("orderBar");if(!bar)return;
  var n=cart.reduce(function(s,i){return s+i.qty},0);
  var t=totals();
  $("orderBarCount").textContent=n+" "+lab("barSuffix","منتج في السلة");
  $("orderBarTotal").textContent=money(t.grand);
  bar.classList.toggle("show",n>0);
}
function fillSelect(sel,vals,deltas){sel.textContent="";sel.classList.remove("need-choice");sel.removeAttribute("aria-invalid");
  if(!vals||!vals.length){var o=document.createElement("option");o.value="";o.textContent="—";sel.appendChild(o);return}
  if(vals.length>1){var ph=document.createElement("option");ph.value="";ph.textContent="— اختر أولًا —";sel.appendChild(ph)}
  vals.forEach(function(v){var o=document.createElement("option");o.value=v;o.textContent=v+(deltas&&deltas[v]?(deltas[v]>0?" (+"+money(deltas[v])+")":" ("+money(deltas[v])+")"):"");sel.appendChild(o)})}
function variantName(sel){var l=sel.closest?sel.closest("label"):null;var n=l&&l.childNodes[0]?l.childNodes[0].textContent.trim():"";return n||"الاختيار"}
function checkVariants(){if(!current)return false;var bad=[];
  [["mSize",current.sizes],["mColor",current.colors]].forEach(function(pair){var sel=$(pair[0]),vals=pair[1]||[];
    if(vals.length>1&&!sel.value){sel.classList.add("need-choice");sel.setAttribute("aria-invalid","true");bad.push(sel)}
    else{sel.classList.remove("need-choice");sel.removeAttribute("aria-invalid")}});
  if(bad.length){toast("اختر "+bad.map(variantName).join(" و")+" أولًا");bad[0].focus();return false}
  return true}
["mSize","mColor"].forEach(function(id){if($(id))$(id).addEventListener("change",function(){this.classList.remove("need-choice");this.removeAttribute("aria-invalid");updateModalTotal()})});
function quickAdd(p){
  if((p.sizes||[]).length>1||(p.colors||[]).length>1){openModal(p);checkVariants();return}
  var added=addToCart(p,(p.sizes||[])[0]||"",(p.colors||[])[0]||"",1);
  toast(added?("اتضاف "+(C.mode==="booking"?"للحجز":"للسلة")+" ✓ "+p.name):"وصلت للحد الأقصى (20) من الصنف ده");
}
function renderRecent(){var sec=$("recent"),g=$("recentGrid");if(!sec||!g)return;var items=recent.map(function(id){return byId[id]}).filter(Boolean);sec.hidden=!items.length;g.textContent="";
 items.forEach(function(p){var card=document.createElement("article");card.className="card";
  var th=document.createElement("div");th.className="thumb";var im=document.createElement("img");im.src=p.image;im.alt=p.name;im.loading="lazy";im.referrerPolicy="no-referrer";im.onerror=function(){this.onerror=null;this.src=heroP?heroP.image:""};th.appendChild(im);card.appendChild(th);
  var bd=document.createElement("div");bd.className="body";var h=document.createElement("h3");h.textContent=p.name;bd.appendChild(h);
  var pr=document.createElement("p");pr.className="price";pr.textContent=(priceVaries(p)?"يبدأ من ":"")+money(priceFrom(p));bd.appendChild(pr);
  var row=document.createElement("div");row.className="row";
  var v=document.createElement("button");v.type="button";v.className="btn primary";v.textContent="عرض سريع";v.onclick=function(){openModal(p)};
  var a=document.createElement("button");a.type="button";a.className="btn primary add-btn";a.textContent="+";a.setAttribute("aria-label",(C.mode==="booking"?"أضف للحجز: ":"أضف للسلة: ")+p.name);
  a.onclick=function(){quickAdd(p)};
  row.appendChild(v);row.appendChild(a);bd.appendChild(row);card.appendChild(bd);g.appendChild(card)})}
function syncModalFav(){if(current&&$("mFav")){$("mFav").className="fav"+(favs.includes(current.id)?" on":"");$("mFav").setAttribute("aria-pressed",favs.includes(current.id))}}
function openModal(p){lastFocus=document.activeElement;current=p;recent=[p.id].concat(recent.filter(function(id){return id!==p.id})).slice(0,8);save(NS+"recent",recent);renderRecent();
  $("mImg").onerror=function(){this.onerror=null;this.src=heroP?heroP.image:""};$("mImg").src=p.image;$("mImg").alt=p.name;$("mName").textContent=p.name;
  $("mPrice").textContent=(priceVaries(p)?"يبدأ من ":"")+money(priceFrom(p));if($("mDesc"))$("mDesc").textContent=p.description||"";if($("mMat"))$("mMat").textContent=p.category?"القسم: "+p.category:"";
  fillSelect($("mSize"),p.sizes,p.sizeDelta);fillSelect($("mColor"),p.colors,p.colorDelta);if($("mNote"))$("mNote").value="";if(typeof markRequired==="function")markRequired();$("mQty").value=1;updateModalTotal();syncModalFav();
  $("modal").hidden=false;document.body.style.overflow="hidden";$("modalClose").focus()}
function updateModalTotal(){if(!current||!$("mTotal"))return;var q=Math.min(20,Math.max(1,parseInt($("mQty").value,10)||1));var unit=unitPrice(current,$("mSize").value,$("mColor").value);if($("mPrice"))$("mPrice").textContent=($("mSize").value||current.sizes.length<=1)?(money(unit)+(priceVaries(current)?" (حسب اختيارك)":"")):((priceVaries(current)?"يبدأ من ":"")+money(priceFrom(current)));$("mTotal").textContent="الإجمالي للكمية دي: "+money(unit*q)}
if($("mQty"))$("mQty").addEventListener("input",updateModalTotal);
if($("mFav"))$("mFav").onclick=function(){if(!current)return;favs=favs.includes(current.id)?favs.filter(function(x){return x!==current.id}):favs.concat(current.id);save(NS+"favs",favs);render();syncModalFav()};
function addToCart(p,size,color,qty,note){note=pClean(note,120);
  qty=Math.min(20,Math.max(1,qty|0||1));
  var ex=cart.find(function(i){return i.id===p.id&&i.size===size&&i.color===color&&(i.note||"")===note});
  var before=ex?ex.qty:0;
  if(ex)ex.qty=Math.min(20,ex.qty+qty);else cart.push({id:p.id,size:size,color:color,qty:qty,note:note});
  save(NS+"cart",cart);render();renderCart();
  return (ex?ex.qty:qty)-before;
}
function govIdx(){var i=parseInt($("gov").value,10);return isNaN(i)||i<0||i>=C.shipping.length?0:i}
function totals(){
  var sub=cart.reduce(function(s,i){return s+unitPrice(byId[i.id],i.size,i.color)*i.qty},0), disc=0;
  if(couponCode&&Object.prototype.hasOwnProperty.call(C.coupons,couponCode)){
    var c=C.coupons[couponCode];disc=c.type==="percent"?Math.round(sub*c.value/100):Math.min(c.value,sub);
  }
  var shipOpt0=C.shipping[govIdx()];var ship=cart.length?Math.max(0,shipOpt0.cost+((shipOpt0.pickup||shipOpt0.unknownZone)?0:branchFeeDelta())):0;
  if(C.freeShippingOver>0&&sub-disc>=C.freeShippingOver)ship=0;
  return{sub:sub,disc:disc,ship:ship,grand:Math.max(0,sub-disc+ship)};
}
function renderCart(){
  var box=$("cartItems");box.textContent="";
  if(!cart.length){var e=document.createElement("p");e.className="muted";e.textContent=lab("cartEmpty","السلة فارغة.");box.appendChild(e)}
  cart.forEach(function(i,idx){
    var p=byId[i.id],d=document.createElement("div");d.className="cart-item";
    var img=document.createElement("img");img.src=p.image;img.alt=p.name;img.referrerPolicy="no-referrer";img.onerror=function(){this.onerror=null;this.src=heroP?heroP.image:""};d.appendChild(img);
    var info=document.createElement("div");
    var t=document.createElement("b");t.textContent=p.name;info.appendChild(t);
    var meta=document.createElement("div");meta.className="muted";
    meta.textContent=[i.size,i.color,money(unitPrice(p,i.size,i.color))].filter(Boolean).join(" • ");info.appendChild(meta);
    var q=document.createElement("div");q.className="qty";
    var minus=document.createElement("button");minus.type="button";minus.textContent="−";minus.setAttribute("aria-label","تقليل كمية "+p.name);
    minus.onclick=function(){i.qty--;if(i.qty<1)cart.splice(idx,1);save(NS+"cart",cart);render();renderCart()};
    var n=document.createElement("span");n.textContent=" "+i.qty+" ";
    var plus=document.createElement("button");plus.type="button";plus.textContent="+";plus.setAttribute("aria-label","زيادة كمية "+p.name);
    plus.onclick=function(){i.qty=Math.min(20,i.qty+1);save(NS+"cart",cart);render();renderCart()};
    q.appendChild(minus);q.appendChild(n);q.appendChild(plus);info.appendChild(q);
    var lt=document.createElement("div");lt.className="cart-line-total";lt.textContent=money(unitPrice(p,i.size,i.color)*i.qty);info.appendChild(lt);
    var rm=document.createElement("button");rm.type="button";rm.className="remove-item";rm.textContent=lab("remove","حذف من السلة");
    rm.onclick=function(){cart.splice(idx,1);save(NS+"cart",cart);render();renderCart()};info.appendChild(rm);var noteIn=document.createElement("input");noteIn.className="cart-note";noteIn.maxLength=120;noteIn.value=i.note||"";noteIn.placeholder=(typeof PL!=="undefined"&&PL&&PL.itemNotePlaceholder)||"ملاحظة للصنف ده (اختياري)";noteIn.setAttribute("aria-label","ملاحظة خاصة بـ "+p.name);noteIn.addEventListener("change",function(){i.note=pClean(noteIn.value,120);save(NS+"cart",cart);toast("اتحفظت ملاحظة الصنف")});info.appendChild(noteIn);
    d.appendChild(info);box.appendChild(d);
  });
  var t=totals();
  var sp=$("shipProgress");
  if(sp){if(C.freeShippingOver>0&&cart.length){
      var left=C.freeShippingOver-(t.sub-t.disc);
      sp.hidden=false;
      $("shipMsg").textContent=left>0?("ضيف "+lab("items","منتجات")+" بـ "+money(left)+" كمان ويبقى التوصيل مجاني 🎉"):"مبروك! التوصيل مجاني على طلبك 🎉";
      $("shipFill").style.width=Math.min(100,Math.max(0,(t.sub-t.disc)/C.freeShippingOver*100))+"%";
    }else sp.hidden=true;}
  $("subTotal").textContent=money(t.sub);$("discount").textContent=money(t.disc);
  $("shipping").textContent=C.shipping[govIdx()].unknownZone?"يُؤكد واتساب":(t.ship===0&&cart.length?"مجاني":money(t.ship));
  $("grandTotal").textContent=money(t.grand);if(typeof plusRefreshCheckout==="function")plusRefreshCheckout();
}
$("mAdd").onclick=function(){if(!current||!checkVariants())return;var q=Math.min(20,Math.max(1,parseInt($("mQty").value,10)||1));$("mQty").value=q;
  var added=addToCart(current,$("mSize").value,$("mColor").value,q,$("mNote")?$("mNote").value:"");closeModal();lastFocus=document.activeElement;$("drawer").hidden=false;document.body.style.overflow="hidden";$("drawerClose").focus();
  toast(added?("اتضاف "+(C.mode==="booking"?"للحجز":"للسلة")+" ✓"):"وصلت للحد الأقصى (20) من الصنف ده")};
$("mWa").onclick=function(){if(!current||!checkVariants())return;var q=Math.min(20,Math.max(1,parseInt($("mQty").value,10)||1));$("mQty").value=q;
  var msg=lab("singleTitle","طلب من")+" "+C.shopName+":\n"+current.name+
    ($("mSize").value?"\n"+variantName($("mSize"))+": "+$("mSize").value:"")+
    ($("mColor").value?"\n"+variantName($("mColor"))+": "+$("mColor").value:"")+
    "\n"+lab("qtyLabel","الكمية")+": "+q+($("mNote")&&pClean($("mNote").value,120)?"\nملاحظة الصنف: "+pClean($("mNote").value,120):"")+"\nطريقة الدفع: "+payName(payMethod())+"\nالإجمالي: "+money(unitPrice(current,$("mSize").value,$("mColor").value)*q)+"\n"+lab("reviewNote","⚠️ الأسعار والإجمالي للمراجعة فقط — المحل يؤكد الإجمالي النهائي قبل تأكيد الطلب.");
  openWa(msg);
};
function closeModal(){if($("modal").hidden)return;$("modal").hidden=true;document.body.style.overflow="";if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function closeDrawer(){if($("drawer").hidden)return;$("drawer").hidden=true;document.body.style.overflow="";if(lastFocus&&lastFocus.focus)lastFocus.focus()}
$("modalClose").onclick=closeModal;
$("modal").addEventListener("click",function(e){if(e.target===this)closeModal()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeModal();closeDrawer()}});
function openDrawer(){lastFocus=document.activeElement;renderCart();$("drawer").hidden=false;document.body.style.overflow="hidden";$("drawerClose").focus()}
$("cartBtn").onclick=openDrawer;
if($("orderBarBtn"))$("orderBarBtn").onclick=openDrawer;
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});
}else{document.querySelectorAll(".reveal").forEach(function(el){el.classList.add("in")})}
$("drawerClose").onclick=closeDrawer;
$("favBtn").onclick=function(){favOnly=!favOnly;$("favBtn").setAttribute("aria-pressed",favOnly);render();toast(favOnly?"عرض المفضلة فقط ♥":("عرض كل "+lab("items","المنتجات")));
  document.getElementById("products").scrollIntoView({behavior:"smooth"})};
["category","sort","priceRange"].forEach(function(id){if($(id))$(id).addEventListener("input",render)});
var searchT;if($("search"))$("search").addEventListener("input",function(){clearTimeout(searchT);searchT=setTimeout(render,120)});
if($("clearFilters"))$("clearFilters").onclick=function(){$("search").value="";$("category").value="الكل";if($("priceRange"))$("priceRange").value="all";$("sort").value="featured";favOnly=false;if($("favBtn"))$("favBtn").setAttribute("aria-pressed","false");render()};
if($("clearRecent"))$("clearRecent").onclick=function(){recent=[];save(NS+"recent",recent);renderRecent()};
if($("browseBtn"))$("browseBtn").addEventListener("click",function(){$("category").value="الكل";$("search").value="";if($("priceRange"))$("priceRange").value="all";$("sort").value="featured";favOnly=false;render()});
(function(){var end=+load(NS+"dealEnd",0);if(!end||end<Date.now()){end=Date.now()+48*3600*1000;save(NS+"dealEnd",end)}
 function tick(){var d=Math.max(0,end-Date.now()),h=Math.floor(d/3600000),m=Math.floor(d%3600000/60000),s=Math.floor(d%60000/1000);
  if($("cdH"))$("cdH").textContent=String(h).padStart(2,"0");if($("cdM"))$("cdM").textContent=String(m).padStart(2,"0");if($("cdS"))$("cdS").textContent=String(s).padStart(2,"0")}
 tick();setInterval(tick,1000)})();
if($("toTop")){window.addEventListener("scroll",function(){$("toTop").hidden=window.scrollY<600},{passive:true});$("toTop").onclick=function(){window.scrollTo({top:0,behavior:"smooth"})}}
$("gov").addEventListener("change",renderCart);
var couponFails=0,couponLockUntil=0;
$("applyCoupon").onclick=function(){
  if(Date.now()<couponLockUntil){$("couponMsg").textContent="محاولات كتير — استنى دقيقة وحاول تاني.";return}
  var code=$("coupon").value.trim().toUpperCase().slice(0,30);
  if(!code){$("couponMsg").textContent="اكتب كود الخصم أولًا.";$("coupon").focus();return}
  if(Object.prototype.hasOwnProperty.call(C.coupons,code)){couponCode=code;$("couponMsg").textContent="تم تطبيق الكوبون ✓"}
  else{couponCode=null;if(++couponFails>=5){couponLockUntil=Date.now()+60000;couponFails=0}$("couponMsg").textContent="كود غير صحيح"}
  renderCart();
};
$("coupon").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();$("applyCoupon").click()}});
var checkoutGuard=Date.now();
$("checkout").addEventListener("submit",function(e){
  e.preventDefault();
  var name=cleanText($("cName").value,80),addr=cleanText($("cAddress").value,200),notes=$("cNotes")?cleanText($("cNotes").value,250):"";
  var phone=$("cPhone").value.replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[۰-۹]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹".indexOf(d)}).replace(/[\s\-().]/g,"").replace(/^(?:\+20|0020|20)/,"0");
  if(($("cWebsite")&&$("cWebsite").value)||Date.now()-checkoutGuard<2500){$("formErr").textContent="استنى لحظة وراجع بياناتك ثم أكد الطلب.";return}
  var lastOrder=+load(NS+"lastOrder",0);if(Date.now()-lastOrder<60000){$("formErr").textContent="لسه باعت طلب من شوية — استنى دقيقة قبل طلب جديد عشان ميتكررش.";return}
  if(!cart.length){$("formErr").textContent=lab("cartEmpty","السلة فارغة.");return}
  if(cart.reduce(function(a,i){return a+i.qty},0)>100){$("formErr").textContent="كمية الطلب كبيرة — قلل الكمية أو كلم المحل مباشرة.";return}
  if(name.length<2){$("formErr").textContent="اكتب الاسم الكامل.";$("cName").focus();return}
  if(!/^01[0125]\d{8}$/.test(phone)){$("formErr").textContent="رقم هاتف مصري غير صحيح (11 رقم يبدأ بـ 010/011/012/015).";$("cPhone").focus();return}
  var shipOpt=C.shipping[govIdx()];
  if(!shipOpt.pickup&&addr.length<5){$("formErr").textContent="اكتب العنوان بالتفصيل.";$("cAddress").focus();return}
  var whenTxt="";
  if($("cWhen")&&$("cWhen").value){
    var when=new Date($("cWhen").value);
    if(isNaN(when.getTime())||when.getTime()<Date.now()-60000){$("formErr").textContent="اختار ميعاد حجز في المستقبل.";$("cWhen").focus();return}
    whenTxt=when.toLocaleString("ar-EG",{weekday:"long",day:"numeric",month:"long",hour:"numeric",minute:"2-digit"});
  }
  var t=totals();var plusErr=plusValidate(t,shipOpt);if(plusErr){$("formErr").textContent=plusErr;return}
  $("formErr").textContent="";
  var orderId=(C.mode==="booking"?"BKG-":"ORD-")+(100000+(window.crypto&&crypto.getRandomValues?crypto.getRandomValues(new Uint32Array(1))[0]%900000:Math.floor(Math.random()*900000)));
  var lines=[lab("orderTitle","طلب جديد من")+" "+C.shopName,(C.mode==="booking"?"رقم الحجز: ":"رقم الطلب: ")+orderId,"الاسم: "+name,"الهاتف: "+phone,lab("placeLabel","المنطقة/المكان")+": "+shipOpt.name,"العنوان: "+(addr||lab("pickupAddress","استلام من المحل — بدون عنوان توصيل"))];
  if(whenTxt)lines.push("الميعاد المفضل: "+whenTxt+" (الميعاد النهائي يُؤكد واتساب)");
  plusExtraLines(shipOpt).forEach(function(l){lines.push(l)});lines.push("—");
  cart.forEach(function(i){var p=byId[i.id];
    lines.push("• "+p.name+([i.size,i.color].filter(Boolean).length?" ("+[i.size,i.color].filter(Boolean).join("، ")+")":"")+" × "+i.qty+" = "+money(unitPrice(p,i.size,i.color)*i.qty));if(i.note)lines.push("   ↳ ملاحظة الصنف: "+i.note)});
  lines.push("—","المجموع الفرعي: "+money(t.sub));
  if(t.disc)lines.push("الخصم ("+couponCode+"): −"+money(t.disc));
  if(notes)lines.push("ملاحظات: "+notes);
  lines.push(lab("feeLabel","التوصيل/الرسوم")+": "+(shipOpt.unknownZone?"تُؤكد واتساب":(t.ship?money(t.ship):"مجاني"))+(shipOpt.time?" ("+shipOpt.time+")":""),"الإجمالي: "+money(t.grand),"طريقة الدفع: "+payName(payMethod())+(payDetail(payMethod())?" — "+payDetail(payMethod()):""),lab("reviewNote","⚠️ الأسعار والإجمالي للمراجعة فقط — المحل يؤكد الإجمالي النهائي قبل تأكيد الطلب."));
  save(NS+"lastOrder",Date.now());var w=openWa(lines.join("\n"));
  if(w){plusRecordOrder({id:orderId,ts:Date.now(),name:name,phone:phone,address:addr,branch:PL.branches[branchIdx()].name,expected:expectedInfo(shipOpt),grand:t.grand,sub:t.sub,disc:t.disc,ship:t.ship,pay:payName(payMethod()),statusLabel:isDemoWa?"اتجهز للإرسال (نسخة تجريبية — مفيش طلب اتبعت)":"أُرسل واتساب — في انتظار تأكيد المحل",items:cart.map(function(i){var p=byId[i.id];return{id:i.id,name:p.name,size:i.size,color:i.color,qty:i.qty,unit:unitPrice(p,i.size,i.color),note:i.note||""}})});toast(isDemoWa?"دي نسخة تجريبية — مفيش طلب اتبعت":"اتفتح واتساب — ابعت الرسالة هناك عشان الطلب يوصل، وسلتك محفوظة لو رجعت")}
  else{$("formErr").textContent="المتصفح حظر نافذة واتساب — اسمح بالنوافذ المنبثقة وحاول تاني. سلتك محفوظة."}
});
if($("ctaClose"))$("ctaClose").addEventListener("click",function(e){e.preventDefault();e.stopPropagation();var c=$("order-cta");if(c)c.remove();document.body.classList.add("cta-hidden")});
if($("announceClose"))$("announceClose").addEventListener("click",function(e){e.preventDefault();var a=$("demoAnnounce");if(a)a.remove()});

/* ===== ركن العميل: ميزات محلية ثابتة (بدون سيرفر) — تصميم ونصوص أصلية للقالب =====
   البيانات (الملف/العناوين/الطلبات/الشكاوى/التقييم) في localStorage على جهاز العميل فقط.
   الحالة والوقت المتوقع يدويان من المحل، ولا يوجد تتبع لحظي أو إشعارات تلقائية. */
var PL=(C.plus&&typeof C.plus==="object")?C.plus:{};
PL.minOrder=num(PL.minOrder,0,1000000);PL.prepMinutes=num(PL.prepMinutes,0,1440);
PL.hours=(PL.hours&&typeof PL.hours==="object")?PL.hours:{open:"09:00",close:"23:00"};
PL.branches=(Array.isArray(PL.branches)&&PL.branches.length?PL.branches:[{name:"الفرع الرئيسي",whatsapp:C.whatsapp}]).slice(0,10).map(function(b){var w=String(b.whatsapp||"").replace(/\D/g,"");return{name:String(b.name||"فرع").slice(0,60),area:String(b.area||"").slice(0,80),whatsapp:/^20\d{10}$/.test(w)?w:C.whatsapp,feeDelta:num(b.feeDelta,0,100000),etaDeltaMinutes:num(b.etaDeltaMinutes,0,1440),etaDeltaDays:num(b.etaDeltaDays,0,30),hours:(b.hours&&b.hours.open&&b.hours.close)?{open:String(b.hours.open).slice(0,5),close:String(b.hours.close).slice(0,5)}:null}});
PL.stages=(Array.isArray(PL.stages)&&PL.stages.length===4?PL.stages:["وصل الطلب","بيتجهز","في الطريق","تم الاستلام"]).map(function(s){return String(s).slice(0,60)});
PL.access=(PL.access&&typeof PL.access==="object")?PL.access:{};
function pClean(v,n){return String(v||"").replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069<>*_~`]+/g," ").replace(/\s+/g," ").trim().slice(0,n)}
function h(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function pBtn(text,cls,fn){var b=h("button","px-btn "+(cls||""),text);b.type="button";b.onclick=fn;return b}
function refCode(prefix){var n=window.crypto&&crypto.getRandomValues?crypto.getRandomValues(new Uint32Array(1))[0]%900000:Math.floor(Math.random()*900000);return prefix+"-"+(100000+n)}
function fmtDate(ts){try{return new Date(ts).toLocaleString("ar-EG",{timeZone:"Africa/Cairo",weekday:"long",day:"numeric",month:"long",hour:"numeric",minute:"2-digit"})}catch(e){return new Date(ts).toLocaleString("ar-EG")}}
var profile=load(NS+"profile",null);if(!profile||typeof profile!=="object")profile=null;
var myOrders=(Array.isArray(load(NS+"myOrders",[]))?load(NS+"myOrders",[]):[]).filter(function(o){return o&&typeof o==="object"&&o.id}).slice(0,20);
var myComplaints=(Array.isArray(load(NS+"myComplaints",[]))?load(NS+"myComplaints",[]):[]).slice(0,20);
var myRatings=(Array.isArray(load(NS+"myRatings",[]))?load(NS+"myRatings",[]):[]).slice(0,20);
function branchIdx(){if(typeof PL==="undefined"||!PL||!PL.branches)return 0;var s=$("branchSel");var i=s?parseInt(s.value,10):(profile?profile.branchIdx:0);return isNaN(i)||i<0||i>=PL.branches.length?0:i}
function branchWa(){if(typeof PL==="undefined"||!PL||!PL.branches)return C.whatsapp;return PL.branches[branchIdx()].whatsapp}
function cairoMinutes(){try{var parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Africa/Cairo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());var hh=0,mm=0;parts.forEach(function(p){if(p.type==="hour")hh=+p.value;if(p.type==="minute")mm=+p.value});return hh*60+mm}catch(e){var d=new Date();return d.getHours()*60+d.getMinutes()}}
function parseHM(s){var m=/^(\d{1,2}):(\d{2})$/.exec(String(s||""));return m?Math.min(1439,(+m[1])*60+(+m[2])):null}
function openState(){var hrs=(typeof branchHours==="function")?branchHours():PL.hours;var o=parseHM(hrs.open),c=parseHM(hrs.close);if(o==null||c==null||o===c)return{open:true,label:"مواعيد العمل تُؤكد واتساب"};
 var now=cairoMinutes(),isOpen=c>o?(now>=o&&now<c):(now>=o||now<c);
 return{open:isOpen,openTxt:hrs.open,closeTxt:hrs.close,
  label:isOpen?("مفتوح دلوقتي — بيقفل "+hrs.close):("مقفول دلوقتي — بيفتح "+hrs.open)}}
function expectedInfo(shipOpt){
 if(shipOpt&&shipOpt.unknownZone)return"الوقت المتوقع والرسوم هيأكدهم المحل على واتساب لأن منطقتك مش في قائمة التوصيل.";
 if(C.mode==="booking")return"الميعاد المفضل اللي هتختاره هو الأساس، والصالون بيأكده واتساب قبل الحجز.";
 if(shipOpt&&((shipOpt.etaDays||0)+branchEtaDays())>0){var d=new Date(Date.now()+((shipOpt.etaDays||0)+branchEtaDays())*86400000);
  return"الوصول المتوقع تقريبًا: "+d.toLocaleDateString("ar-EG",{timeZone:"Africa/Cairo",weekday:"long",day:"numeric",month:"long"})+" — والمحل بيأكد الميعاد النهائي واتساب."}
 var mins=PL.prepMinutes+((shipOpt&&shipOpt.etaMinutes)||0)+branchEtaMinutes();
 if(!mins)return"الوقت المتوقع بيأكده المحل على واتساب بعد استلام الطلب.";
 var at=new Date(Date.now()+mins*60000);
 var clock;try{clock=at.toLocaleTimeString("ar-EG",{timeZone:"Africa/Cairo",hour:"numeric",minute:"2-digit"})}catch(e){clock=at.toLocaleTimeString("ar-EG")}
 return"المتوقع حوالي "+mins+" دقيقة بعد تأكيد المحل (تقريبًا الساعة "+clock+") — تقدير للعرض، والمحل بيأكد الميعاد النهائي واتساب."}
function plusValidate(t,shipOpt){
 var st=openState();if(!st.open)return"المحل "+st.label+" — تقدر تتصفح وتجهز سلتك، وابعت الطلب لما يفتح أو كلّم المحل واتساب.";
 if(PL.minOrder>0&&(t.sub-t.disc)<PL.minOrder)return"الحد الأدنى للطلب "+money(PL.minOrder)+" — ناقصك "+money(PL.minOrder-(t.sub-t.disc))+" عشان تكمل الطلب.";
 var cut=PL.cutoff||{},toClose=minutesToClose();var isPickup=!!(shipOpt&&shipOpt.pickup);var limit=isPickup?num(cut.pickupMinutes,0,1440):num(cut.deliveryMinutes,0,1440);if(limit>0&&toClose<=limit)return isPickup?"قربنا نقفل — الاستلام من الفرع وقف قبل القفل بـ "+limit+" دقيقة. كلّم المحل واتساب أو اطلب بكرة من "+branchHours().open+".":"التوصيل وقف النهارده قبل القفل بـ "+limit+" دقيقة عشان الطلب يوصلك في ميعاده — اختر الاستلام من الفرع لو متاح، أو كلّم المحل واتساب، أو اطلب بكرة من "+branchHours().open+".";
 return""}
function plusExtraLines(shipOpt){return["الفرع: "+PL.branches[branchIdx()].name,"الوقت المتوقع: "+expectedInfo(shipOpt)]}
function saveProfileFromForm(name,phone,addr,shipOpt){
 var chk=$("saveMe");if(chk&&!chk.checked)return;
 var label=pClean($("addrLabel")?$("addrLabel").value:"",30)||"عنواني";
 var addrs=profile&&Array.isArray(profile.addresses)?profile.addresses:[];
 if(addr){addrs=addrs.filter(function(a){return a.address!==addr});addrs.unshift({label:label,address:addr,govIdx:govIdx()});addrs=addrs.slice(0,5)}
 profile={name:name,phone:phone,addresses:addrs,govIdx:govIdx(),branchIdx:branchIdx()};
 save(NS+"profile",profile)}
function plusRecordOrder(rec){
 myOrders.unshift(rec);myOrders=myOrders.slice(0,20);save(NS+"myOrders",myOrders);
 saveProfileFromForm(rec.name,rec.phone,rec.address,rec.shipOpt);renderHub();refreshSavedUi()}
function statusLink(orderId,stage,eta){
 var u=new URL(location.href);u.search="";u.hash="";
 u.searchParams.set("oid",orderId);u.searchParams.set("st",String(stage));
 if(eta)u.searchParams.set("eta",eta.slice(0,80));return u.toString()}
function copyText(txt,okMsg){
 function done(){toast(okMsg||"اتنسخ الرابط ✓")}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,function(){window.prompt("انسخ الرابط:",txt)})}
 else window.prompt("انسخ الرابط:",txt)}
function reorder(order){
 var items=[],skipped=0;
 (order.items||[]).forEach(function(i){var p=byId[i.id];
  if(!p||(p.sizes.length&&!p.sizes.includes(i.size))||(p.colors.length&&!p.colors.includes(i.color))){skipped++;return}
  items.push({id:i.id,size:i.size||"",color:i.color||"",qty:Math.min(20,Math.max(1,i.qty|0||1)),note:pClean(i.note,120)})});
 if(!items.length){toast("الأصناف دي مش متاحة بنفس الاختيارات دلوقتي — اختار من القائمة.");return}
 if(cart.length&&!window.confirm("سلة التسوق الحالية هتتبدل بطلبك السابق. أكمل؟"))return;
 cart=items;save(NS+"cart",cart);render();renderCart();showDrawer();
 toast(skipped?("اتجهز طلبك السابق، وفيه "+skipped+" صنف مش متاح اتشال — راجع السلة قبل التأكيد."):"اتجهز طلبك السابق في السلة — راجعه وأكّد بنفس بياناتك المحفوظة.")}

function showDrawer(){renderCart();$("drawer").hidden=false;document.body.style.overflow="hidden";var c=$("drawerClose");if(c)c.focus()}
var hubRefs={};
function orderSummary(o){
 return (o.items||[]).map(function(i){return i.name+" × "+i.qty}).join("، ")}
function fillOrderSelect(sel,allowNone){
 if(!sel)return;var cur=sel.value;sel.textContent="";
 if(allowNone){var o0=h("option",null,"من غير رقم طلب محدد");o0.value="";sel.appendChild(o0)}
 myOrders.forEach(function(o){var op=h("option",null,o.id+" — "+fmtDate(o.ts));op.value=o.id;sel.appendChild(op)});
 if(cur)sel.value=cur}
function renderHub(){
 if(!hubRefs.last)return;
 var st=openState();
 hubRefs.status.textContent=(st.open?"🟢 ":"🔴 ")+st.label+" • مواعيد الفرع (تجريبية): "+branchHours().open+" – "+branchHours().close+
  (PL.minOrder>0?" • الحد الأدنى للطلب: "+money(PL.minOrder):" • من غير حد أدنى للطلب")+
  " • الفرع المختار: "+PL.branches[branchIdx()].name;
 hubRefs.last.textContent="";
 if(myOrders.length){var o=myOrders[0];
  var card=h("div","px-last");
  card.appendChild(h("b",null,(C.mode==="booking"?"آخر حجز عندنا: ":"آخر طلب عندنا: ")+o.id));
  card.appendChild(h("p","px-muted",fmtDate(o.ts)+" • "+(o.branch||"")+" • "+o.statusLabel));
  card.appendChild(h("p",null,orderSummary(o)));
  card.appendChild(h("p",null,"الإجمالي وقت الطلب: "+money(o.grand||0)+(o.expected?" • "+o.expected:"")));
  var row=h("div","px-row");
  row.appendChild(pBtn("↻ "+(PL.reorderLabel||"كرّر الطلب ده"),"px-primary",function(){reorder(o)}));
  row.appendChild(pBtn("انسخ رابط حالة الطلب","",function(){copyText(statusLink(o.id,0,o.expected||""),"اتنسخ رابط حالة "+o.id+" ✓")}));
  card.appendChild(row);hubRefs.last.appendChild(card);
 }else{
  hubRefs.last.appendChild(h("p","px-muted","لسه مفيش طلبات محفوظة على الجهاز ده. أول ما تبعت طلب، هتلاقيه هنا وتقدر تكرره بضغطة واحدة وتراجع بياناتك بسرعة."));
 }
 hubRefs.orders.textContent="";
 if(!myOrders.length)hubRefs.orders.appendChild(h("p","px-muted","مفيش طلبات محفوظة بعد على الجهاز ده."));
 myOrders.forEach(function(o){
  var d=h("div","px-order");
  d.appendChild(h("b",null,o.id+" — "+money(o.grand||0)));
  d.appendChild(h("p","px-muted",fmtDate(o.ts)+" • "+o.statusLabel+" • "+(o.branch||"")));
  d.appendChild(h("p",null,orderSummary(o)));
  var row=h("div","px-row");
  row.appendChild(pBtn("↻ كرّر الطلب","px-primary",function(){reorder(o)}));
  row.appendChild(pBtn("رابط الحالة","",function(){copyText(statusLink(o.id,0,o.expected||""),"اتنسخ رابط حالة "+o.id+" ✓")}));
  d.appendChild(row);hubRefs.orders.appendChild(d)});
 hubRefs.profileBox.textContent="";
 if(profile){
  hubRefs.profileBox.appendChild(h("p",null,"الاسم المحفوظ: "+profile.name+" • الهاتف: "+profile.phone));
  (profile.addresses||[]).forEach(function(a){hubRefs.profileBox.appendChild(h("p","px-muted","📍 "+a.label+": "+a.address))});
  hubRefs.profileBox.appendChild(h("p","px-muted","البيانات دي على جهازك بس ومش بتتبعت لأي مكان غير رسالة واتساب الطلب نفسه."));
 }else hubRefs.profileBox.appendChild(h("p","px-muted","مفيش بيانات محفوظة. عند إتمام أول طلب تقدر تفعّل حفظ اسمك وهاتفك وعنوانك على الجهاز ده."));
 hubRefs.complaints.textContent="";
 if(myComplaints.length){hubRefs.complaints.appendChild(h("b",null,"رسائلك السابقة (محفوظة على جهازك):"));
  myComplaints.forEach(function(c){hubRefs.complaints.appendChild(h("p","px-muted",c.ref+" • "+c.type+" • "+fmtDate(c.ts)+(c.orderId?" • طلب "+c.orderId:"")))})}
 fillOrderSelect(hubRefs.complaintOrder,true);fillOrderSelect(hubRefs.ratingOrder,true);
 if(hubRefs.statusOrder&&myOrders.length&&!hubRefs.statusOrder.value)hubRefs.statusOrder.value=myOrders[0].id;
}
function togglePanel(id,btn){
 ["orders","profile","complaint","rating","owner"].forEach(function(k){
  var p=hubRefs["panel_"+k];if(p)p.hidden=(k!==id||!p.hidden)});
 document.querySelectorAll(".px-action").forEach(function(b){b.setAttribute("aria-expanded",b===btn&&!hubRefs["panel_"+id].hidden?"true":"false")})}
function buildHub(){
 var main=$("products");if(!main||$("customerHub"))return;
 var sec=h("section","container px-hub");sec.id="customerHub";sec.setAttribute("aria-label","ركن العميل");
 var box=h("div","px-box");
 var head=h("div","px-head");
 head.appendChild(h("h2",null,"ركن العميل"));
 head.appendChild(h("p","px-muted",PL.hubNote||"طلباتك وبياناتك محفوظة على جهازك بس."));
 box.appendChild(head);
 hubRefs.status=h("p","px-status");hubRefs.status.setAttribute("role","status");box.appendChild(hubRefs.status);
 hubRefs.last=h("div");box.appendChild(hubRefs.last);
 var actions=h("div","px-actions");
 [["orders","🧾 طلباتي السابقة"],["profile","👤 بياناتي وعناويني"],["complaint","✉️ ملاحظة أو شكوى"],["rating","🙂 قيّم تجربتك"],["owner","🔗 روابط الحالة والدخول"]].forEach(function(pair){
  var b=pBtn(pair[1],"px-action",function(){togglePanel(pair[0],b)});b.setAttribute("aria-expanded","false");actions.appendChild(b)});
 box.appendChild(actions);
 function panel(key){var p=h("div","px-panel");p.hidden=true;hubRefs["panel_"+key]=p;box.appendChild(p);return p}
 var pOrders=panel("orders");hubRefs.orders=h("div");pOrders.appendChild(hubRefs.orders);
 pOrders.appendChild(pBtn("امسح سجل الطلبات من الجهاز","px-danger",function(){
  if(!window.confirm("هيتمسح سجل الطلبات المحفوظ على الجهاز ده بس. أكمل؟"))return;
  myOrders=[];save(NS+"myOrders",myOrders);renderHub();toast("اتمسح سجل الطلبات من الجهاز")}));
 var pProfile=panel("profile");hubRefs.profileBox=h("div");pProfile.appendChild(hubRefs.profileBox);
 var prow=h("div","px-row");
 prow.appendChild(pBtn("عدّل بياناتي عند إتمام الطلب","",function(){showDrawer();var n=$("cName");if(n)n.focus()}));
 prow.appendChild(pBtn("امسح بياناتي المحفوظة","px-danger",function(){
  if(!window.confirm("هتتمسح بياناتك وعناوينك المحفوظة على الجهاز ده. أكمل؟"))return;
  profile=null;try{localStorage.removeItem(NS+"profile")}catch(e){}
  ["cName","cPhone","cAddress"].forEach(function(id){if($(id))$(id).value=""});
  renderHub();refreshSavedUi();toast("اتمسحت بياناتك المحفوظة من الجهاز")}));
 pProfile.appendChild(prow);
 var pComplaint=panel("complaint");
 pComplaint.appendChild(h("p","px-muted","ابعت ملاحظتك أو شكواك واتساب برقم مرجعي تقدر ترجع له. الرد والمتابعة من المحل نفسه على واتساب."));
 var cType=h("select","px-input");cType.setAttribute("aria-label","نوع الرسالة");
 ["مشكلة في طلب","استفسار","اقتراح لتحسين الخدمة"].forEach(function(t){var o=h("option",null,t);o.value=t;cType.appendChild(o)});
 hubRefs.complaintOrder=h("select","px-input");hubRefs.complaintOrder.setAttribute("aria-label","رقم الطلب المرتبط");
 var cMsg=h("textarea","px-input");cMsg.rows=3;cMsg.maxLength=500;cMsg.placeholder="اكتب التفاصيل هنا…";cMsg.setAttribute("aria-label","تفاصيل الرسالة");
 var cErr=h("p","px-err");cErr.setAttribute("role","alert");
 pComplaint.appendChild(cType);pComplaint.appendChild(hubRefs.complaintOrder);pComplaint.appendChild(cMsg);pComplaint.appendChild(cErr);
 pComplaint.appendChild(pBtn("ابعت واتساب برقم مرجعي","px-primary",function(){
  var msg=pClean(cMsg.value,500);
  if(msg.length<5){cErr.textContent="اكتب تفاصيل الرسالة الأول (5 حروف على الأقل).";cMsg.focus();return}
  cErr.textContent="";var ref=refCode("MSG");
  var rec={ref:ref,type:cType.value,orderId:hubRefs.complaintOrder.value||"",ts:Date.now()};
  myComplaints.unshift(rec);myComplaints=myComplaints.slice(0,20);save(NS+"myComplaints",myComplaints);
  var lines=["رسالة من عميل — "+C.shopName,"الرقم المرجعي: "+ref,"النوع: "+rec.type];
  if(rec.orderId)lines.push("رقم الطلب: "+rec.orderId);
  if(profile)lines.push("الاسم: "+profile.name,"الهاتف: "+profile.phone);
  lines.push("التفاصيل: "+msg);
  openWa(lines.join("\n"));cMsg.value="";renderHub();
  toast(isDemoWa?"اتحفظ الرقم المرجعي "+ref+" — واتساب تجريبي ومفيش رسالة اتبعتت":"اتفتح واتساب — ابعت الرسالة هناك، ورقمك المرجعي "+ref)}));
 hubRefs.complaints=h("div");pComplaint.appendChild(hubRefs.complaints);
 var pRating=panel("rating");
 pRating.appendChild(h("p","px-muted","اختار وش يعبّر عن تجربتك، وتقييمك هيتبعت للمحل واتساب. مفيش تقييم بيتنشر تلقائيًا على الموقع."));
 hubRefs.ratingOrder=h("select","px-input");hubRefs.ratingOrder.setAttribute("aria-label","الطلب اللي بتقيّمه");
 pRating.appendChild(hubRefs.ratingOrder);
 var faces=h("div","px-faces");var chosen=null;
 [["😍","رائع جدًا",5],["🙂","مبسوط",4],["😐","تمام",3],["🙁","محتاج تحسين",2],["😞","مش راضي",1]].forEach(function(f){
  var b=pBtn(f[0]+" "+f[1],"px-face",function(){chosen={label:f[1],score:f[2]};
   faces.querySelectorAll(".px-face").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b?"true":"false")})});
  b.setAttribute("aria-pressed","false");faces.appendChild(b)});
 pRating.appendChild(faces);
 var rMsg=h("textarea","px-input");rMsg.rows=2;rMsg.maxLength=300;rMsg.placeholder="تعليق اختياري…";rMsg.setAttribute("aria-label","تعليق التقييم");
 var rErr=h("p","px-err");rErr.setAttribute("role","alert");
 pRating.appendChild(rMsg);pRating.appendChild(rErr);
 pRating.appendChild(pBtn("ابعت التقييم واتساب","px-primary",function(){
  if(!chosen){rErr.textContent="اختار وش التقييم الأول.";return}
  rErr.textContent="";
  var rec={score:chosen.score,label:chosen.label,orderId:hubRefs.ratingOrder.value||"",ts:Date.now()};
  myRatings.unshift(rec);myRatings=myRatings.slice(0,20);save(NS+"myRatings",myRatings);
  var lines=["تقييم تجربة — "+C.shopName,"التقييم: "+chosen.label+" ("+chosen.score+" من 5)"];
  if(rec.orderId)lines.push("رقم الطلب: "+rec.orderId);
  var cm=pClean(rMsg.value,300);if(cm)lines.push("تعليق: "+cm);
  openWa(lines.join("\n"));rMsg.value="";
  toast(isDemoWa?"اتحفظ تقييمك على الجهاز — واتساب تجريبي ومفيش حاجة اتبعتت":"اتفتح واتساب — ابعت تقييمك هناك، شكرًا ليك")}));
 var pOwner=panel("owner");
 pOwner.appendChild(h("b",null,"رابط حالة طلب (المحل بيبعته يدويًا)"));
 pOwner.appendChild(h("p","px-muted","اختار رقم الطلب ومرحلته الحالية وانسخ الرابط وابعه للعميل واتساب. الرابط بيعرض المرحلة اللي اخترتها وقت إنشائه بس — مش تتبع لحظي، وكل مرحلة جديدة محتاجة رابط جديد. الرابط فيه رقم الطلب والمرحلة فقط، من غير اسم أو هاتف أو عنوان."));
 hubRefs.statusOrder=h("input","px-input");hubRefs.statusOrder.placeholder="رقم الطلب — مثال ORD-123456";hubRefs.statusOrder.maxLength=24;hubRefs.statusOrder.setAttribute("aria-label","رقم الطلب لرابط الحالة");
 var stSel=h("select","px-input");stSel.setAttribute("aria-label","مرحلة الطلب");
 PL.stages.forEach(function(s,i){var o=h("option",null,s);o.value=i;stSel.appendChild(o)});
 var etaIn=h("input","px-input");etaIn.placeholder="وقت متوقع اختياري — مثال: اليوم 8 مساءً";etaIn.maxLength=80;etaIn.setAttribute("aria-label","الوقت المتوقع في رابط الحالة");
 pOwner.appendChild(hubRefs.statusOrder);pOwner.appendChild(stSel);pOwner.appendChild(etaIn);
 var orow=h("div","px-row");
 function makeStatusLink(){var oid=pClean(hubRefs.statusOrder.value,24).replace(/[^A-Za-z0-9-]/g,"");
  if(oid.length<3){toast("اكتب رقم طلب صحيح الأول.");hubRefs.statusOrder.focus();return null}
  return statusLink(oid,+stSel.value,pClean(etaIn.value,80))}
 orow.appendChild(pBtn("انسخ رابط الحالة","px-primary",function(){var u=makeStatusLink();if(u)copyText(u,"اتنسخ رابط الحالة ✓ ابعه للعميل واتساب")}));
 orow.appendChild(pBtn("شارك الرابط واتساب","",function(){var u=makeStatusLink();if(!u)return;
  window.open("https://api.whatsapp.com/send?text="+encodeURIComponent("حالة طلبك "+pClean(hubRefs.statusOrder.value,24)+": "+u),"_blank","noopener")}));
 pOwner.appendChild(orow);
 pOwner.appendChild(h("b",null,"كود دخول اختياري للمتجر"));
 var acc=PL.access;
 pOwner.appendChild(h("p","px-muted","القفل ده "+(acc.enabled?"مفعّل":"مقفول في النسخة التجريبية")+"، وكود العرض التجريبي: "+(acc.code||"DEMO-1234")+" (بيتغير عند التركيب). صاحب المحل يقدر يفعّله من الإعدادات ويغيّر الكود في أي وقت، وساعتها الروابط القديمة بتقف. دي حماية واجهة بس: الكود موجود في كود الموقع، فهي مش أمان حقيقي ومش بديل عن حسابات أو سيرفر."));
 var expSel=h("select","px-input");expSel.setAttribute("aria-label","مدة صلاحية رابط الدخول");
 [["24","رابط دخول صالح 24 ساعة"],["72","رابط دخول صالح 3 أيام"],["168","رابط دخول صالح أسبوع"]].forEach(function(x){var o=h("option",null,x[1]);o.value=x[0];expSel.appendChild(o)});
 pOwner.appendChild(expSel);
 pOwner.appendChild(pBtn("انسخ رابط دخول مؤقت","",function(){
  var u=new URL(location.href);u.search="";u.hash="";
  u.searchParams.set(acc.param||"k",acc.code||"DEMO-1234");
  u.searchParams.set("exp",String(Math.floor(Date.now()/1000)+(+expSel.value)*3600));
  copyText(u.toString(),"اتنسخ رابط الدخول المؤقت ✓")}));
 sec.appendChild(box);main.parentNode.insertBefore(sec,main);
 renderHub();
}

function plusRefreshCheckout(){
 var info=$("plusInfo");if(!info)return;
 var st=openState(),t=totals(),shipOpt=C.shipping[govIdx()];
 var lines=[(st.open?"🟢 ":"🔴 ")+st.label+" ("+branchHours().open+" – "+branchHours().close+")",
  "الفرع: "+PL.branches[branchIdx()].name+(PL.branches[branchIdx()].area?" — "+PL.branches[branchIdx()].area:""),
  expectedInfo(shipOpt)];
 if(PL.minOrder>0)lines.push(cart.length&&((t.sub-t.disc)>=PL.minOrder)?("الحد الأدنى للطلب "+money(PL.minOrder)+" — اتحقق ✓"):("الحد الأدنى للطلب: "+money(PL.minOrder)+(cart.length?" — ناقصك "+money(PL.minOrder-(t.sub-t.disc)):"")));
 info.textContent="";lines.forEach(function(l){info.appendChild(h("p",null,l))});
 if(typeof hubRefs!=="undefined"&&hubRefs&&hubRefs.status)renderHubStatusOnly();if(typeof updateStepper==="function")updateStepper()}
function renderHubStatusOnly(){
 var st=openState();
 hubRefs.status.textContent=(st.open?"🟢 ":"🔴 ")+st.label+" • مواعيد الفرع (تجريبية): "+branchHours().open+" – "+branchHours().close+
  (PL.minOrder>0?" • الحد الأدنى للطلب: "+money(PL.minOrder):" • من غير حد أدنى للطلب")+
  " • الفرع المختار: "+PL.branches[branchIdx()].name}
function refreshSavedUi(){
 var banner=$("savedBanner"),sel=$("addrSel");
 if(sel){sel.textContent="";var o0=h("option",null,"اختار عنوان محفوظ (اختياري)");o0.value="";sel.appendChild(o0);
  if(profile)(profile.addresses||[]).forEach(function(a,i){var o=h("option",null,"📍 "+a.label+" — "+a.address);o.value=i;sel.appendChild(o)})}
 if(banner){
  if(profile){banner.hidden=false;banner.textContent="";
   banner.appendChild(h("b",null,"لقينا بياناتك محفوظة على الجهاز ده"));
   banner.appendChild(h("p",null,profile.name+" • "+profile.phone+((profile.addresses&&profile.addresses[0])?" • "+profile.addresses[0].label+": "+profile.addresses[0].address:"")));
   banner.appendChild(h("p","px-muted","دي بياناتك ولسه صح؟ كمّل بيها على طول، أو عدّلها في الخانات تحت، أو امسحها من ركن العميل."));
   var row=h("div","px-row");
   row.appendChild(pBtn("أيوه، كمّل ببياناتي","px-primary",function(){banner.hidden=true;toast("تمام — بياناتك جاهزة في خانات الطلب")}));
   row.appendChild(pBtn("هعدّلها","",function(){banner.hidden=true;var n=$("cName");if(n){n.focus();n.select()}}));
   banner.appendChild(row);
  }else banner.hidden=true}}
function buildDrawerExtras(){
 var form=$("checkout");if(!form||$("branchSel"))return;
 var branchLabel=h("label","px-field","الفرع اللي هيستلم طلبك");
 var sel=h("select","px-input");sel.id="branchSel";sel.setAttribute("aria-label","اختيار الفرع");
 PL.branches.forEach(function(b,i){var o=h("option",null,branchOptionLabel(b));o.value=i;sel.appendChild(o)});
 if(profile&&profile.branchIdx!=null)sel.value=Math.min(PL.branches.length-1,Math.max(0,profile.branchIdx|0));
 sel.addEventListener("change",function(){syncBranchSelects("branchSel");toast("طلبك هيروح لواتساب "+PL.branches[branchIdx()].name)});
 branchLabel.appendChild(sel);
 var info=h("div","px-info");info.id="plusInfo";info.setAttribute("aria-live","polite");
 form.parentNode.insertBefore(branchLabel,form);form.parentNode.insertBefore(info,form);
 var banner=h("div","px-saved");banner.id="savedBanner";banner.hidden=true;
 form.insertBefore(banner,form.firstChild);
 var addrSel=h("select","px-input");addrSel.id="addrSel";addrSel.setAttribute("aria-label","عنوان محفوظ");
 addrSel.addEventListener("change",function(){
  if(!profile||addrSel.value==="")return;var a=(profile.addresses||[])[+addrSel.value];if(!a)return;
  if($("cAddress"))$("cAddress").value=a.address;
  if(a.govIdx!=null&&$("gov")){$("gov").value=a.govIdx;renderCart()}
  if($("addrLabel"))$("addrLabel").value=a.label;toast("اتحط عنوان «"+a.label+"» في الطلب")});
 var nameEl=$("cName");
 form.insertBefore(addrSel,nameEl);
 var lbl=h("input","px-input");lbl.id="addrLabel";lbl.maxLength=30;lbl.placeholder="اسم العنوان للحفظ: البيت / الشغل (اختياري)";lbl.setAttribute("aria-label","اسم العنوان المحفوظ");
 var addrEl=$("cAddress");if(addrEl&&addrEl.nextSibling)form.insertBefore(lbl,addrEl.nextSibling);else form.appendChild(lbl);
 var saveWrap=h("label","px-check");
 var chk=h("input");chk.type="checkbox";chk.id="saveMe";chk.checked=true;
 saveWrap.appendChild(chk);saveWrap.appendChild(h("span",null,"احفظ اسمي وهاتفي وعنواني على الجهاز ده للطلب الجاي (مش بيتبعتوا لأي سيرفر)"));
 var err=$("formErr");if(err)form.insertBefore(saveWrap,err);else form.appendChild(saveWrap);
 if(profile){
  if($("cName")&&!$("cName").value)$("cName").value=profile.name||"";
  if($("cPhone")&&!$("cPhone").value)$("cPhone").value=profile.phone||"";
  if(profile.govIdx!=null&&$("gov"))$("gov").value=Math.min(C.shipping.length-1,Math.max(0,profile.govIdx|0));
  if(profile.addresses&&profile.addresses[0]){
   if($("cAddress")&&!$("cAddress").value)$("cAddress").value=profile.addresses[0].address;
   lbl.value=profile.addresses[0].label||""}}
 refreshSavedUi();
 var gov=$("gov");if(gov)gov.addEventListener("change",plusRefreshCheckout);
 plusRefreshCheckout();
}
function buildModalNote(){
 var card=document.querySelector(".modal-card");if(!card||$("mNote"))return;
 var label=h("label",null,"ملاحظة للصنف ده (اختياري)");
 var inp=h("input","px-input");inp.id="mNote";inp.maxLength=120;
 inp.placeholder=PL.itemNotePlaceholder||"ملاحظة خاصة بالصنف ده…";
 inp.setAttribute("aria-label","ملاحظة خاصة بالصنف");
 label.appendChild(inp);
 var row=card.querySelector(".row");if(row)card.insertBefore(label,row);else card.appendChild(label)}
function buildStatusBanner(){
 var q;try{q=new URLSearchParams(location.search)}catch(e){return}
 var oid=pClean(q.get("oid"),24).replace(/[^A-Za-z0-9-]/g,"");
 if(oid.length<3)return;
 var stage=Math.min(3,Math.max(0,parseInt(q.get("st"),10)||0));
 var eta=pClean(q.get("eta"),80);
 var main=$("products");if(!main)return;
 var sec=h("section","container px-hub");sec.setAttribute("aria-label","حالة الطلب");
 var box=h("div","px-box px-statusview");
 box.appendChild(h("h2",null,"حالة طلبك "+oid));
 box.appendChild(h("p","px-muted","دي آخر مرحلة المحل بعتها لك في الرابط ده — مش تتبع لحظي، ولو عايز تحديث كلّم المحل واتساب."));
 if(eta)box.appendChild(h("p",null,"الوقت المتوقع: "+eta));
 var tl=h("ol","px-timeline");
 PL.stages.forEach(function(s,i){var li=h("li",i<stage?"done":i===stage?"now":"",s);if(i===stage)li.setAttribute("aria-current","step");tl.appendChild(li)});
 box.appendChild(tl);
 var row=h("div","px-row");
 row.appendChild(pBtn("اسأل المحل عن طلبي واتساب","px-primary",function(){openWa("سلام، عايز أستفسر عن حالة طلبي رقم "+oid)}));
 row.appendChild(pBtn("إخفاء الحالة","",function(){sec.remove();
  try{var u=new URL(location.href);u.searchParams.delete("oid");u.searchParams.delete("st");u.searchParams.delete("eta");history.replaceState(null,"",u.toString())}catch(e){}}));
 box.appendChild(row);sec.appendChild(box);
 main.parentNode.insertBefore(sec,$("customerHub")||main)}
function buildAccessGate(){
 var acc=PL.access;if(!acc||!acc.code)return;
 var q;try{q=new URLSearchParams(location.search)}catch(e){q=null}
 var param=acc.param||"k",given=q?q.get(param):null;
 var exp=q?parseInt(q.get("exp"),10):0;
 var linkOk=given===acc.code&&(!exp||exp>Math.floor(Date.now()/1000));
 var sessOk=false;
 try{var s=JSON.parse(sessionStorage.getItem(NS+"access")||"null");
  sessOk=!!(s&&s.code===acc.code&&(!s.exp||s.exp>Math.floor(Date.now()/1000)))}catch(e){}
 if(!acc.enabled)return;
 if(linkOk||sessOk){
  try{sessionStorage.setItem(NS+"access",JSON.stringify({code:acc.code,exp:exp||0}))}catch(e){}
  return}
 var over=h("div","px-gate");over.setAttribute("role","dialog");over.setAttribute("aria-modal","true");over.setAttribute("aria-label","كود دخول المتجر");
 var card=h("div","px-gate-card");
 card.appendChild(h("h2",null,"المتجر ده بكود دخول"));
 card.appendChild(h("p","px-muted","اكتب الكود اللي المحل بعته لك، أو افتح رابط الدخول اللي وصلك منه. لو الرابط انتهى، اطلب رابط جديد من المحل."));
 var inp=h("input","px-input");inp.type="password";inp.autocomplete="off";inp.placeholder="كود الدخول";inp.setAttribute("aria-label","كود الدخول");
 var err=h("p","px-err");err.setAttribute("role","alert");
 card.appendChild(inp);card.appendChild(err);
 card.appendChild(pBtn("ادخل المتجر","px-primary px-wide",function(){
  var lockUntil=0,fails=0;
  try{lockUntil=+sessionStorage.getItem(NS+"accessLock")||0;fails=+sessionStorage.getItem(NS+"accessFails")||0}catch(e){}
  if(Date.now()<lockUntil){err.textContent="محاولات كتير — استنى دقيقة وحاول تاني.";return}
  if(inp.value.trim()===acc.code){
   try{sessionStorage.setItem(NS+"access",JSON.stringify({code:acc.code,exp:0}));sessionStorage.removeItem(NS+"accessFails")}catch(e){}
   over.remove();document.body.style.overflow="";toast("أهلًا بيك في المتجر")}
  else{fails++;try{sessionStorage.setItem(NS+"accessFails",String(fails));
    if(fails>=5){sessionStorage.setItem(NS+"accessLock",String(Date.now()+60000));sessionStorage.setItem(NS+"accessFails","0")}}catch(e){}
   err.textContent="الكود مش صحيح — راجعه وحاول تاني.";inp.focus()}}));
 inp.addEventListener("keydown",function(e){if(e.key==="Enter")card.querySelector(".px-btn").click()});
 over.appendChild(card);document.body.appendChild(over);document.body.style.overflow="hidden";inp.focus()}
buildHub();buildDrawerExtras();buildModalNote();buildStatusBanner();buildAccessGate();
setInterval(function(){plusRefreshCheckout()},60000);


/* ===== طبقة تجربة واتساب والموبايل: فرع أولًا، خطوات، مراجعة، روابط عميقة =====
   دي صفحة ويب بتتفتح من رابط في المحادثة وبترجع الطلب واتساب — مش متجر داخل واتساب نفسه. */
function branchHours(){var b=PL.branches[branchIdx()];return (b&&b.hours&&b.hours.open)?b.hours:PL.hours}
function branchFeeDelta(){if(typeof PL==="undefined"||!PL||!PL.branches)return 0;return num(PL.branches[branchIdx()].feeDelta,0,100000)}
function branchEtaMinutes(){if(typeof PL==="undefined"||!PL||!PL.branches)return 0;return num(PL.branches[branchIdx()].etaDeltaMinutes,0,1440)}
function branchEtaDays(){if(typeof PL==="undefined"||!PL||!PL.branches)return 0;return num(PL.branches[branchIdx()].etaDeltaDays,0,30)}
function branchOptionLabel(b){
 var st=openStateFor(b.hours||PL.hours);
 var fee=b.feeDelta?(" • رسوم إضافية "+money(b.feeDelta)):"";
 var eta=b.etaDeltaMinutes?(" • وقت أطول بحوالي "+b.etaDeltaMinutes+" دقيقة"):(b.etaDeltaDays?(" • يوم إضافي تقريبًا"):"");
 return b.name+(b.area?" — "+b.area:"")+fee+eta+" • "+(st.open?"مفتوح":"مقفول")+" "+(b.hours?b.hours.open+"–"+b.hours.close:"")}
function openStateFor(hours){
 var o=parseHM(hours.open),c=parseHM(hours.close);if(o==null||c==null||o===c)return{open:true};
 var now=cairoMinutes();return{open:c>o?(now>=o&&now<c):(now>=o||now<c)}}
function minutesToClose(){
 var hrs=branchHours(),o=parseHM(hrs.open),c=parseHM(hrs.close);if(o==null||c==null)return 9999;
 var now=cairoMinutes();
 if(c>o)return now<c?c-now:9999;
 return now>=o?(1440-now)+c:(now<c?c-now:9999)}
function syncBranchSelects(fromId){
 var idx=branchIdx();
 ["branchSel","hubBranchSel"].forEach(function(id){var s=$(id);if(s&&id!==fromId)s.value=idx});
 renderCart();if(typeof updateStepper==="function")updateStepper()}
function updateStepper(){
 var box=$("pxStepper");if(!box)return;
 var step=!cart.length?2:((profile||($("cName")&&$("cName").value.length>1&&$("cPhone")&&$("cPhone").value.length>9))?4:3);
 box.querySelectorAll("li").forEach(function(li,i){
  li.className=i+1<step?"done":i+1===step?"now":"";
  if(i+1===step)li.setAttribute("aria-current","step");else li.removeAttribute("aria-current")});
 var hint=$("firstAddHint");if(hint)hint.hidden=!(cart.length&&!profile);
 var zone=$("zoneInfo");
 if(zone){var g=C.shipping[govIdx()];
  zone.textContent=g.unknownZone?"منطقتك مش في القائمة؟ كمّل عادي — المحل هيأكد رسوم التوصيل والوقت على واتساب قبل التنفيذ.":
   ("المنطقة المختارة: "+g.name+" • الرسوم: "+(g.cost?money(g.cost+branchFeeDelta()):"بدون رسوم")+(g.time?" • الوقت: "+g.time:""))}
 renderReview()}
function renderReview(){
 var box=$("pxReview");if(!box)return;
 var t=totals(),g=C.shipping[govIdx()];
 var phone=$("cPhone")?pClean($("cPhone").value,20):"";
 box.textContent="";
 box.appendChild(h("b",null,"راجع طلبك قبل الإرسال"));
 var lines=[
  "الأصناف: "+cart.reduce(function(s,i){return s+i.qty},0)+" • المجموع الفرعي: "+money(t.sub)+(t.disc?" • خصم: −"+money(t.disc):""),
  "الفرع: "+PL.branches[branchIdx()].name+" • "+g.name+" • "+(g.unknownZone?"الرسوم تُؤكد واتساب":("الرسوم: "+(t.ship?money(t.ship):"مجاني"))),
  expectedInfo(g),
  "الهاتف: "+(phone||"لسه ما اتكتبش")+" • الدفع: "+payName(payMethod()),
  "الإجمالي للمراجعة: "+money(t.grand)+(g.unknownZone?" + رسوم توصيل تُؤكد واتساب":"")];
 lines.forEach(function(l){box.appendChild(h("p","px-muted",l))});
 var row=h("div","px-row");
 row.appendChild(pBtn("تعديل الأصناف","",function(){var c=$("cartItems");if(c)c.scrollIntoView({behavior:"smooth"})}));
 row.appendChild(pBtn("تغيير الهاتف","",function(){var e=$("cPhone");if(e){e.focus();e.select()}}));
 row.appendChild(pBtn("تعديل العنوان","",function(){var e=$("cAddress");if(e){e.focus();e.select()}}));
 row.appendChild(pBtn("الفرع والمنطقة","",function(){var e=$("branchSel");if(e)e.focus()}));
 row.appendChild(pBtn("طريقة الدفع","",function(){var e=document.querySelector('input[name="pay"]:checked');if(e)e.focus()}));
 box.appendChild(row)}
function markRequired(){
 [["mSize",current?current.sizes:[]],["mColor",current?current.colors:[]]].forEach(function(pair){
  var sel=$(pair[0]);if(!sel)return;var req=(pair[1]||[]).length>1;
  sel.setAttribute("aria-required",req?"true":"false");
  var lab=sel.closest?sel.closest("label"):null;
  if(lab&&lab.childNodes[0]){var base=lab.childNodes[0].textContent.replace(/\s*\*\s*مطلوب\s*$/,"").trim();
   lab.childNodes[0].textContent=base+(req?" * مطلوب":"")+" "}})}

function buildPlus2(){
 /* كشف متصفح واتساب الداخلي وتخفيف الواجهة فيه */
 if(/WhatsApp/i.test(navigator.userAgent||"")){
  document.documentElement.classList.add("in-whatsapp");
  var wf=$("waFloat");if(wf)wf.textContent="↩ ارجع لمحادثة واتساب"}
 /* الفرع أولًا في ركن العميل */
 var hubBox=document.querySelector("#customerHub .px-box");
 if(hubBox&&!$("hubBranchSel")){
  var wrap=h("div","px-branchfirst");
  wrap.appendChild(h("b",null,"ابدأ باختيار الفرع — الرسوم والوقت والمواعيد بتتغير حسب الفرع"));
  var sel=h("select","px-input");sel.id="hubBranchSel";sel.setAttribute("aria-label","اختيار الفرع أولًا");
  PL.branches.forEach(function(b,i){var o=h("option",null,branchOptionLabel(b));o.value=i;sel.appendChild(o)});
  sel.value=branchIdx();
  sel.addEventListener("change",function(){var d=$("branchSel");if(d)d.value=sel.value;syncBranchSelects("hubBranchSel");
   toast("اخترت "+PL.branches[branchIdx()].name+" — طلبك هيروح لواتساب الفرع ده")});
  wrap.appendChild(sel);
  var back=pBtn("↩ ارجع لمحادثة واتساب","",function(){openWa("")});
  wrap.appendChild(back);
  var statusEl=hubBox.querySelector(".px-status");
  hubBox.insertBefore(wrap,statusEl||hubBox.children[1]||null)}
 /* بانر طلب مفتوح */
 if(myOrders.length&&!$("openOrderBanner")){
  var o=myOrders[0];
  if(Date.now()-o.ts<86400000){
   var sec=h("section","container px-hub");sec.id="openOrderBanner";sec.setAttribute("aria-label","طلبك المفتوح");
   var box=h("div","px-box px-openorder");
   box.appendChild(h("h2",null,"عندك طلب مفتوح: "+o.id));
   box.appendChild(h("p",null,o.statusLabel+(o.expected?" • "+o.expected:"")));
   var tl=h("ol","px-timeline");
   PL.stages.forEach(function(s,i){var li=h("li",i===0?"now":"",s);if(i===0)li.setAttribute("aria-current","step");tl.appendChild(li)});
   box.appendChild(tl);
   box.appendChild(h("p","px-muted","المرحلة دي آخر حاجة محفوظة على جهازك — التحديث الحقيقي بييجي من المحل على واتساب، أو من رابط حالة يبعته لك."));
   var row=h("div","px-row");
   row.appendChild(pBtn("كلّم المحل عن الطلب ده","px-primary",function(){openWa("سلام، عايز أستفسر عن طلبي رقم "+o.id)}));
   row.appendChild(pBtn("انسخ رابط حالة الطلب","",function(){copyText(statusLink(o.id,0,o.expected||""),"اتنسخ رابط حالة "+o.id+" ✓")}));
   row.appendChild(pBtn("↻ "+(PL.reorderLabel||"كرّر الطلب"),"",function(){reorder(o)}));
   box.appendChild(row);sec.appendChild(box);
   var hub=$("customerHub");if(hub&&hub.parentNode)hub.parentNode.insertBefore(sec,hub)}}
 /* خطوات إتمام الطلب + تلميح التصفح أولًا + منطقة + مراجعة + دفع قريبًا */
 var drawer=$("drawer"),form=$("checkout");
 if(drawer&&form&&!$("pxStepper")){
  var steps=h("ol","px-stepper");steps.id="pxStepper";steps.setAttribute("aria-label","خطوات إتمام الطلب");
  ["الفرع والمنطقة","الأصناف","بياناتك","المراجعة والدفع"].forEach(function(s,i){
   steps.appendChild(h("li","",(i+1)+". "+s))});
  var title=drawer.querySelector("h3");
  if(title&&title.nextSibling)drawer.insertBefore(steps,title.nextSibling);else drawer.insertBefore(steps,drawer.firstChild);
  var hint=h("p","px-info","تصفح واختار براحتك الأول — اسمك وهاتفك وعنوانك بيتلزموا بس عند إتمام الطلب، وبيتحفظوا على جهازك لو فعّلت الحفظ.");
  hint.id="firstAddHint";hint.hidden=true;
  form.parentNode.insertBefore(hint,form);
  var gov=$("gov");
  if(gov&&!$("zoneInfo")){
   var zi=h("p","px-muted");zi.id="zoneInfo";zi.setAttribute("aria-live","polite");
   var govLabel=gov.closest?gov.closest("label"):null;
   if(govLabel&&govLabel.nextSibling)govLabel.parentNode.insertBefore(zi,govLabel.nextSibling);
   gov.addEventListener("change",updateStepper)}
  var addrLabel=$("addrLabel");
  if(addrLabel&&!$("addrChips")){
   var chips=h("div","px-chips");chips.id="addrChips";
   chips.appendChild(h("span","px-muted","اسم العنوان: "));
   ["البيت","الشغل","عند أهلي","أخرى"].forEach(function(l){
    chips.appendChild(pBtn(l,"px-chip",function(){addrLabel.value=l;
     chips.querySelectorAll(".px-chip").forEach(function(c){c.classList.toggle("on",c.textContent===l)})}))});
   addrLabel.parentNode.insertBefore(chips,addrLabel)}
  var review=h("div","px-review");review.id="pxReview";
  form.parentNode.insertBefore(review,form);
  var payRadios=form.querySelectorAll('input[name="pay"]');
  if(payRadios.length&&!form.querySelector('input[name="pay"][value="wallet-soon"]')){
   var lastLabel=payRadios[payRadios.length-1].closest("label");
   [["wallet-soon","👛 محفظة إلكترونية — قريبًا (غير متاحة حاليًا)"],
    ["online-soon","💳 دفع أونلاين بالكارت — قريبًا (غير متاح حاليًا)"]].forEach(function(x){
    var lab=h("label","px-paysoon");
    var r=h("input");r.type="radio";r.name="pay";r.value=x[0];r.disabled=true;
    r.setAttribute("aria-disabled","true");
    lab.appendChild(r);lab.appendChild(h("span",null,x[1]));
    if(lastLabel&&lastLabel.nextSibling)lastLabel.parentNode.insertBefore(lab,lastLabel.nextSibling);
    else if(lastLabel)lastLabel.parentNode.appendChild(lab);
    lastLabel=lab})}
  ["cName","cPhone","cAddress"].forEach(function(id){var e=$(id);
   if(e)e.addEventListener("input",updateStepper)});
  form.querySelectorAll('input[name="pay"]').forEach(function(r){r.addEventListener("change",renderReview)});
 }
 /* عدّاد كمية في العرض السريع + رابط عميق للصنف */
 var qty=$("mQty");
 if(qty&&!$("qtyMinus")){
  var qwrap=h("span","px-qty");
  var minus=pBtn("−","px-qtybtn",function(){qty.value=Math.max(1,(parseInt(qty.value,10)||1)-1);updateModalTotal()});
  minus.id="qtyMinus";minus.setAttribute("aria-label","تقليل الكمية");
  var plus=pBtn("+","px-qtybtn",function(){qty.value=Math.min(20,(parseInt(qty.value,10)||1)+1);updateModalTotal()});
  plus.setAttribute("aria-label","زيادة الكمية");
  qty.parentNode.insertBefore(qwrap,qty);qwrap.appendChild(minus);qwrap.appendChild(qty);qwrap.appendChild(plus)}
 var modalCard=document.querySelector(".modal-card");
 if(modalCard&&!$("copyItemLink")){
  var cl=pBtn("🔗 انسخ رابط الصنف ده","px-wide",function(){
   if(!current)return;var u=new URL(location.href);u.search="";u.hash="";
   u.searchParams.set("item",String(current.id));u.searchParams.set("branch",String(branchIdx()));
   copyText(u.toString(),"اتنسخ رابط الصنف ✓ ابعه واتساب ويفتح على نفس الصنف")});
  cl.id="copyItemLink";modalCard.appendChild(cl)}
 updateStepper();
 /* رابط عميق: صنف/فرع/منطقة/ركن العميل */
 try{
  var q=new URLSearchParams(location.search);
  var bq=parseInt(q.get("branch"),10);
  if(!isNaN(bq)&&bq>=0&&bq<PL.branches.length){
   if($("branchSel"))$("branchSel").value=bq;
   if($("hubBranchSel"))$("hubBranchSel").value=bq;syncBranchSelects("")}
  var zq=parseInt(q.get("zone"),10);
  if(!isNaN(zq)&&zq>=0&&zq<C.shipping.length&&$("gov")){$("gov").value=zq;renderCart()}
  var itemId=parseInt(q.get("item"),10);
  if(byId[itemId]){openModal(byId[itemId]);markRequired();
   toast("فتحنا لك الصنف من الرابط — اختر المطلوب وضيفه للسلة")}
  if(q.get("hub")==="orders"){var hubEl=$("customerHub");
   if(hubEl){hubEl.scrollIntoView({behavior:"smooth"});
    var act=document.querySelector(".px-action");if(act)act.click()}}
 }catch(e){}
}
buildPlus2();

render();renderCart();renderRecent();
})();
