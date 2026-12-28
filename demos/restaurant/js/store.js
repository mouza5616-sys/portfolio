(function(){
"use strict";
if(window.top!==window.self){try{window.top.location.replace(window.self.location.href)}catch(e){document.addEventListener("DOMContentLoaded",function(){document.body.textContent="لحمايتك، افتح المتجر مباشرة بدل إطار خارجي."})}}
var C=window.STORE_CONFIG||{}, $=function(id){return document.getElementById(id)};
var L=C.labels||{};
function lab(k,def){return String(L[k]||def).slice(0,300)}
var byId={};
function safeImg(u){u=String(u||"");return /^https:\/\/images\.unsplash\.com\//.test(u)||/^[a-z0-9._\/-]+\.(?:png|jpe?g|webp|svg)$/i.test(u)?u:""}
function num(v,min,max){v=Number(v);return isFinite(v)?Math.min(max,Math.max(min,v)):min}
function cleanText(v,n){return String(v||"").replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069*_~`]+/g," ").replace(/\s+/g," ").trim().slice(0,n)}
C.shopName=String(C.shopName||"متجر").slice(0,80);C.tagline=String(C.tagline||"").slice(0,200);C.currency=String(C.currency||"جنيه").slice(0,20);
C.whatsapp=String(C.whatsapp||"").replace(/\D/g,"");if(!/^20\d{10}$/.test(C.whatsapp))C.whatsapp="201000000000";
C.products=(Array.isArray(C.products)?C.products:[]).filter(function(p){return p&&Number.isInteger(p.id)}).slice(0,500);
C.products.forEach(function(p){p.price=num(p.price,0,10000000);p.oldPrice=num(p.oldPrice,0,10000000);p.image=safeImg(p.image);p.name=String(p.name||"").slice(0,120);p.category=String(p.category||"").slice(0,60);p.description=String(p.description||"").slice(0,300);p.sizes=(Array.isArray(p.sizes)?p.sizes:[]).map(function(v){return String(v).slice(0,60)}).slice(0,20);p.colors=(Array.isArray(p.colors)?p.colors:[]).map(function(v){return String(v).slice(0,60)}).slice(0,20);byId[p.id]=p});
C.shipping=(Array.isArray(C.shipping)&&C.shipping.length?C.shipping:[{name:"التوصيل",cost:0}]).slice(0,50).map(function(g){return{name:String(g.name||"").slice(0,60),cost:num(g.cost,0,100000),time:String(g.time||"").slice(0,60),pickup:!!g.pickup}});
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
function openWa(text){if(isDemoWa){demoWaNotice();return true}return window.open("https://wa.me/"+C.whatsapp+(text?"?text="+encodeURIComponent(text):""),"_blank","noopener")}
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
  .map(function(i){return{id:i.id,size:i.size||"",color:i.color||"",qty:Math.min(20,Math.max(1,i.qty|0||1))}});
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
    var prEl=document.createElement("p");prEl.className="price";prEl.textContent=money(p.price);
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
function fillSelect(sel,vals){sel.textContent="";sel.classList.remove("need-choice");sel.removeAttribute("aria-invalid");
  if(!vals||!vals.length){var o=document.createElement("option");o.value="";o.textContent="—";sel.appendChild(o);return}
  if(vals.length>1){var ph=document.createElement("option");ph.value="";ph.textContent="— اختر أولًا —";sel.appendChild(ph)}
  vals.forEach(function(v){var o=document.createElement("option");o.value=v;o.textContent=v;sel.appendChild(o)})}
function variantName(sel){var l=sel.closest?sel.closest("label"):null;var n=l&&l.childNodes[0]?l.childNodes[0].textContent.trim():"";return n||"الاختيار"}
function checkVariants(){if(!current)return false;var bad=[];
  [["mSize",current.sizes],["mColor",current.colors]].forEach(function(pair){var sel=$(pair[0]),vals=pair[1]||[];
    if(vals.length>1&&!sel.value){sel.classList.add("need-choice");sel.setAttribute("aria-invalid","true");bad.push(sel)}
    else{sel.classList.remove("need-choice");sel.removeAttribute("aria-invalid")}});
  if(bad.length){toast("اختر "+bad.map(variantName).join(" و")+" أولًا");bad[0].focus();return false}
  return true}
["mSize","mColor"].forEach(function(id){if($(id))$(id).addEventListener("change",function(){this.classList.remove("need-choice");this.removeAttribute("aria-invalid")})});
function quickAdd(p){
  if((p.sizes||[]).length>1||(p.colors||[]).length>1){openModal(p);checkVariants();return}
  var added=addToCart(p,(p.sizes||[])[0]||"",(p.colors||[])[0]||"",1);
  toast(added?("اتضاف "+(C.mode==="booking"?"للحجز":"للسلة")+" ✓ "+p.name):"وصلت للحد الأقصى (20) من الصنف ده");
}
function renderRecent(){var sec=$("recent"),g=$("recentGrid");if(!sec||!g)return;var items=recent.map(function(id){return byId[id]}).filter(Boolean);sec.hidden=!items.length;g.textContent="";
 items.forEach(function(p){var card=document.createElement("article");card.className="card";
  var th=document.createElement("div");th.className="thumb";var im=document.createElement("img");im.src=p.image;im.alt=p.name;im.loading="lazy";im.referrerPolicy="no-referrer";im.onerror=function(){this.onerror=null;this.src=heroP?heroP.image:""};th.appendChild(im);card.appendChild(th);
  var bd=document.createElement("div");bd.className="body";var h=document.createElement("h3");h.textContent=p.name;bd.appendChild(h);
  var pr=document.createElement("p");pr.className="price";pr.textContent=money(p.price);bd.appendChild(pr);
  var row=document.createElement("div");row.className="row";
  var v=document.createElement("button");v.type="button";v.className="btn primary";v.textContent="عرض سريع";v.onclick=function(){openModal(p)};
  var a=document.createElement("button");a.type="button";a.className="btn primary add-btn";a.textContent="+";a.setAttribute("aria-label",(C.mode==="booking"?"أضف للحجز: ":"أضف للسلة: ")+p.name);
  a.onclick=function(){quickAdd(p)};
  row.appendChild(v);row.appendChild(a);bd.appendChild(row);card.appendChild(bd);g.appendChild(card)})}
function syncModalFav(){if(current&&$("mFav")){$("mFav").className="fav"+(favs.includes(current.id)?" on":"");$("mFav").setAttribute("aria-pressed",favs.includes(current.id))}}
function openModal(p){lastFocus=document.activeElement;current=p;recent=[p.id].concat(recent.filter(function(id){return id!==p.id})).slice(0,8);save(NS+"recent",recent);renderRecent();
  $("mImg").onerror=function(){this.onerror=null;this.src=heroP?heroP.image:""};$("mImg").src=p.image;$("mImg").alt=p.name;$("mName").textContent=p.name;
  $("mPrice").textContent=money(p.price);if($("mDesc"))$("mDesc").textContent=p.description||"";if($("mMat"))$("mMat").textContent=p.category?"القسم: "+p.category:"";
  fillSelect($("mSize"),p.sizes);fillSelect($("mColor"),p.colors);$("mQty").value=1;updateModalTotal();syncModalFav();
  $("modal").hidden=false;document.body.style.overflow="hidden";$("modalClose").focus()}
function updateModalTotal(){if(!current||!$("mTotal"))return;var q=Math.min(20,Math.max(1,parseInt($("mQty").value,10)||1));$("mTotal").textContent="الإجمالي للكمية دي: "+money(current.price*q)}
if($("mQty"))$("mQty").addEventListener("input",updateModalTotal);
if($("mFav"))$("mFav").onclick=function(){if(!current)return;favs=favs.includes(current.id)?favs.filter(function(x){return x!==current.id}):favs.concat(current.id);save(NS+"favs",favs);render();syncModalFav()};
function addToCart(p,size,color,qty){
  qty=Math.min(20,Math.max(1,qty|0||1));
  var ex=cart.find(function(i){return i.id===p.id&&i.size===size&&i.color===color});
  var before=ex?ex.qty:0;
  if(ex)ex.qty=Math.min(20,ex.qty+qty);else cart.push({id:p.id,size:size,color:color,qty:qty});
  save(NS+"cart",cart);render();renderCart();
  return (ex?ex.qty:qty)-before;
}
function govIdx(){var i=parseInt($("gov").value,10);return isNaN(i)||i<0||i>=C.shipping.length?0:i}
function totals(){
  var sub=cart.reduce(function(s,i){return s+byId[i.id].price*i.qty},0), disc=0;
  if(couponCode&&Object.prototype.hasOwnProperty.call(C.coupons,couponCode)){
    var c=C.coupons[couponCode];disc=c.type==="percent"?Math.round(sub*c.value/100):Math.min(c.value,sub);
  }
  var ship=cart.length?C.shipping[govIdx()].cost:0;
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
    meta.textContent=[i.size,i.color,money(p.price)].filter(Boolean).join(" • ");info.appendChild(meta);
    var q=document.createElement("div");q.className="qty";
    var minus=document.createElement("button");minus.type="button";minus.textContent="−";minus.setAttribute("aria-label","تقليل كمية "+p.name);
    minus.onclick=function(){i.qty--;if(i.qty<1)cart.splice(idx,1);save(NS+"cart",cart);render();renderCart()};
    var n=document.createElement("span");n.textContent=" "+i.qty+" ";
    var plus=document.createElement("button");plus.type="button";plus.textContent="+";plus.setAttribute("aria-label","زيادة كمية "+p.name);
    plus.onclick=function(){i.qty=Math.min(20,i.qty+1);save(NS+"cart",cart);render();renderCart()};
    q.appendChild(minus);q.appendChild(n);q.appendChild(plus);info.appendChild(q);
    var lt=document.createElement("div");lt.className="cart-line-total";lt.textContent=money(p.price*i.qty);info.appendChild(lt);
    var rm=document.createElement("button");rm.type="button";rm.className="remove-item";rm.textContent=lab("remove","حذف من السلة");
    rm.onclick=function(){cart.splice(idx,1);save(NS+"cart",cart);render();renderCart()};info.appendChild(rm);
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
  $("shipping").textContent=t.ship===0&&cart.length?"مجاني":money(t.ship);
  $("grandTotal").textContent=money(t.grand);
}
$("mAdd").onclick=function(){if(!current||!checkVariants())return;var q=Math.min(20,Math.max(1,parseInt($("mQty").value,10)||1));$("mQty").value=q;
  var added=addToCart(current,$("mSize").value,$("mColor").value,q);closeModal();lastFocus=document.activeElement;$("drawer").hidden=false;document.body.style.overflow="hidden";$("drawerClose").focus();
  toast(added?("اتضاف "+(C.mode==="booking"?"للحجز":"للسلة")+" ✓"):"وصلت للحد الأقصى (20) من الصنف ده")};
$("mWa").onclick=function(){if(!current||!checkVariants())return;var q=Math.min(20,Math.max(1,parseInt($("mQty").value,10)||1));$("mQty").value=q;
  var msg=lab("singleTitle","طلب من")+" "+C.shopName+":\n"+current.name+
    ($("mSize").value?"\n"+variantName($("mSize"))+": "+$("mSize").value:"")+
    ($("mColor").value?"\n"+variantName($("mColor"))+": "+$("mColor").value:"")+
    "\n"+lab("qtyLabel","الكمية")+": "+q+"\nطريقة الدفع: "+payName(payMethod())+"\nالإجمالي: "+money(current.price*q)+"\n"+lab("reviewNote","⚠️ الأسعار والإجمالي للمراجعة فقط — المحل يؤكد الإجمالي النهائي قبل تأكيد الطلب.");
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
  $("formErr").textContent="";
  var t=totals();
  var orderId=(C.mode==="booking"?"BKG-":"ORD-")+(100000+(window.crypto&&crypto.getRandomValues?crypto.getRandomValues(new Uint32Array(1))[0]%900000:Math.floor(Math.random()*900000)));
  var lines=[lab("orderTitle","طلب جديد من")+" "+C.shopName,(C.mode==="booking"?"رقم الحجز: ":"رقم الطلب: ")+orderId,"الاسم: "+name,"الهاتف: "+phone,lab("placeLabel","المنطقة/المكان")+": "+shipOpt.name,"العنوان: "+(addr||lab("pickupAddress","استلام من المحل — بدون عنوان توصيل"))];
  if(whenTxt)lines.push("الميعاد المفضل: "+whenTxt+" (الميعاد النهائي يُؤكد واتساب)");
  lines.push("—");
  cart.forEach(function(i){var p=byId[i.id];
    lines.push("• "+p.name+([i.size,i.color].filter(Boolean).length?" ("+[i.size,i.color].filter(Boolean).join("، ")+")":"")+" × "+i.qty+" = "+money(p.price*i.qty))});
  lines.push("—","المجموع الفرعي: "+money(t.sub));
  if(t.disc)lines.push("الخصم ("+couponCode+"): −"+money(t.disc));
  if(notes)lines.push("ملاحظات: "+notes);
  lines.push(lab("feeLabel","التوصيل/الرسوم")+": "+(t.ship?money(t.ship):"مجاني")+(shipOpt.time?" ("+shipOpt.time+")":""),"الإجمالي: "+money(t.grand),"طريقة الدفع: "+payName(payMethod())+(payDetail(payMethod())?" — "+payDetail(payMethod()):""),lab("reviewNote","⚠️ الأسعار والإجمالي للمراجعة فقط — المحل يؤكد الإجمالي النهائي قبل تأكيد الطلب."));
  save(NS+"lastOrder",Date.now());var w=openWa(lines.join("\n"));
  if(w){toast(isDemoWa?"دي نسخة تجريبية — مفيش طلب اتبعت":"اتفتح واتساب — ابعت الرسالة هناك عشان الطلب يوصل، وسلتك محفوظة لو رجعت")}
  else{$("formErr").textContent="المتصفح حظر نافذة واتساب — اسمح بالنوافذ المنبثقة وحاول تاني. سلتك محفوظة."}
});
if($("ctaClose"))$("ctaClose").addEventListener("click",function(e){e.preventDefault();e.stopPropagation();var c=$("order-cta");if(c)c.remove();document.body.classList.add("cta-hidden")});
if($("announceClose"))$("announceClose").addEventListener("click",function(e){e.preventDefault();var a=$("demoAnnounce");if(a)a.remove()});
render();renderCart();renderRecent();
})();
