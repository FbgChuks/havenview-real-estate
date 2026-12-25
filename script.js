document.getElementById('navBtn').onclick=()=>document.querySelector('nav').classList.toggle('open');
const L=[["4 Bed Duplex, Lekki Phase 1","duplex","₦180,000,000"],["3 Bed Apartment, Ikoyi","apartment","₦4,500,000 / year"],["5 Bed Duplex, Maitama","duplex","₦320,000,000"],["2 Bed Apartment, Yaba","apartment","₦1,800,000 / year"],["3 Bed Bungalow, Ibadan","bungalow","₦65,000,000"]];
const grid=document.getElementById('grid');
function render(){const q=document.getElementById('q').value.toLowerCase(),t=document.getElementById('type').value;
const rows=L.filter(l=>(t==='all'||l[1]===t)&&l[0].toLowerCase().includes(q));
grid.innerHTML=rows.map(l=>`<article class="card"><h3>${l[0]}</h3><p>${l[1]}</p><strong>${l[2]}</strong></article>`).join('')||'<p>No listings match. Try another search.</p>';}
document.getElementById('q').oninput=render;document.getElementById('type').onchange=render;render();

const bf=document.getElementById('bookForm');
if(bf){bf.onsubmit=e=>{e.preventDefault();const msg=bf.querySelector('.msg');
if(!bf.checkValidity()){msg.textContent='Please complete the highlighted fields correctly.';bf.reportValidity();return;}
msg.textContent='Thank you. Your request has been received and we will confirm shortly.';bf.reset();};}