const el=id=>document.getElementById(id);
const inputs=['weather','event','supply'].map(el);
const plan=()=>plans[inputs.map(x=>x.value).join('')];
function render(){
 const {people,menu,alert}=plan();
 const total=menu.reduce((a,b)=>a+b[2],0);
 const extra=menu.reduce((a,[n,d,p])=>a+Math.max(0,p-d),0);
 const shortage=menu.reduce((a,[n,d,p])=>a+Math.max(0,d-p),0);
 const rows=menu.map(([n,d,p])=>'<tr><td>'+n+'</td><td>'+d+'</td><td>'+p+'</td><td>'+(p>d?'+':'')+(p-d)+'</td></tr>').join('');
 const bars=menu.map(([n,d,p])=>'<div class="meter"><div class="line">'+n+'<b>'+p+' portions</b></div><div class="track"><i style="width:'+100*p/total+'%"></i></div></div>').join('');
 const message=shortage?'Expected shortfall of '+shortage+' portions. Check available supplies.':alert?'Surplus alert. Review leftover portions for possible donation after service.':'The plan covers projected demand and stays below the donation threshold.';
 el('result').innerHTML='<div class="metrics"><div><small>Expected students</small><b class="stat">'+people+'</b></div><div><small>Prepare</small><b class="stat">'+total+'</b></div><div><small>Surplus portions</small><b class="stat">'+extra+'</b></div></div>'+
 '<div class="panels"><section><h2>Kitchen plan</h2><table><thead><tr><th>Item</th><th>Demand</th><th>Prepare</th><th>Diff.</th></tr></thead><tbody>'+rows+'</tbody></table><p>Difference = portions prepared − expected demand.</p></section>'+
 '<section><h2>Share of portions</h2>'+bars+'<p class="'+(shortage||alert?'warn':'status')+'">'+message+'</p></section></div>';
}
inputs.forEach(s=>s.onchange=render);
el('reset').onclick=()=>{inputs.forEach(s=>s.selectedIndex=0);render()};
el('export').onclick=()=>{
 const {people,menu}=plan();
 const csv=['Date,Weather,Event,Supply,Students,Dish,Demand,Prepare,Difference',...menu.map(([n,d,p])=>['2025-10-28',...inputs.map(x=>x.value),people,n,d,p,p-d].join(','))].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='canteen-plan.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};
render();
