const styleButton=document.querySelector('.theme');
function applyTheme(light){
 document.documentElement.classList.toggle('light',light);
 styleButton.textContent=light?'☾':'☼';
 styleButton.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');
}
try{applyTheme(localStorage.getItem('portfolioTheme')==='light')}catch{applyTheme(false)}
styleButton.onclick=()=>{
 const light=!document.documentElement.classList.contains('light');
 applyTheme(light);
 try{localStorage.setItem('portfolioTheme',light?'light':'dark')}catch{}
};
