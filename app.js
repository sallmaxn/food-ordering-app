// Kovai Kitchen — premium portfolio demo (client-side data; see backend/ for API equivalent)
const IMG={
 dosa:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
 idli:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
 biryani:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
 curry:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
 paneer:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80",
 parotta:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
 vada:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
 chicken65:"https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=900&q=80",
 jamun:"https://images.unsplash.com/photo-1601303516361-9f8a5f5e6a3d?auto=format&fit=crop&w=900&q=80",
 coffee:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"};
let menu=[
 {id:1,name:"Masala Dosa",price:90,category:"Breakfast",veg:true,available:true,img:IMG.dosa,desc:"Crispy golden dosa, spiced potato, coconut chutney & hot sambar."},
 {id:2,name:"Idli Sambar (4 pc)",price:60,category:"Breakfast",veg:true,available:true,img:IMG.idli,desc:"Pillow-soft idlis served with piping-hot sambar."},
 {id:3,name:"Chicken Dum Biryani",price:249,category:"Biryani",veg:false,available:true,img:IMG.biryani,desc:"Seeraga samba rice layered with chicken, raita & salna.",hot:true},
 {id:4,name:"Mutton Biryani",price:329,category:"Biryani",veg:false,available:true,img:IMG.biryani,desc:"Slow-cooked mutton folded through fragrant biryani rice."},
 {id:5,name:"Paneer Butter Masala",price:219,category:"Main Course",veg:true,available:true,img:IMG.paneer,desc:"Creamy tomato gravy with soft paneer cubes."},
 {id:6,name:"Chicken Chettinad",price:269,category:"Main Course",veg:false,available:true,img:IMG.curry,desc:"Fiery Chettinad spices, curry leaves and tender chicken.",hot:true},
 {id:7,name:"Parotta with Salna",price:110,category:"Main Course",veg:true,available:true,img:IMG.parotta,desc:"Flaky layered parotta with rich veg salna."},
 {id:8,name:"Medu Vada (2 pc)",price:50,category:"Snacks",veg:true,available:true,img:IMG.vada,desc:"Crisp outside, soft inside — perfect with coffee."},
 {id:9,name:"Chicken 65",price:199,category:"Snacks",veg:false,available:true,img:IMG.chicken65,desc:"Spicy fried chicken tossed with curry leaves."},
 {id:10,name:"Gulab Jamun (2 pc)",price:70,category:"Desserts",veg:true,available:true,img:IMG.jamun,desc:"Warm, soft jamun soaked in cardamom syrup."},
 {id:11,name:"Filter Coffee",price:40,category:"Beverages",veg:true,available:true,img:IMG.coffee,desc:"Strong South Indian filter coffee, frothed davara-style."}];
let cart={},orders=[],nextOrder=1001,activeCat="All";
const cats=["All","Breakfast","Biryani","Main Course","Snacks","Desserts","Beverages"];
const inr=n=>"₹"+n.toLocaleString("en-IN");
const $=id=>document.getElementById(id);
function toast(msg){const t=$("toast");t.textContent=msg;t.hidden=false;setTimeout(()=>t.hidden=true,2200)}
function showView(v){["menu","orders","admin"].forEach(x=>$("view-"+x).hidden=x!==v);if(v==="orders")renderOrders();if(v==="admin")renderAdmin();window.scrollTo({top:0,behavior:"smooth"})}
function renderPills(){$("pills").innerHTML=cats.map(c=>`<button class="pill ${c===activeCat?"active":""}" onclick="setCat('${c}')">${c}</button>`).join("")}
function setCat(c){activeCat=c;renderPills();renderMenu()}
function renderMenu(){const q=$("search").value.toLowerCase(),veg=$("vegOnly").checked;
 $("menuGrid").innerHTML=menu.filter(m=>(activeCat==="All"||m.category===activeCat)&&(!veg||m.veg)&&(m.name+" "+m.desc).toLowerCase().includes(q))
 .map(m=>`<article class="card"><img src="${m.img}" alt="${m.name}" loading="lazy"><div class="cardBody">
 <div class="meta"><span class="tag ${m.veg?"veg":"nonveg"}">${m.veg?"● Veg":"● Non-veg"}</span><span class="tag">${m.category}</span>${m.hot?'<span class="tag">★ Bestseller</span>':""}</div>
 <h3>${m.name}</h3><p>${m.desc}</p><div class="cardFoot"><span class="price">${inr(m.price)}</span>
 ${m.available?`<button class="primary" onclick="addToCart(${m.id})">Add +</button>`:'<span class="sold">Sold out</span>'}</div></div></article>`).join("")
 ||"<p>No dishes found. Try another search.</p>"}
function addToCart(id){cart[id]=(cart[id]||0)+1;updateCartCount();toast(menu.find(m=>m.id===id).name+" added to cart ✓")}
function setQty(id,q){if(q<=0)delete cart[id];else cart[id]=q;updateCartCount();renderCart()}
function updateCartCount(){$("cartCount").textContent=Object.values(cart).reduce((a,b)=>a+b,0)}
function totals(){const subtotal=Object.entries(cart).reduce((s,[id,q])=>s+menu.find(m=>m.id==id).price*q,0);
 const gst=Math.round(subtotal*.05),delivery=subtotal===0||subtotal>=499?0:40;return{subtotal,gst,delivery,total:subtotal+gst+delivery}}
function billHtml(){const t=totals();return `<div class="billBox">
 <div class="row"><span>Subtotal</span><b>${inr(t.subtotal)}</b></div>
 <div class="row"><span>GST (5%)</span><b>${inr(t.gst)}</b></div>
 <div class="row"><span>Delivery ${t.delivery===0&&t.subtotal?"(free over ₹499)":""}</span><b>${t.delivery?inr(t.delivery):"FREE"}</b></div>
 <div class="row total"><span>Total</span><span>${inr(t.total)}</span></div></div>`}
function renderCart(){$("cartItems").innerHTML=Object.entries(cart).map(([id,q])=>{const m=menu.find(x=>x.id==id);
 return `<div class="row"><span><b>${m.name}</b><br><small>${inr(m.price)} each</small></span>
 <span class="qty"><button onclick="setQty(${id},${q-1})">−</button> ${q} <button onclick="setQty(${id},${q+1})">+</button></span>
 <b>${inr(m.price*q)}</b></div>`}).join("")||"<p>Your cart is empty. Add something tasty 🍛</p>";
 $("bill").innerHTML=Object.keys(cart).length?billHtml():""}
function openCart(){renderCart();$("drawerWrap").hidden=false}
function closeCart(){$("drawerWrap").hidden=true}
function openCheckout(){if(!Object.keys(cart).length)return toast("Cart is empty");closeCart();$("checkoutBill").innerHTML=billHtml();$("checkoutWrap").hidden=false}
function closeCheckout(){$("checkoutWrap").hidden=true}
function placeOrder(){const name=$("custName").value.trim();if(!name)return toast("Please enter your name");
 const t=totals();orders.unshift({id:"KK-"+(nextOrder++),name,items:Object.entries(cart).map(([id,q])=>({name:menu.find(m=>m.id==id).name,q})),total:t.total,status:"Placed",time:new Date().toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"})});
 cart={};updateCartCount();closeCheckout();toast("Order placed successfully 🎉");showView("orders")}
const stages=["Placed","Preparing","On the way","Delivered"];
function timeline(status){const i=stages.indexOf(status);return `<div class="timeline">${stages.map((s,j)=>`<div class="step ${j<=i?"done":""}"><i></i>${s}</div>`).join("")}</div>`}
function orderCard(o,admin){return `<div class="panel"><div class="row" style="border:0"><span><b>${o.id}</b> · ${o.time}<br><small>${o.items.map(i=>i.name+" × "+i.q).join(", ")}</small></span><b>${inr(o.total)}</b></div>
 ${timeline(o.status)}${admin?`<p><select class="status" onchange="setStatus('${o.id}',this.value)">${stages.map(s=>`<option ${s===o.status?"selected":""}>${s}</option>`).join("")}</select></p>`:""}</div>`}
function renderOrders(){$("orderList").innerHTML=orders.map(o=>orderCard(o,false)).join("")||'<div class="panel">No orders yet. Place a demo order from the menu.</div>'}
function setStatus(id,s){orders.find(o=>o.id===id).status=s;renderAdmin();toast(id+" → "+s)}
function addMenuItem(){const name=$("newName").value.trim(),price=+$("newPrice").value;if(!name||!price)return toast("Enter dish name and price");
 menu.push({id:Date.now(),name,price,category:$("newCategory").value,veg:$("newVeg").checked,available:true,img:IMG.curry,desc:"Freshly added demo dish."});
 $("newName").value="";$("newPrice").value="";renderMenu();renderAdmin();toast(name+" added to menu ✓")}
function toggleAvail(id){const m=menu.find(x=>x.id===id);m.available=!m.available;renderMenu();renderAdmin()}
function renderAdmin(){const revenue=orders.reduce((s,o)=>s+o.total,0);
 $("adminStats").innerHTML=`<div class="stat"><b>${orders.length}</b><span>Total demo orders</span></div>
 <div class="stat"><b>${inr(revenue)}</b><span>Demo revenue</span></div>
 <div class="stat"><b>${menu.filter(m=>m.available).length}/${menu.length}</b><span>Dishes available</span></div>
 <div class="stat"><b>${orders.filter(o=>o.status!=="Delivered").length}</b><span>Active orders</span></div>`;
 $("adminOrders").innerHTML=orders.map(o=>orderCard(o,true)).join("")||'<div class="panel">No orders yet.</div>';
 $("adminMenu").innerHTML=menu.map(m=>`<div class="panel row"><span><b>${m.name}</b> · ${m.category} · ${inr(m.price)}</span>
 <button class="primary" onclick="toggleAvail(${m.id})">${m.available?"Mark sold out":"Make available"}</button></div>`).join("")}
renderPills();renderMenu();updateCartCount();
