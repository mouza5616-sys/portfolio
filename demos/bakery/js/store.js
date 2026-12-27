(function(){
"use strict";
var C=window.STORE_CONFIG, $=function(id){return document.getElementById(id)};
var byId={}; C.products.forEach(function(p){byId[p.id]=p});
document.documentElement.style.setProperty("--primary",C.colors.primary);
document.documentElement.style.setProperty("--accent",C.colors.accent);
document.documentElement.style.setProperty("--bg",C.colors.background);
document.title=C.shopName+" | "+C.tagline;
$("shopName").textContent=C.shopName; $("footerName").textContent=C.shopName;
$("heroTitle").textContent="أهلًا بك في "+C.shopName; $("heroTagline").textContent=C.tagline;
$("waFloat").href="https://wa.me/"+C.whatsapp;

function norm(s){return String(s||"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").toLowerCase()}
function money(n){return n.toLocaleString("ar-EG")+" "+C.currency}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

// Cart: only id/size/color/qty stored; prices always read from config.
var cart=load("tpl_cart",[]).filter(function(i){return byId[i.id]}).slice(0,50)
  .map(function(i){return{id:i.id,size:String(i.size||"").slice(0,40),color:String(i.color||"").slice(0,40),qty:Math.min(99,Math.max(1,i.qty|0||1))}});
var favs=load("tpl_favs",[]).filter(function(id){return byId[id]});
var couponCode=null, current=null;

var cats=["الكل"].concat(Array.from(new Set(C.products.map(function(p){return p.category}))));
cats.forEach(function(c){var o=document.createElement("option");o.value=c;o.textContent=c;$("category").appendChild(o)});
C.shipping.forEach(function(g,i){var o=document.createElement("option");o.value=i;o.textContent=g.name+" — "+money(g.cost);$("gov").appendChild(o)});

function render(){
  var q=norm($("search").value), cat=$("category").value, sort=$("sort").value;
  var list=C.products.filter(function(p){return (cat==="الكل"||p.category===cat)&&(!q||norm(p.name+" "+p.category).includes(q))});
  if(sort==="price-asc")list.sort(function(a,b){return a.price-b.price});
  if(sort==="price-desc")list.sort(function(a,b){return b.price-a.price});
  if(sort==="discount")list.sort(function(a,b){return (b.oldPrice-b.price)-(a.oldPrice-a.price)});
  if(sort==="featured")list.sort(function(a,b){return (b.featured?1:0)-(a.featured?1:0)});
  var grid=$("grid"); grid.textContent="";
  list.forEach(function(p){
    var card=document.createElement("article");card.className="card";
    var img=document.createElement("img");img.src=p.image;img.alt=p.name;img.loading="lazy";card.appendChild(img);
    var body=document.createElement("div");body.className="body";
    if(p.featured){var b=document.createElement("span");b.className="badge";b.textContent="مميز";body.appendChild(b)}
    var h=document.createElement("h3");h.textContent=p.name;body.appendChild(h);
    var pr=document.createElement("p");pr.className="price";pr.textContent=money(p.price);
    if(p.oldPrice>p.price){var o=document.createElement("span");o.className="old";o.textContent=money(p.oldPrice);pr.appendChild(o)}
    body.appendChild(pr);
    var row=document.createElement("div");row.className="row";
    var view=document.createElement("button");view.className="btn primary";view.textContent="عرض سريع";
    view.onclick=function(){openModal(p)};
    var fav=document.createElement("button");fav.className="fav"+(favs.includes(p.id)?" on":"");fav.textContent="♥";
    fav.setAttribute("aria-label","المفضلة: "+p.name);fav.setAttribute("aria-pressed",favs.includes(p.id));
    fav.onclick=function(){favs=favs.includes(p.id)?favs.filter(function(x){return x!==p.id}):favs.concat(p.id);save("tpl_favs",favs);render()};
    row.appendChild(view);row.appendChild(fav);body.appendChild(row);card.appendChild(body);grid.appendChild(card);
  });
  $("empty").hidden=list.length>0;
  $("resultCount").textContent=list.length+" منتج";
  $("favCount").textContent=favs.length;
  $("cartCount").textContent=cart.reduce(function(s,i){return s+i.qty},0);
}
function fillSelect(sel,vals){sel.textContent="";(vals&&vals.length?vals:["—"]).forEach(function(v){var o=document.createElement("option");o.value=v==="—"?"":v;o.textContent=v;sel.appendChild(o)})}
function openModal(p){current=p;$("mImg").src=p.image;$("mImg").alt=p.name;$("mName").textContent=p.name;
  $("mPrice").textContent=money(p.price);fillSelect($("mSize"),p.sizes);fillSelect($("mColor"),p.colors);
  $("mQty").value=1;$("modal").hidden=false}
function addToCart(p,size,color,qty){
  var ex=cart.find(function(i){return i.id===p.id&&i.size===size&&i.color===color});
  if(ex)ex.qty=Math.min(99,ex.qty+qty);else cart.push({id:p.id,size:size,color:color,qty:qty});
  save("tpl_cart",cart);render();renderCart();
}
function totals(){
  var sub=cart.reduce(function(s,i){return s+byId[i.id].price*i.qty},0), disc=0;
  if(couponCode&&Object.prototype.hasOwnProperty.call(C.coupons,couponCode)){
    var c=C.coupons[couponCode];disc=c.type==="percent"?Math.round(sub*c.value/100):Math.min(c.value,sub);
  }
  var ship=cart.length?C.shipping[+$("gov").value||0].cost:0;
  if(C.freeShippingOver>0&&sub-disc>=C.freeShippingOver)ship=0;
  return{sub:sub,disc:disc,ship:ship,grand:Math.max(0,sub-disc+ship)};
}
function renderCart(){
  var box=$("cartItems");box.textContent="";
  if(!cart.length){var e=document.createElement("p");e.className="muted";e.textContent="السلة فارغة.";box.appendChild(e)}
  cart.forEach(function(i,idx){
    var p=byId[i.id],d=document.createElement("div");d.className="cart-item";
    var img=document.createElement("img");img.src=p.image;img.alt=p.name;d.appendChild(img);
    var info=document.createElement("div");
    var t=document.createElement("b");t.textContent=p.name;info.appendChild(t);
    var meta=document.createElement("div");meta.className="muted";
    meta.textContent=[i.size,i.color,money(p.price)].filter(Boolean).join(" • ");info.appendChild(meta);
    var q=document.createElement("div");q.className="qty";
    var minus=document.createElement("button");minus.textContent="−";
    minus.onclick=function(){i.qty--;if(i.qty<1)cart.splice(idx,1);save("tpl_cart",cart);render();renderCart()};
    var n=document.createElement("span");n.textContent=" "+i.qty+" ";
    var plus=document.createElement("button");plus.textContent="+";
    plus.onclick=function(){i.qty=Math.min(99,i.qty+1);save("tpl_cart",cart);render();renderCart()};
    q.appendChild(minus);q.appendChild(n);q.appendChild(plus);info.appendChild(q);
    d.appendChild(info);box.appendChild(d);
  });
  var t=totals();
  $("subTotal").textContent=money(t.sub);$("discount").textContent=money(t.disc);
  $("shipping").textContent=t.ship===0&&cart.length?"مجاني":money(t.ship);
  $("grandTotal").textContent=money(t.grand);
}
$("mAdd").onclick=function(){addToCart(current,$("mSize").value,$("mColor").value,Math.min(99,Math.max(1,+$("mQty").value||1)));$("modal").hidden=true;$("drawer").hidden=false};
$("mWa").onclick=function(){
  var msg="طلب من "+C.shopName+":\n"+current.name+
    ($("mSize").value?"\nالمقاس: "+$("mSize").value:"")+
    ($("mColor").value?"\nاللون: "+$("mColor").value:"")+
    "\nالكمية: "+$("mQty").value+"\nالسعر: "+money(current.price);
  window.open("https://wa.me/"+C.whatsapp+"?text="+encodeURIComponent(msg),"_blank","noopener");
};
$("modalClose").onclick=function(){$("modal").hidden=true};
$("modal").addEventListener("click",function(e){if(e.target===this)this.hidden=true});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){$("modal").hidden=true;$("drawer").hidden=true}});
$("cartBtn").onclick=function(){renderCart();$("drawer").hidden=false};
$("drawerClose").onclick=function(){$("drawer").hidden=true};
$("favBtn").onclick=function(){$("search").value="";$("category").value="الكل";render();
  document.getElementById("products").scrollIntoView({behavior:"smooth"})};
["search","category","sort"].forEach(function(id){$(id).addEventListener("input",render)});
$("gov").addEventListener("change",renderCart);
$("applyCoupon").onclick=function(){
  var code=$("coupon").value.trim().toUpperCase();
  if(Object.prototype.hasOwnProperty.call(C.coupons,code)){couponCode=code;$("couponMsg").textContent="تم تطبيق الكوبون ✓"}
  else{couponCode=null;$("couponMsg").textContent="كود غير صحيح"}
  renderCart();
};
$("checkout").addEventListener("submit",function(e){
  e.preventDefault();
  var name=$("cName").value.trim().slice(0,80),addr=$("cAddress").value.trim().slice(0,200);
  var phone=$("cPhone").value.replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[\s-]/g,"").replace(/^\+?20/,"0");
  if(!cart.length){$("formErr").textContent="السلة فارغة.";return}
  if(name.length<2){$("formErr").textContent="اكتب الاسم الكامل.";return}
  if(!/^01[0125]\d{8}$/.test(phone)){$("formErr").textContent="رقم هاتف مصري غير صحيح (11 رقم يبدأ بـ 010/011/012/015).";return}
  if(addr.length<5){$("formErr").textContent="اكتب العنوان بالتفصيل.";return}
  $("formErr").textContent="";
  var t=totals(),gov=C.shipping[+$("gov").value||0].name;
  var lines=["طلب جديد من "+C.shopName,"الاسم: "+name,"الهاتف: "+phone,"المحافظة: "+gov,"العنوان: "+addr,"—"];
  cart.forEach(function(i){var p=byId[i.id];
    lines.push("• "+p.name+([i.size,i.color].filter(Boolean).length?" ("+[i.size,i.color].filter(Boolean).join("، ")+")":"")+" × "+i.qty+" = "+money(p.price*i.qty))});
  lines.push("—","المجموع الفرعي: "+money(t.sub));
  if(t.disc)lines.push("الخصم ("+couponCode+"): −"+money(t.disc));
  lines.push("الشحن: "+(t.ship?money(t.ship):"مجاني"),"الإجمالي: "+money(t.grand),"الدفع عند الاستلام");
  var w=window.open("https://wa.me/"+C.whatsapp+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
  if(w){cart=[];couponCode=null;save("tpl_cart",cart);render();renderCart();$("drawer").hidden=true}
  else{$("formErr").textContent="المتصفح حظر نافذة واتساب — اسمح بالنوافذ المنبثقة وحاول تاني. سلتك محفوظة."}
});
render();renderCart();
})();
