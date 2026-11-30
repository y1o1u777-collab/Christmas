(() => {
 const cfg=window.storyConfig, sky=document.getElementById('sky');
 const scenes=[...document.querySelectorAll('.scene')]; let busy=false, idx=0;
 document.getElementById('siteTitle').innerHTML=cfg.title.replace('Christmas Tree','Christmas Tree');
 document.getElementById('acceptedMessage').textContent=cfg.ending.acceptedMessage;
 document.getElementById('waitingMessage').textContent=cfg.ending.waitingMessage;
 document.getElementById('finalHeading').textContent=cfg.stories[4].title;
 document.getElementById('finalMessage').textContent=cfg.stories[4].message;
 // Stars: restrained particle count, no continuous heavy canvas loop.
 for(let i=0;i<115;i++){const s=document.createElement('i');s.className='star';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.width=s.style.height=(Math.random()*2.2+1)+'px';s.style.setProperty('--t',(Math.random()*2+1)+'s');sky.appendChild(s)}
 function meteor(){if(document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const m=document.createElement('i');m.className='meteor';m.style.left=(Math.random()*90+5)+'%';m.style.top=(Math.random()*45)+'%';sky.appendChild(m);setTimeout(()=>m.remove(),4200)}setInterval(meteor,7000);
 function show(id){scenes.forEach(s=>{s.classList.remove('active');s.style.display='none'});const el=document.getElementById(id);el.style.display='flex';el.classList.add('active');}
 function transition(to, callback){if(busy)return;busy=true;const current=document.querySelector('.scene.active');const tl=gsap.timeline({onComplete:()=>{show(to);if(callback)callback();gsap.fromTo(document.querySelector('.scene.active'),{opacity:0,y:12},{opacity:1,y:0,duration:.7,ease:'power2.out',onComplete:()=>busy=false})}});tl.to(current,{opacity:0,y:-10,duration:.45,ease:'power2.in'});}
 document.getElementById('start').addEventListener('click',()=>transition('friends',()=>gsap.from('.dogs img',{y:35,opacity:0,stagger:.12,duration:.8,ease:'back.out(1.4)'})));
 document.getElementById('begin').addEventListener('click',()=>{gsap.to('#tree',{rotation:2,duration:1.1,ease:'sine.inOut',transformOrigin:'50% 90%'});transition('story',()=>renderStory(0))});
 function renderStory(n){idx=n;const d=cfg.stories[n];document.getElementById('storyNumber').textContent='STORY '+(n+1);document.getElementById('storyHeading').textContent=d.title;document.getElementById('storyMessage').textContent=d.message;gsap.fromTo('.story-card',{scale:.97,opacity:0},{scale:1,opacity:1,duration:.5,ease:'power2.out'});}
 document.getElementById('back').addEventListener('click',()=>{if(busy)return;if(idx===0){transition('friends')}else renderStory(idx-1)});
 document.getElementById('next').addEventListener('click',()=>{if(busy)return;if(idx<3){renderStory(idx+1)}else transition('final')});
 // Final scene Back routes to the last story (the road), so no story is skipped.
 document.getElementById('final').insertAdjacentHTML('beforeend','<nav class="nav final-nav"><button id="finalBack">BACK</button></nav>');
 document.getElementById('finalBack').addEventListener('click',()=>transition('story',()=>renderStory(3)));
 document.getElementById('yes').addEventListener('click',()=>transition('yesEnding',()=>gsap.from('.bear',{y:35,opacity:0,duration:.8,ease:'back.out(1.4)'})));
 document.getElementById('pause').addEventListener('click',()=>transition('pauseEnding',()=>gsap.from('.pause-text',{opacity:0,y:10,duration:.8})));
 document.querySelectorAll('.restart').forEach(b=>b.addEventListener('click',()=>transition('opening')));
 window.addEventListener('resize',()=>{});
 const load=document.getElementById('loading');window.addEventListener('load',()=>{setTimeout(()=>{load.style.opacity=0;setTimeout(()=>load.remove(),550)},400)});
})();
