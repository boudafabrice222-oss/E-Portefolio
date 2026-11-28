// Menu mobile
const btn=document.querySelector('.menu-btn'),list=document.querySelector('nav ul');
if(btn&&list){btn.addEventListener('click',()=>{const o=list.classList.toggle('open');btn.setAttribute('aria-expanded',o)})}

// Arrière-plan : carrés qui s’allument sur la grille
const bg=document.getElementById('bg');
if(bg){const c=56,cols=Math.ceil(innerWidth/c)+2,rows=Math.ceil(innerHeight/c)+2;
  for(let k=0;k<18;k++){const d=document.createElement('div');d.className='cell';
    d.style.left=Math.floor(Math.random()*cols)*c+'px';d.style.top=Math.floor(Math.random()*rows)*c+'px';
    d.style.animationDelay=Math.random()*6+'s';d.style.animationDuration=4+Math.random()*4+'s';bg.appendChild(d)}}

// Apparition au défilement
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach((n,i)=>{n.style.animationDelay=(i%4)*90+'ms';io.observe(n)});

// Texte qui s’écrit (page d’accueil)
const el=document.getElementById('typed');
if(el){const words=['la cybersécurité et le SIEM','les réseaux informatiques','l’administration système','la programmation'];
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=words[0]}
  else{let w=0,i=0,del=false;(function tick(){const t=words[w];el.textContent=t.slice(0,i);
    if(!del&&i<t.length){i++;setTimeout(tick,70)}else if(!del){del=true;setTimeout(tick,1500)}
    else if(i>0){i--;setTimeout(tick,35)}else{del=false;w=(w+1)%words.length;setTimeout(tick,300)}})()}}

// Formulaire : ouvre la messagerie avec le message prêt
const form=document.getElementById('contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();
  const n=form.nom.value.trim(),m=form.email.value.trim(),t=form.message.value.trim();
  location.href='mailto:boudafabrice222@gmail.com?subject='+encodeURIComponent('Contact portfolio – '+n)+'&body='+encodeURIComponent(t+'\n\n'+n+'\n'+m)})}
