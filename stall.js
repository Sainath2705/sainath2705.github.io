const el=id=>document.getElementById(id);
const menu=[['Maggi',30],['Coke',20],['Single egg omelette',20],['Double egg omelette',30],['Bread omelette',40]];
const states=['Paid','Preparing','Ready','Completed'];
const labels=['Start preparing','Mark ready','Confirm pickup'];
let orders=[],cart=menu.map(()=>0);
const total=items=>items.reduce((s,q,i)=>s+q*menu[i][1],0);
const summary=items=>items.map((q,i)=>q?q+' × '+menu[i][0]:'').filter(Boolean).join(' · ');
el('menu').innerHTML=menu.map(([name,price],i)=>'<div class="menuitem"><div><b>'+name+'</b><p>₹'+price+'</p></div><div class="step"><button aria-label="Remove '+name+'" id="less'+i+'">−</button><span id="qty'+i+'">0</span><button aria-label="Add '+name+'" id="more'+i+'">+</button></div></div>').join('');
menu.forEach((_,i)=>{
 el('less'+i).onclick=()=>{cart[i]=Math.max(0,cart[i]-1);render()};
 el('more'+i).onclick=()=>{cart[i]=Math.min(20,cart[i]+1);render()};
});
function view(staff){
 el('customer').setAttribute('aria-pressed',String(!staff));
 el('staff').setAttribute('aria-pressed',String(staff));
 el('customerPane').hidden=staff;el('staffPane').hidden=!staff;
}
function ticket(o,staff){
 return '<div class="ticket"><div class="line"><b>Ticket #'+o.id+' · ₹'+total(o.items)+'</b><span class="status">'+states[o.step]+'</span></div><p>'+summary(o.items)+'</p>'+
 (staff?'<button class="btn primary" data-id="'+o.id+'">'+labels[o.step]+' →</button>':'')+'</div>';
}
function render(){
 cart.forEach((q,i)=>{el('qty'+i).textContent=q;el('less'+i).disabled=!q;el('more'+i).disabled=q>=20});
 const due=total(cart);el('order').disabled=!due;
 el('bill').innerHTML=(due?cart.map((q,i)=>q?'<div class="line"><span>'+q+' × '+menu[i][0]+'</span><b>₹'+q*menu[i][1]+'</b></div>':'').join(''):'<p>Add a menu item to start an order.</p>')+'<div class="line"><b>Total</b><b>₹'+due+'</b></div>';
 const open=orders.filter(o=>o.step<3);
 el('staff').textContent='Kitchen ('+open.length+')';
 el('queue').innerHTML=open.length?open.map(o=>ticket(o,true)).join(''):'<p>No open tickets. Switch to Customer to place a demo order.</p>';
 el('tickets').hidden=!orders.length;
 el('tickets').innerHTML='<h2>Your tickets</h2>'+(open.length?'<p>Payment simulated. Open the kitchen queue to update your ticket.</p><button id="openKitchen">Open kitchen →</button>':'')+[...orders].reverse().map(o=>ticket(o,false)).join('');
 if(el('openKitchen'))el('openKitchen').onclick=()=>{view(true);el('staff').focus()};
}
el('order').onclick=()=>{if(!total(cart))return;orders.push({id:42+orders.length,items:cart.slice(),step:0});cart.fill(0);render();el('openKitchen').focus()};
el('queue').onclick=e=>{
 const b=e.target.closest('[data-id]');if(!b)return;
 const o=orders.find(o=>o.id===Number(b.dataset.id));o.step++;render();
 const next=el('queue').querySelector('[data-id="'+o.id+'"]');
 if(next)next.focus();else el('customer').focus();
};
el('customer').onclick=()=>view(false);el('staff').onclick=()=>view(true);
el('reset').onclick=()=>{cart.fill(0);orders=[];render();view(false)};
render();
