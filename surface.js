const surface=document.getElementById('surface');
let mode=0;
function plot(){
 const {exp,cos,hypot,sin}=Math;
 const g=(x,y,w)=>exp(-(x*x+y*y)*w);
 const grid=Array.from({length:47},(_,i)=>Array.from({length:69},(_,j)=>{
   const x=j/34-1,y=i/23-1;
   const z=mode===0?226*g(x+.21,y+.23,3.9)+127*g(x-.65,y-.49,6)-44*g(x+.74,y-.44,5)+11*sin(4*y+x*4):mode===1?77+62*cos(4*x-2*y)+39*sin(4*y+x):80+94*cos(hypot(x,y)*6.5)*g(x,y,.86);
   return [(305+x*166-y*123).toFixed(1),(305+y*72+x*55-z).toFixed(1)];
 }));
 let s='<defs><linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="180" y1="75" x2="400" y2="401"><stop stop-color="#b5ec55"/><stop offset=".48" stop-color="#4ac693"/><stop offset="1" stop-color="#899afe"/></linearGradient><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".95" fill="currentColor" opacity=".18"/></pattern></defs><rect x="10" y="8" width="595" height="425" fill="url(#dots)"/>';
 for(const [x,y] of [[24,30],[586,30],[24,412],[586,412]])s+='<path d="M'+(x-6)+' '+y+'h12m-6 -6v12" stroke="currentColor" opacity=".5"/>';
 for(let i=0;i<grid.length;i++){
  const row=grid[i],prev=grid[i-1];
  if(i){
   const quad='M'+prev.join(' ')+'L'+row.slice().reverse().join(' ')+'Z';
   s+='<path d="'+quad+'" fill="var(--bg)"/><path d="'+quad+'" fill="url(#ink)" opacity=".1"/>';
   s+='<path fill="none" stroke="url(#ink)" opacity=".65" stroke-width=".76" d="'+row.map((p,j)=>'M'+prev[j]+'L'+p).join('')+'"/>';
  }
  s+='<path d="M'+row.join(' ')+'" fill="none" stroke="url(#ink)" stroke-width="'+(i%5===0?'1.7':'1.1')+'"/>';
 }
 for(const [i,j] of [[18,26],[35,51],[30,12]])s+='<g transform="translate('+grid[i][j]+')"><circle r="10" class="pin" fill="none" stroke="var(--hi)"/><circle r="5" fill="var(--hi)" stroke="var(--bg)" stroke-width="2"/></g>';
 surface.innerHTML=s;
 const title=['Response surface','Sine wave','Radial ripple'][mode];
 document.getElementById('plotTitle').textContent='Fig. 0'+(mode+1)+' / '+title;
 surface.setAttribute('aria-label','Mathematical illustration. '+title);
}
document.getElementById('redraw').onclick=()=>{mode=(mode+1)%3;plot()};
plot();
