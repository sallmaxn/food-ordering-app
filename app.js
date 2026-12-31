const U=id=>`https://images.unsplash.com/${id}?w=900&q=80`;
let menu=[
{id:1,name:"Chicken Dum Biryani",cat:"Biryani",price:249,veg:false,rate:4.9,tag:"Bestseller",desc:"Seeraga samba rice, tender chicken, mirchi ka salan & raita.",img:U("photo-1563379091339-03b21ab4a4f8")},
{id:2,name:"Mutton Biryani",cat:"Biryani",price:329,veg:false,rate:4.8,tag:"Chef's special",desc:"Slow-cooked mutton layered with fragrant basmati & saffron.",img:U("photo-1589302168068-964664d93dc0")},
{id:3,name:"Masala Dosa",cat:"South Indian",price:129,veg:true,rate:4.8,tag:"Bestseller",desc:"Golden crisp dosa, spiced potato masala, sambar & chutneys.",img:U("photo-1630383249896-424e482df921")},
{id:4,name:"Idli Sambar (4 pc)",cat:"South Indian",price:89,veg:true,rate:4.6,desc:"Cloud-soft idlis with hot sambar and coconut chutney.",img:U("photo-1589301760014-d929f3979dbc")},
{id:5,name:"Paneer Butter Masala",cat:"North Indian",price:219,veg:true,rate:4.7,tag:"Must try",desc:"Creamy tomato makhani, soft paneer, kasuri methi finish.",img:U("photo-1631452180519-c014fe946bc7")},
{id:6,name:"Butter Chicken",cat:"North Indian",price:279,veg:false,rate:4.9,tag:"Bestseller",desc:"Charred chicken folded into silky butter-tomato gravy.",img:U("photo-1603894584373-5ac82b2ae398")},
{id:7,name:"Hakka Noodles",cat:"Chinese",price:169,veg:true,rate:4.5,desc:"Wok-tossed noodles, crunchy veggies, smoky schezwan kick.",img:U("photo-1585032226651-759b368d7246")},
{id:8,name:"Chicken Fried Rice",cat:"Chinese",price:199,veg:false,rate:4.6,desc:"Smoky wok rice, egg ribbons and juicy chicken strips.",img:U("photo-1603133872878-684f208fb84b")},
{id:9,name:"Veg Biryani",cat:"Biryani",price:179,veg:true,rate:4.5,desc:"Garden vegetables, whole spices, mint raita on the side.",img:U("photo-1596797038530-2c107229654b")},
{id:10,name:"Gulab Jamun (4 pc)",cat:"Desserts",price:99,veg:true,rate:4.8,desc:"Warm khoya jamuns soaked in rose-cardamom syrup.",img:U("photo-1666190092159-3171cf0fbb12")},
{id:11,name:"Filter Coffee",cat:"Desserts",price:59,veg:true,rate:4.9,tag:"Kovai classic",desc:"Strong decoction, frothy milk, served davara style.",img:U("photo-1509042239860-f550ce710b93")}];
let cart={},orders=[],cat="All",seq=1043,soldOut=new Set();
const $=id=>document.getElementById(id),inr=n=>"₹"+n.toLocaleString("en-IN");
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function renderPills(){const cats=["All",...new Set(menu.map(m=>m.cat))];
$("pills").innerHTML=cats.map(c=>`<button class="${c===cat?'active':''}" onclick="cat='${c}';renderPills();renderMenu()">${c}</button>`).join("")}
function renderMenu(){const q=($("search").value||"").toLowerCase(),veg=$("vegOnly").checked;
const list=menu.filter(m=>(cat==="All"||m.cat===cat)&&(!veg||m.veg)&&m.name.toLowerCase().includes(q));
$("grid").innerHTML=list.length?list.map((m,i)=>`<article class="card" style="animation-delay:${i*60}ms">
<div class="imgWrap"><img src="${m.img}" alt="${m.name}" loading="lazy">${m.tag?`<span class="tag">${m.tag}</span>`:""}<span class="rate">★ ${m.rate} · ${m.veg?"🟢 Veg":"🔴 Non-veg"}</span></div>
<div class="cardBody"><h3>${m.name}</h3><p>${m.desc}</p>
<div class="row"><span class="price">${inr(m.price)}</span>
<button class="add" ${soldOut.has(m.id)?"disabled":""} onclick="addToCart(${m.id})">${soldOut.has(m.id)?"Sold out":"ADD +"}</button></div></div></article>`).join("")
:`<p class="muted">No dishes match. Try another search.</p>`}
function addToCart(id){cart[id]=(cart[id]||0)+1;renderCart();toast(menu.find(m=>m.id===id).name+" added to cart 🛒")}
function setQty(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];renderCart()}
function totals(){let sub=0,count=0;for(const[id,q]of Object.entries(cart)){sub+=menu.find(m=>m.id==id).price*q;count+=q}
const gst=Math.round(sub*.05),del=sub===0||sub>=499?0:40;return{sub,gst,del,total:sub+gst+del,count}}
function renderCart(){const t=totals();$("cartCount").textContent=t.count;
$("cartItems").innerHTML=t.count?Object.entries(cart).map(([id,q])=>{const m=menu.find(x=>x.id==id);return`<div class="cartRow"><img src="${m.img}"><div><b>${m.name}</b><br><small>${inr(m.price)}</small></div>
<div class="qty"><button onclick="setQty(${id},-1)">−</button><b>${q}</b><button onclick="setQty(${id},1)">+</button></div></div>`}).join("")
:`<p class="muted">Your cart is empty. Add something tasty 🍽</p>`;
$("checkoutBtn").disabled=!t.count;$("bill").innerHTML=t.count?`<div class="billRow"><span>Subtotal</span><span>${inr(t.sub)}</span></div>
<div class="billRow"><span>GST (5%)</span><span>${inr(t.gst)}</span></div>
<div class="billRow"><span>Delivery</span><span>${t.del?inr(t.del):"FREE 🎉"}</span></div>
<div class="billRow total"><span>To pay</span><span>${inr(t.total)}</span></div>`:""}
function openCart(){const o=$("overlay");o.hidden=false;requestAnimationFrame(()=>{o.classList.add("show");$("drawer").classList.add("show");$("drawer").setAttribute("aria-hidden","false");document.body.classList.add("locked")})}
function openCheckout(){if(!totals().count)return toast("Add an item first");$("drawer").classList.remove("show");$("drawer").setAttribute("aria-hidden","true");const o=$("overlay"),m=$("checkout");o.hidden=false;m.hidden=false;requestAnimationFrame(()=>{o.classList.add("show");m.classList.add("show");m.setAttribute("aria-hidden","false");document.body.classList.add("locked");$("custName").focus()})}
function closeAll(){["overlay","drawer","checkout"].forEach(id=>$(id).classList.remove("show"));$("drawer").setAttribute("aria-hidden","true");$("checkout").setAttribute("aria-hidden","true");document.body.classList.remove("locked");setTimeout(()=>{if(!$("checkout").classList.contains("show"))$("checkout").hidden=true;if(!$("overlay").classList.contains("show"))$("overlay").hidden=true},320)}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});
const stages=["Placed","Preparing","On the way","Delivered"];
function placeOrder(){const t=totals();if(!t.count){closeAll();return toast("Cart is empty")}const name=$("custName").value.trim(),phone=$("custPhone").value.trim(),addr=$("custAddr").value.trim();if(!name)return toast("Enter your name");if(phone.replace(/\D/g,"").length<10)return toast("Enter a valid phone number");if(!addr)return toast("Enter delivery address");
const order={id:"DEMO-"+(seq++),name,total:t.total,stage:0,items:t.count};
orders.unshift(order);cart={};renderCart();closeAll();renderTrack(order);renderAdmin();
toast("Order "+order.id+" placed 🎉");$("track").scrollIntoView({behavior:"smooth"})}
function renderTrack(o){if(!o)o=orders[0];if(!o)return;
$("trackBox").innerHTML=`<p><b>${o.id}</b> · ${o.items} item(s) · ${inr(o.total)} · for ${o.name}</p>
<div class="timeline"><div class="fill" style="width:${o.stage/3*88}%"></div>
${stages.map((s,i)=>`<div class="step ${i<=o.stage?'done':''}"><i>${i<o.stage?"✓":["🧾","🧑‍🍳","🛵","🏠"][i]}</i>${s}</div>`).join("")}</div>
<p class="muted">${o.stage<3?"Kitchen update: your order is "+stages[o.stage].toLowerCase()+". Advance it from the Admin dashboard below.":"Delivered. Enjoy your meal! 🎉"}</p>`}
function renderAdmin(){const rev=orders.reduce((s,o)=>s+o.total,0);
$("adminStats").innerHTML=`<div><b>${orders.length}</b><small>Demo orders</small></div><div><b>${inr(rev)}</b><small>Demo revenue</small></div><div><b>${menu.length-soldOut.size}/${menu.length}</b><small>Dishes available</small></div>`;
$("adminOrders").innerHTML=orders.length?orders.map((o,i)=>`<div class="orderRow"><span><b>${o.id}</b><br><small>${o.name} · ${inr(o.total)} · ${stages[o.stage]}</small></span>
${o.stage<3?`<button onclick="advance(${i})">Next →</button>`:"<span>✅</span>"}</div>`).join(""):`<p class="muted">No orders yet. Place one above.</p>`;
$("adminMenu").innerHTML=menu.map(m=>`<div class="menuRow"><span>${m.name} · ${inr(m.price)}</span>
<button onclick="toggleSold(${m.id})">${soldOut.has(m.id)?"Make available":"Sold out"}</button></div>`).join("")}
function advance(i){orders[i].stage=Math.min(3,orders[i].stage+1);renderAdmin();renderTrack(orders[i]);toast(orders[i].id+" → "+stages[orders[i].stage])}
function toggleSold(id){soldOut.has(id)?soldOut.delete(id):soldOut.add(id);renderMenu();renderAdmin()}
function addDish(){const name=$("newName").value.trim(),price=+$("newPrice").value;
if(!name||!price)return toast("Enter dish name and price");
menu.unshift({id:Date.now(),name,cat:$("newCat").value,price,veg:true,rate:4.5,tag:"New",desc:"Fresh from the Kovai Kitchen admin dashboard.",img:U("photo-1546069901-ba9599a7e63c")});
$("newName").value=$("newPrice").value="";renderPills();renderMenu();renderAdmin();toast(name+" added to menu 🎉")}
renderPills();renderMenu();renderCart();renderAdmin();
