const el=id=>document.getElementById(id);
const sum=a=>a.reduce((x,y)=>x+y,0);
const rs=x=>'₹'+x.toLocaleString('en-IN');
const month=i=>new Date(2023,i,1).toLocaleString('en-GB',{month:'short',year:'2-digit'});
function graph(values,forecast){
 const hi=Math.max(...values,forecast)*1.08,low=Math.min(...values,forecast)*.9,n=values.length;
 const x=i=>76+480*i/n,y=v=>190-160*(v-low)/(hi-low);
 const pts=values.map((v,i)=>x(i)+','+y(v));
 const lines=[0,.5,1].map(a=>'<path d="M76 '+(30+160*a)+'h480" stroke="var(--rule)"/><text x="64" y="'+(35+a*160)+'" text-anchor="end">'+Math.round((hi-(hi-low)*a)/1000)+'k</text>').join('');
 const labels=[0,Math.floor(n/2),n].map(i=>'<text x="'+x(i)+'" y="228" text-anchor="middle">'+month(36-n+i)+'</text>').join('');
 return '<svg class="chart" viewBox="0 0 610 248" role="img" aria-label="Monthly revenue in rupees with forecast. See sales table below.">'+lines+labels+
 '<polyline fill="none" stroke="var(--lav)" stroke-width="4" stroke-linejoin="round" points="'+pts.join(' ')+'"/><path d="M'+pts.at(-1)+'L556 '+y(forecast)+'" fill="none" stroke="var(--hi)" stroke-width="4" stroke-dasharray="6 5"/>'+
 values.map((v,i)=>'<circle cx="'+x(i)+'" cy="'+y(v)+'" r="4" fill="var(--lav)"><title>'+month(36-n+i)+' · '+rs(v)+'</title></circle>').join('')+
 '<circle cx="556" cy="'+y(forecast)+'" r="7" fill="var(--hi)"><title>Jan 26 · '+rs(forecast)+'</title></circle></svg>';
}
function render(){
 const data=sales[el('store').value],n=[12,6,3,36][el('period').selectedIndex];
 const vals=data.history.slice(-n),qty=data.units.slice(-n);
 const ranked=Object.entries(data.products).map(([name,arr])=>[name,sum(arr.slice(-n))]).sort((a,b)=>b[1]-a[1]);
 const bars=ranked.map(([name,v])=>'<div class="meter"><div class="line">'+name+'<b>'+rs(v)+'</b></div><div class="track"><i style="width:'+100*v/ranked[0][1]+'%"></i></div></div>').join('');
 const scores=Object.entries(data.scores).map(([k,x])=>k+' '+x.toFixed(2)).join(' · ');
 el('result').innerHTML='<div class="metrics"><div><small>Revenue</small><b class="stat">'+rs(sum(vals))+'</b></div><div><small>Units sold</small><b class="stat">'+sum(qty).toLocaleString('en-IN')+'</b></div><div><small>Jan 2026 forecast</small><b class="stat">'+rs(data.prediction)+'</b></div></div>'+
 '<div class="panels"><section><h2>Monthly revenue</h2>'+graph(vals,data.prediction)+'<p><b style="color:var(--lav)">● Sample revenue</b> &nbsp; <b class="status">┄ Forecast</b></p><p>Selected model &nbsp; <strong>'+data.winner+'</strong><br>Validation R² &nbsp; '+scores+'</p><p class="warn">Both scores are negative on this sample. Treat the forecast as a model demonstration.</p></section><section><h2>Revenue by product</h2>'+bars+'</section></div>';
 el('sheet').innerHTML='<table><thead><tr><th>Month</th><th>Units</th><th>Revenue</th></tr></thead><tbody>'+vals.map((v,i)=>'<tr><td>'+month(36-n+i)+'</td><td>'+qty[i]+'</td><td>'+rs(v)+'</td></tr>').join('')+'<tr><td>Jan 26 forecast</td><td>—</td><td>'+rs(data.prediction)+'</td></tr></tbody></table>';
}
el('store').onchange=el('period').onchange=render;
el('reset').onclick=()=>{el('store').selectedIndex=el('period').selectedIndex=0;render()};
render();
