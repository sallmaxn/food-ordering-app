// Kovai Kitchen — portfolio demo (client-side data; see backend/ for API equivalent)
let menu = [
  {id:1,name:"Masala Dosa",price:90,category:"Breakfast",veg:true,available:true,desc:"Crispy dosa, spiced potato, chutney & sambar"},
  {id:2,name:"Idli Sambar (4 pc)",price:60,category:"Breakfast",veg:true,available:true,desc:"Soft idlis with hot sambar"},
  {id:3,name:"Chicken Dum Biryani",price:249,category:"Biryani",veg:false,available:true,desc:"Seeraga samba rice, raita & salna"},
  {id:4,name:"Mutton Biryani",price:329,category:"Biryani",veg:false,available:true,desc:"Slow-cooked mutton biryani"},
  {id:5,name:"Paneer Butter Masala",price:219,category:"Main Course",veg:true,available:true,desc:"Creamy tomato gravy, paneer cubes"},
  {id:6,name:"Chicken Chettinad",price:269,category:"Main Course",veg:false,available:true,desc:"Fiery Chettinad spices"},
  {id:7,name:"Parotta with Salna",price:110,category:"Main Course",veg:true,available:true,desc:"Flaky parotta, veg salna"},
  {id:8,name:"Medu Vada (2 pc)",price:50,category:"Snacks",veg:true,available:true,desc:"Crisp outside, soft inside"},
  {id:9,name:"Chicken 65",price:199,category:"Snacks",veg:false,available:true,desc:"Spicy fried chicken, curry leaves"},
  {id:10,name:"Gulab Jamun (2 pc)",price:70,category:"Desserts",veg:true,available:true,desc:"Warm jamun with syrup"},
  {id:11,name:"Filter Coffee",price:40,category:"Beverages",veg:true,available:true,desc:"Strong South Indian filter coffee"},
];
let cart = {}; let orders = []; let nextOrder = 1001;
const inr = n => "₹" + n.toLocaleString("en-IN");

function showView(v){
  ["menu","cart","orders","admin"].forEach(x=>document.getElementById("view-"+x).hidden = x!==v);
  if(v==="cart") renderCart(); if(v==="orders") renderOrders(); if(v==="admin") renderAdmin();
}
function renderMenu(){
  const q=document.getElementById("search").value.toLowerCase();
  const cat=document.getElementById("category").value;
  const veg=document.getElementById("vegOnly").checked;
  document.getElementById("menuGrid").innerHTML = menu
    .filter(m=>(!cat||m.category===cat)&&(!veg||m.veg)&&m.name.toLowerCase().includes(q))
    .map(m=>`<div class="card"><h3>${m.name}</h3><p>${m.desc}</p>
      <p class="${m.veg?"veg":"nonveg"}">${m.veg?"🟢 Veg":"🔴 Non-veg"} · ${m.category}</p>
      <p class="price">${inr(m.price)}</p>
      ${m.available?`<button class="primary" onclick="addToCart(${m.id})">Add to Cart</button>`:"<b>Sold out</b>"}
      </div>`).join("") || "<p>No dishes found.</p>";
}
function addToCart(id){ cart[id]=(cart[id]||0)+1; updateCartCount(); }
function setQty(id,q){ if(q<=0) delete cart[id]; else cart[id]=q; updateCartCount(); renderCart(); }
function updateCartCount(){ document.getElementById("cartCount").textContent=Object.values(cart).reduce((a,b)=>a+b,0); }
function cartTotals(){
  const subtotal=Object.entries(cart).reduce((s,[id,q])=>s+menu.find(m=>m.id==id).price*q,0);
  const gst=Math.round(subtotal*0.05); const delivery=subtotal===0||subtotal>=499?0:40;
  return {subtotal,gst,delivery,total:subtotal+gst+delivery};
}
function renderCart(){
  const rows=Object.entries(cart).map(([id,q])=>{const m=menu.find(x=>x.id==id);
    return `<div class="row"><span>${m.name} × ${q}</span><span>${inr(m.price*q)}
    <button onclick="setQty(${id},${q-1})">−</button><button onclick="setQty(${id},${q+1})">+</button></span></div>`;}).join("");
  document.getElementById("cartItems").innerHTML=rows||"<p>Cart is empty.</p>";
  const t=cartTotals();
  document.getElementById("bill").innerHTML=`<div class="row"><span>Subtotal</span><b>${inr(t.subtotal)}</b></div>
    <div class="row"><span>GST 5%</span><b>${inr(t.gst)}</b></div>
    <div class="row"><span>Delivery ${t.delivery===0?"(free ≥ ₹499)":""}</span><b>${inr(t.delivery)}</b></div>
    <div class="row"><span>Total</span><b>${inr(t.total)}</b></div>`;
}
function placeOrder(){
  if(!Object.keys(cart).length) return alert("Cart is empty");
  const name=document.getElementById("custName").value.trim();
  if(!name) return alert("Enter your name");
  const t=cartTotals();
  orders.unshift({id:"DEMO-"+(nextOrder++),customer:name,total:t.total,status:"Placed",
    items:Object.entries(cart).map(([id,q])=>({name:menu.find(m=>m.id==id).name,qty:q}))});
  cart={}; updateCartCount(); alert("Demo order placed!"); showView("orders");
}
const STAGES=["Placed","Preparing","Out for delivery","Delivered"];
function renderOrders(){
  document.getElementById("orderList").innerHTML=orders.map(o=>`<div class="card">
    <h3>${o.id} — ${o.status}</h3><p>${o.items.map(i=>i.name+" × "+i.qty).join(", ")}</p>
    <p class="price">${inr(o.total)}</p>
    <p class="timeline">${STAGES.map(s=>(STAGES.indexOf(s)<=STAGES.indexOf(o.status)?"● ":"○ ")+s).join(" → ")}</p></div>`).join("")
    ||"<p>No orders yet.</p>";
}
function renderAdmin(){
  const revenue=orders.reduce((s,o)=>s+o.total,0);
  document.getElementById("adminStats").innerHTML=
    `<div class="stat"><b>${orders.length}</b>Orders</div>
     <div class="stat"><b>${inr(revenue)}</b>Demo revenue</div>
     <div class="stat"><b>${menu.filter(m=>m.available).length}/${menu.length}</b>Items available</div>`;
  document.getElementById("adminOrders").innerHTML=orders.map((o,i)=>`<div class="row">
    <span>${o.id} · ${o.customer} · ${inr(o.total)}</span>
    <select onchange="orders[${i}].status=this.value;renderAdmin()">
    ${STAGES.map(s=>`<option ${s===o.status?"selected":""}>${s}</option>`).join("")}</select></div>`).join("")||"<p>No orders.</p>";
  document.getElementById("adminMenu").innerHTML=menu.map(m=>`<div class="row">
    <span>${m.name} — ${inr(m.price)}</span>
    <button onclick="toggleItem(${m.id})">${m.available?"Mark sold out":"Mark available"}</button></div>`).join("");
}
function toggleItem(id){ const m=menu.find(x=>x.id===id); m.available=!m.available; renderAdmin(); renderMenu(); }
function addMenuItem(){
  const name=document.getElementById("newName").value.trim();
  const price=+document.getElementById("newPrice").value;
  if(!name||!price) return alert("Enter name and price");
  menu.push({id:Date.now(),name,price,category:document.getElementById("newCategory").value,
    veg:document.getElementById("newVeg").checked,available:true,desc:"New item"});
  renderAdmin(); renderMenu();
}
renderMenu();
