(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const bar=document.querySelector('.scroll-progress');
 let pending=false;function progress(){const max=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;pending=false;}
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(progress)}},{passive:true});addEventListener('resize',progress);progress();
 if(reduced.matches)return;
 document.querySelectorAll('.hero-left > *').forEach((el,i)=>el.style.setProperty('--i',i));
 const count=(el)=>{const end=Number(el.textContent);if(!Number.isInteger(end)||end<1)return;const start=performance.now();function frame(now){const p=Math.min(1,(now-start)/850);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1&&!reduced.matches)requestAnimationFrame(frame);else el.textContent=end;}requestAnimationFrame(frame)};
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(({target,isIntersecting})=>{if(!isIntersecting)return;target.classList.add('visible');const n=target.querySelector('.stat-info h2');if(n)count(n);observer.unobserve(target)})},{threshold:.12});document.querySelectorAll('section:not(.hero) h2[class$=title],.about-description,.about-details,.stat-card,.skill-group h3,.skill-card,.certificate-card,.project-card,.education-card,.contact-card,.footer-area').forEach(el=>{const siblings=[...el.parentElement.children];el.style.setProperty('--delay',Math.min(siblings.indexOf(el)*65,280)+'ms');el.classList.add('motion-reveal');observer.observe(el)});}
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.querySelectorAll('.skill-card,.stat-card,.certificate-card,.education-card,.contact-card').forEach(el=>{el.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=el.getBoundingClientRect();el.style.setProperty('--rx',`${-(e.clientY-r.top-r.height/2)/r.height*7}deg`);el.style.setProperty('--ry',`${(e.clientX-r.left-r.width/2)/r.width*7}deg`)});el.addEventListener('pointerleave',()=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry')})})}
})();
