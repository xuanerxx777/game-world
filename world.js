'use strict';
const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => [...el.querySelectorAll(sel)];
const projects = [
  { id:'vr', title:'千年活字', en:'Movable Type', type:'VR 文化体验', color:'#3457d6', ink:'#fffdf5',
    line:'古书里的字，飘到眼前了。', action:'选个字', cover:['vr-yard','vr-type'],
    note:'老工坊用木色和纸色，亮蓝色留给能选的字。',
    role:'场景建模、游戏界面、玩法策划、VR 交互流程',
    extra:'与印刷博物馆合作的 VR 毕业设计。',
    gallery:[['vr-type','举起手柄，给汉字分分类。'],['vr-yard','进门前，先看看这座老工坊。'],['vr-book','摊开一页古籍，细看活字。'],['vr-night','在星空里，读一段印刷史。'],['vr-studio','头显、手柄，还有我的工作台。']] },
  { id:'panda', title:'熊猫家园', en:'Panda Home', type:'模拟经营', color:'#9ee3c2',
    line:'喂饱了熊猫，家里多了只小猪。', action:'看看小猪', cover:['panda-feed','panda-room'],
    note:'小屋像敞开的玩具屋。赢来的奖品摆上桌，下次回来还在。',
    extra:'约 96% 的玩家次日再来 · 平均游戏时长约 6 分钟',
    gallery:[['panda-room','今天，先陪熊猫在家待会儿。'],['panda-style','换面墙，铺上喜欢的地板。'],['panda-feed','瞄准！给熊猫送一口竹子。'],['panda-prize','小猪存钱罐，直接摆上桌。']] },
  { id:'tiger', title:'小虎起跳', en:'Lucky Leap', type:'时机挑战', color:'#ffdb57',
    line:'盯住指针……就是现在，跳！', action:'跳一下', cover:['tiger-look','tiger-go'],
    note:'彩球、小虎、刻度排成一列。眼睛看目标，手指等时机。',
    gallery:[['tiger-go','看准刻度，一跃碰头彩。'],['tiger-win','这回，收集到「虎虎生威」！'],['tiger-look','多跳几次，解锁新造型。']] },
  { id:'dice', title:'赶集跳格棋', en:'Dice Run', type:'掷骰走格', color:'#ff8ab2',
    line:'掷骰子，开宝箱。小心后退格！', action:'掷一次', cover:['dice-actions','dice-board'],
    note:'斜着看棋盘，路线一目了然。落在哪格，才知道是进是退。',
    gallery:[['dice-board','把宝箱和前进路线都放进一张棋盘。'],['dice-actions','完成任务，就能再掷一次。']] }
];
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const art = id => 'assets/art/'+id+'.svg';
const shot = id => 'assets/work/'+id+'.webp?v=2';
const colors = p => '--color:'+p.color+';--on:'+(p.ink || '#1b1a16');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const key = 'gameworld.stickers.v2';
let owned = new Set();
try {
 const saved = JSON.parse(localStorage.getItem(key) || '[]');
 owned = new Set(projects.filter(p=>saved.includes(p.id)).map(p=>p.id));
} catch {}
const modal = $('#case');
let project, destroyGame, pageIndex=0, toastTimer, scrollTick, lastOpener, newSticker;
function init(){
 projects.forEach((p,i)=>{
  const num='0'+(i+1);
  $('.tabs').insertAdjacentHTML('beforeend','<a class="tab" style="'+colors(p)+'" href="#'+p.id+'"><span class="num">'+num+'</span>'+p.title+'</a>');
  const photos = p.cover.map(s=>'<span class="shot"><img src="'+shot(s)+'" alt="'+p.gallery.find(g=>g[0]===s)[1]+'"></span>').join('');
  $('.folders').insertAdjacentHTML('beforeend',
   '<div class="marker" id="'+p.id+'"></div><article class="folder" style="'+colors(p)+'" aria-label="'+p.title+'">'+
    '<div class="folder-copy"><div class="kind">'+icon('star')+p.title+'<i></i>'+p.type+'</div><h2 lang="en">'+p.en+'</h2><p>'+p.line+'</p>'+
    '<div class="folder-actions"><button class="btn primary" data-game="'+p.id+'">'+p.action+icon('arrow')+'</button>'+
    '<button class="original" data-original="'+p.id+'">看原作'+icon('arrow')+'</button></div></div>'+
    '<button class="case-pic '+(i===0?'wide':'')+'" data-original="'+p.id+'" aria-label="查看'+p.title+'原作">'+photos+
    '<img class="badge" src="'+art(p.id)+'" alt=""></button></article>');
  $('.stamps').insertAdjacentHTML('beforeend','<button class="stamp" data-game="'+p.id+'"><img src="'+art(p.id)+'" alt="">'+p.title+'</button>');
 });
 updateAlbum();
 $$('.wordmark b').forEach(letter=>{
  const bounce=()=>{
   if(motion.matches || letter.getAnimations().length)return;
   letter.animate([{transform:'none'},{transform:'translateY(-13%) rotate(-4deg)'},{transform:'none'}],{duration:380});
  };
  letter.addEventListener('pointerenter',bounce);
  letter.addEventListener('pointerdown',bounce);
 });
 $$('.random').forEach(button=>button.addEventListener('click',()=>{
   const unseen=projects.filter(p=>!owned.has(p.id));
   const pool=unseen.length ? unseen : projects.filter(p=>p.id!==location.hash.slice(1));
   const pick=pool[Math.floor(Math.random()*pool.length)];
   if(location.hash==='#'+pick.id) $('#'+pick.id).scrollIntoView();
   else location.hash=pick.id;
 }));
 $$('[data-game],[data-original]').forEach(el=>el.addEventListener('click',()=>{
  lastOpener=el;
  openProject(el.dataset.game || el.dataset.original,el.dataset.game?'game':'photos');
 }));
 const updateNav=()=>{
   const top=$('header').offsetHeight+$('.tabs').offsetHeight+12;
   const visible=$$('.marker').filter(a=>a.getBoundingClientRect().top<=top).length-1;
   $$('.tab').forEach((el,i)=>el.classList.toggle('current',i===Math.max(0,visible)));
   const active=['home','works','about','album'].filter(id=>$('#'+id).getBoundingClientRect().top<=innerHeight*.38).pop();
   $$('.nav-link,.collection').forEach(el=>{
    const current=el.hash==='#'+active;
    el.classList.toggle('active',current);
    if(current) el.setAttribute('aria-current','location');else el.removeAttribute('aria-current');
   });
   scrollTick=null;
 };
 const schedule=()=>{ if(!scrollTick) scrollTick=requestAnimationFrame(updateNav); };
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 updateNav();
 if(projects.some(p=>location.hash==='#'+p.id)){
  requestAnimationFrame(()=>$(location.hash).scrollIntoView({behavior:'instant'}));
 }
}
function updateAlbum(){
 $$('.progress').forEach(el=>el.textContent=owned.size+'/4');
 $$('.stamp').forEach((el,i)=>{
  const collected=owned.has(el.dataset.game);
  el.classList.toggle('collected',collected);
  el.setAttribute('aria-label',projects[i].title+(collected?'，已收集，再玩一次':'，去收集'));
 });
 $('.album-hint').textContent=owned.size===4?'贴纸集齐了！谢谢你逛完我的游戏世界。':owned.size?'再逛 '+(4-owned.size)+' 个作品，就能集齐啦。':'打开作品，带走一张贴纸。';
}
function collect(id){
 if(owned.has(id))return;
 owned.add(id);try{localStorage.setItem(key,JSON.stringify([...owned]))}catch{}
 updateAlbum();
 newSticker=id;
}
function showSticker(){
 const id=newSticker;
 if(!id)return;
 newSticker=null;
 const toast=$('.toast');
 toast.innerHTML='<img src="'+art(id)+'" alt="">'+(owned.size===4?'集齐啦！恭喜你逛完我的游戏世界！':'收到了「'+project.title+'」贴纸！ '+owned.size+'/4');
 toast.classList.add('show');clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>toast.classList.remove('show'),1900);
 if(owned.size===4) confetti(document.body);
}
function openProject(id,mode){
 project=projects.find(p=>p.id===id);
 $('.toast').classList.remove('show');
 modal.style.cssText=colors(project);
 $('#project-name').textContent=project.en;
 if(!modal.open){modal.showModal();document.documentElement.classList.add('locked')}
 setMode(mode);
 collect(id);
}
function setMode(mode){
 if(destroyGame)destroyGame();destroyGame=null;
 const game=mode==='game',demo=$('.demo');
 demo.replaceChildren();
 demo.hidden=!game;$('.gallery').hidden=game;$('.credit').hidden=game;
 $$('.modes button').forEach(b=>b.setAttribute('aria-pressed',String(mode===b.dataset.mode)));
 $('.dialog-scroll').scrollTop=0;
 if(game){
   destroyGame = games[project.id](demo);
 }else{
   pageIndex=0;
   $('.gallery').innerHTML='<figure class="original-img"><img alt=""><figcaption aria-live="polite"></figcaption></figure>'+
   '<div class="paging"><button class="prev" aria-label="上一张">'+icon('arrow')+'</button><span></span><button class="next" aria-label="下一张">'+icon('arrow')+'</button></div>';
   $('.prev').onclick=()=>changePhoto(-1);$('.next').onclick=()=>changePhoto(1);
   $('.credit').innerHTML='<div><h3>我的手记</h3><p>'+project.note+'</p>'+
    (project.extra?'<small>'+project.extra+'</small>':'')+'</div>'+
    '<div><h3>我负责</h3><p>'+(project.role||'玩法策划、交互设计、视觉设计')+'</p></div>';
   changePhoto(0);
 }
}
function changePhoto(step){
 const list=project.gallery;
 pageIndex=(pageIndex+step+list.length)%list.length;
 const [src,caption]=list[pageIndex];
 const img=$('.original-img img'); img.src=shot(src);img.alt=project.title+' · '+caption;
 $('.original-img figcaption').textContent=caption;
 $('.paging span').textContent=(pageIndex+1)+' / '+list.length;
}
$$('.modes button').forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-pressed')!=='true') setMode(b.dataset.mode)});
$('.close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
modal.onclose=()=>{
 if(destroyGame) destroyGame();destroyGame=null;
 document.documentElement.classList.remove('locked');$('.demo').replaceChildren();
 showSticker();
 if(lastOpener)lastOpener.focus({preventScroll:true});
};
modal.addEventListener('keydown',e=>{
 if(!$('.gallery').hidden && ['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();changePhoto(e.key==='ArrowRight'?1:-1);
 }
});
let touchStart;
$('.gallery').addEventListener('touchstart',e=>touchStart=e.touches[0],{passive:true});
$('.gallery').addEventListener('touchend',e=>{
 if(!touchStart)return;
 const dx=e.changedTouches[0].clientX-touchStart.clientX,dy=e.changedTouches[0].clientY-touchStart.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>1.7*Math.abs(dy))changePhoto(dx<0?1:-1);
 touchStart=null;
},{passive:true});
const games={};
function confetti(host){
 if(motion.matches)return;
 const wrap=document.createElement('div');wrap.className='confetti';host.append(wrap);
 const palette=['#ffd743','#5f8df7','#ff729b','#f95030','#87e0b8','#fff8de'];
 for(let i=0;i<50;i++){
   const piece=document.createElement('i');
   piece.style.cssText='left:'+Math.random()*100+'%;background:'+palette[i%6]+';--sway:'+(Math.random()*240-120)+'px;animation-delay:'+Math.random()*.35+'s;animation-duration:'+(1.1+Math.random()*.7)+'s';
   wrap.append(piece);
 }
 setTimeout(()=>wrap.remove(),2300);
}
// Game timers are scoped to the open panel.
function clock(){
 const timers = new Set();
 return {
  after(fn,ms){const t=setTimeout(()=>{timers.delete(t);fn()},motion.matches?0:ms);timers.add(t)},
  clear(){timers.forEach(clearTimeout);timers.clear()}
 };
}
function instruction(label){
 return '<div class="directions"><h3>'+label+'</h3><p class="result" role="status"></p></div>';
}
games.vr = root => {
 const rounds=[['三点水','和流动的水有关。','江','灯','明'],['木字旁','就在树干的左边。','枝','活','江'],['日字旁','太阳落山，天色变了。','晚','灯','树']];
 let index=0,answered=false;
 root.innerHTML='<div class="scene vr-scene"><p class="riddle"></p><div class="characters"></div>'+
   '<svg class="pointer" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="77" y1="105" x2="50" y2="50"/></svg>'+
   '<div class="vr-found" hidden><img src="'+shot('vr-type')+'" alt="实机中用手柄选字的画面"><span>实机记录</span></div></div>'+
   '<div class="controls">'+instruction('把蓝光移到字上')+'<button class="btn primary vr-next">换一题</button></div>';
 const scene=$('.scene',root), line=$('.pointer line',root), next=$('.vr-next',root),info=$('.result',root);
 function aim(px,py){
  const b=scene.getBoundingClientRect();
  line.setAttribute('x2',100*(px-b.left)/b.width);line.setAttribute('y2',100*(py-b.top)/b.height);
 }
 scene.onpointermove=e=>aim(e.clientX,e.clientY);
 const playRound=()=>{
  answered=false;
  scene.classList.remove('flipped');
  const [radical,hint,answer,...others]=rounds[index];
  const arr=[...others];arr.splice([1,2,0][index],0,answer);
  $('.riddle').textContent='哪个字带有'+radical+'？';
  $('.characters').innerHTML=arr.map(c=>'<button class="block">'+c+'</button>').join('');
  $('.vr-found').hidden=true;
  $('.directions h3').textContent='把蓝光移到字上';
  next.textContent='换一题';
  info.textContent='点一下，选出你的答案。';
  $$('.block').forEach(b=>{
    b.onfocus=()=>{const bounds=b.getBoundingClientRect();aim(bounds.x+bounds.width/2,bounds.y+bounds.height/2)};
    b.onclick=()=>{
     if(answered)return;
     if(b.textContent!==answer){
      info.textContent='再想想，'+hint;
      b.classList.add('miss');b.onanimationend=()=>b.classList.remove('miss');
      return;
     }
     answered=true;scene.classList.add('flipped');
     $('.vr-found').hidden=false;
     $('.directions h3').textContent='找到了，就是「'+answer+'」！';
     info.textContent='这是我在工坊里设计的选字界面。';next.textContent='再选一个';
     next.focus({preventScroll:true});
    };
  });
 };
 next.onclick=()=>{index=(index+1)%rounds.length;playRound()};
 playRound();
};
games.panda = root => {
 root.innerHTML='<div class="scene house">'+
  '<div class="room"><img src="'+shot('panda-room')+'" alt="熊猫的暖色小屋"><img class="bank" src="'+art('pig')+'" alt="桌子上的小猪存钱罐" hidden></div>'+
  '<div class="surprise"><button class="package" aria-label="打开礼物"><span>?</span><img src="'+art('pig')+'" alt="小猪存钱罐"></button></div>'+
  '</div><div class="controls">'+instruction('熊猫吃饱了！')+'<button class="btn primary open-pig">拆礼物</button></div>';
 let step=0;
 const btn=$('.open-pig'), gift=$('.package'),result=$('.result'),bank=$('.bank'),title=$('.directions h3');
 function show(){
  $('.surprise').hidden=step===2;bank.hidden=step!==2;
  gift.classList.toggle('turned',step===1);
  title.textContent=['熊猫吃饱了！','原来是只小猪存钱罐！','桌上多了个小伙伴。'][step];
  result.textContent=['刚赢的礼物，拆开看看？','给它找个地方安家吧。','刚刚那一局，留在了家里。'][step];
  gift.setAttribute('aria-label',step===0?'打开礼物':'把小猪放上桌');
  btn.textContent=['拆礼物','放上桌','再来一次'][step];
  if(step===2){confetti($('.house'));btn.focus({preventScroll:true})}
 }
 btn.onclick=gift.onclick=()=>{step=(step+1)%3;show()};
 show();
};
games.tiger = root => {
 root.innerHTML='<div class="scene sky">'+
  '<div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div>'+
  '<div class="balloon"><b>福</b></div><div class="jump-shadow"></div><div class="podium"></div>'+
  '<img class="jumper" src="'+art('tiger')+'" alt="小虎"><div class="wish" hidden>虎虎生威</div>'+
  '<div class="gauge"><span class="needle"></span></div></div>'+
  '<div class="controls">'+instruction('指针到绿色时，跳！')+'<button class="btn primary jump">起跳 ↑</button></div>';
 const jump=$('.jump'), result=$('.result'), hero=$('.jumper'), scene=$('.sky'), needle=$('.needle'), ball=$('.balloon'),wish=$('.wish');
 let busy=false,frame,position=50,wins=0;
 const timer=clock(),words=['虎虎生威','如虎添翼','生龙活虎','大吉大利'];
 result.textContent=motion.matches?'点一下，让小虎碰个头彩。':'看准时机，碰一碰头顶的福球。';
 function move(t){
  position=50+46*Math.sin(t*.00275);
  needle.style.left=position+'%';
  frame=requestAnimationFrame(move);
 }
 if(!motion.matches)frame=requestAnimationFrame(move);
 jump.onclick=()=>{
  if(busy)return;
  busy=true;cancelAnimationFrame(frame);
  const win=Math.abs(position-50)<=17;
  jump.setAttribute('aria-disabled','true');
  const height=scene.clientHeight*(win ? .285 : .165),drift=(position-50)*.85;
  wish.hidden=true;ball.classList.remove('hit');
  if(!motion.matches)hero.animate([
    {transform:'translateY(0) scale(1)'},{transform:'translateY(7%) scale(1.08,.86)',offset:.12,easing:'cubic-bezier(.23,.72,.38,1)'},
    {transform:'translate('+drift+'px,-'+height+'px) rotate(-7deg)',offset:.55,easing:'cubic-bezier(.49,0,.77,.42)'},
    {transform:'translateY(0) scale(1.07,.9)',offset:.94},{transform:'none'}
   ],{duration:930});
  timer.after(()=>{
   if(win){
    ball.classList.add('hit');confetti(scene);
    const word=words[wins++%words.length];
    wish.hidden=false;wish.textContent=word;result.textContent='碰到头彩啦！收下「'+word+'」。';
   }else result.textContent=position<33?'差一点！等指针再往中间走一点。':'擦肩而过！瞄准绿色再试试。';
  },450);
  timer.after(()=>{
    busy=false;jump.removeAttribute('aria-disabled');jump.textContent='再跳一次';
    if(!motion.matches)frame=requestAnimationFrame(move);
  },1100);
 };
 return ()=>{cancelAnimationFrame(frame);timer.clear()};
};
games.dice = root => {
 const route=[[0,0],[1,0],[2,0],[3,0],[4,0],[4,1],[4,2],[4,3],[3,3],[2,3],[1,3],[0,3],[0,2],[0,1]];
 const special={0:'起点',2:'宝箱',4:'退 1',6:'宝箱',9:'退 2',11:'宝箱',13:'退 1'};
 const box='<svg viewBox="0 0 64 54" aria-hidden="true"><g stroke="#2b2113" stroke-width="4" stroke-linejoin="round"><path fill="#ffaf35" d="M5 25V16Q5 3 18 3H46Q59 3 59 16V25Z"/><path d="M6 25H58V50H6Z" fill="#ff8631"/><path d="M20 4V50M44 4V50" stroke="#ffe56e" stroke-width="7"/><path d="M5 23H59"/><path fill="#fff383" d="M25 18H39V33H25Z"/></g></svg>';
 root.innerHTML='<div class="scene board-scene"><div class="board">'+route.map(([x,y],n)=>{
    const type=special[n]||'';
    return '<div class="tile '+(type==='宝箱'?'treasure':type?'special':'')+'" style="grid-area:'+(y+1)+' / '+(x+1)+'">'+(type==='宝箱'?box:type || '<i></i>')+'</div>'
  }).join('')+'<div class="board-center"><button class="die" aria-label="掷骰子">'+('<b></b>'.repeat(9))+'</button><span class="score">宝箱 × 0</span></div>'+
  '<div class="pawn">'+icon('smile')+'</div></div></div>'+
  '<div class="controls">'+instruction('能走到宝箱那格吗？')+'<button class="btn primary roll">掷骰子</button></div>';
 const pawn=$('.pawn'),die=$('.die'),roll=$('.roll'),score=$('.score'),result=$('.result'),timer=clock();
 let pos=0,boxes=0,busy=false;
 const faces=['4','08','048','0268','02468','023568'];
 function face(n){
   $$('b',die).forEach((b,i)=>b.style.opacity=faces[n-1].includes(i)?1:0);
   die.setAttribute('aria-label',n+' 点，再掷一次');
 }
 function place(){
   const [x,y]=route[pos];
   pawn.style.left=(10+x*20)+'%';pawn.style.top=(12.5+y*25)+'%';
   if(!motion.matches)pawn.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-85%) scale(1.09)'},{transform:'translate(-50%,-50%)'}],{duration:185});
 }
 function finish(){
   busy=false;roll.removeAttribute('aria-disabled');die.removeAttribute('aria-disabled');roll.textContent='再掷一次';
 }
 function go(){
   if(busy)return;
   busy=true;roll.setAttribute('aria-disabled','true');die.setAttribute('aria-disabled','true');
   const n=Math.floor(Math.random()*6)+1;
   result.textContent='猜猜是几点？';
   if(!motion.matches)die.animate([{transform:'rotate(0)'},{transform:'rotate(350deg) scale(1.18)'},{transform:'rotate(720deg)'}],{duration:465});
   for(let i=0;i<5;i++)timer.after(()=>face(1+Math.floor(Math.random()*6)),i*72);
   timer.after(()=>{
    face(n);result.textContent='掷出 '+n+' 点，向前走 '+n+' 格！';
    let left=n;
    function step(){
      pos=(pos+1)%route.length;place();
      if(--left>0){timer.after(step,225);return}
      const type=special[pos]||'';
      if(type==='宝箱'){
       boxes++;score.textContent='宝箱 × '+boxes;result.textContent='打开宝箱！这一路捡到 '+boxes+' 个啦。';confetti($('.board-scene'));finish();
      }else if(type.startsWith('退')){
       const back=Number(type.at(-1));result.textContent='哎呀，踩到后退格。往回走 '+back+' 格！';
       let b=back;
       const reverse=()=>{pos=(pos-1+route.length)%route.length;place();if(--b>0)timer.after(reverse,240);else finish()};
       timer.after(reverse,470);
      }else{
       result.textContent=pos===0?'绕了一圈，又回到起点啦！':'走了 '+n+' 格，平稳落地。再试一次？';finish();
      }
    }
    timer.after(step,200);
   },445);
 }
 face(5);place();die.onclick=roll.onclick=go;
 result.textContent='掷出点数，看看会落在哪儿。';
 return timer.clear;
};

init();
