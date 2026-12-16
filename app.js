(() => {
const root=document.documentElement, toggle=document.getElementById('theme-button'), menu=document.getElementById('themes');
const valid=['lavender','neutral','dark'];
function setTheme(theme){ if(!valid.includes(theme))return;root.dataset.theme=theme;try{localStorage.setItem('rk-theme',theme)}catch{};document.querySelectorAll('[data-theme-choice]').forEach(btn=>{const on=btn.dataset.themeChoice===theme;btn.querySelector('.selected').textContent=on?'✓':'';btn.setAttribute('aria-pressed',String(on))});}
let last='lavender';try{last=localStorage.getItem('rk-theme')||last}catch{};setTheme(valid.includes(last)?last:'lavender');
function close(){menu.hidden=true;toggle.setAttribute('aria-expanded','false')}
toggle.addEventListener('click',()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden));if(!menu.hidden) menu.querySelector('button').focus()});
menu.addEventListener('click',e=>{const btn=e.target.closest('[data-theme-choice]');if(btn){setTheme(btn.dataset.themeChoice);close();toggle.focus()}});
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!toggle.contains(e.target))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){close();toggle.focus()}});
const filters=document.querySelectorAll('.filter'),skills=document.querySelectorAll('.skill');
filters.forEach(btn=>btn.addEventListener('click',()=>{const selected=btn.dataset.filter;filters.forEach(x=>{const active=x===btn;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});skills.forEach(skill=>{skill.hidden=selected!=='all'&&skill.dataset.category!==selected})}));
})();
