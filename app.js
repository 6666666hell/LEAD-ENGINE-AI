const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const icons={
 windows:'<path fill="currentColor" stroke="none" d="M1 4L11 2.6V11H1ZM13 2.3L23 1V11H13ZM1 13H11V21.4L1 20ZM13 13H23V23L13 21.7Z"/>',
 github:'<path d="M9 21c-6 2-5-3-7-3m14 4v-3.8c0-1-.3-1.6-.9-2 3.2-.4 6.5-1.6 6.5-7.1 0-1.5-.6-2.8-1.5-3.8.2-.5.6-2.1-.1-3.8 0 0-1.3-.4-4.1 1.5a15 15 0 0 0-7.8 0C5.3 1.1 4 1.5 4 1.5c-.7 1.7-.3 3.3-.1 3.8a5.7 5.7 0 0 0-1.5 3.8c0 5.5 3.3 6.7 6.5 7.1-.6.4-.9 1.4-.9 2V22"/>',
 out:'<path d="M5 19 19 5M6 5h13v13"/>',play:'<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z" fill="currentColor" stroke="none"/>',
 menu:'<path d="M4 8h16M4 16h16"/>',expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
 table:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M3 15h18M10 9v12"/>',
 chart:'<path d="M4 20v-6m7 6v-9m8 9V8M3 9l5-4 5 1 7-4"/>',spark:'<path d="M10 4Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 2v6m-3-3h6"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 wallet:'<path d="M20 8V6H5a2 2 0 0 1 0-4h13v4M3 4v14q0 3 3 3h14v-5"/><rect x="13" y="10" width="9" height="6" rx="2"/>'}
all('[data-i]').forEach(n=>n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[n.dataset.i]+'</svg>')
$('#download').append($('.primary').cloneNode(true))
const menu=$('.menu')
function toggle(on){$('#menu').classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
menu.onclick=()=>toggle(!$('#menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
const screens=[
 ['base','База лидов','Сравните рейтинг, полноту данных и цену. Откройте готовый сайт прямо из строки.'],
 ['overview','Обзор','Следите за очередью компаний, готовыми сайтами и этапами сделок.'],
 ['import','Импорт','Проверьте строки перед загрузкой таблицы и разберите спорные совпадения.'],
 ['score','Рейтинг','Посмотрите, какие данные повлияли на итоговый балл.'],
 ['priority-second','Приоритеты','Скобка и имя показывают, кто из команды ведёт выбранные компании.'],
 ['request','Передача','Ответственный может одобрить запрос коллеги или оставить лид у себя.'],
 ['library','Макеты','Перейдите от списка компаний к библиотеке сайтов.'],
 ['editor','Редактор','Измените оформление и текст конкретной версии сайта.'],
 ['editor-phone','Мобильный вид','Проверьте, как будет выглядеть страница на телефоне.'],
 ['compare','Версии','Сравните варианты перед показом клиенту.'],
 ['completion','Итог сделки','Сохраните, что ответил клиент, на чём остановились и какова итоговая цена.'],
 ['03-analytics','Аналитика','Изучите воронку, результаты и статистику за выбранный период.'],
 ['08-finance','Финансы','Сверяйте договорённости с реальными поступлениями и расходами.'],
 ['09-advisor','AI Advisor','Разберите итоги работы и выберите следующее действие.'],
 ['12-profile-design','Профиль','Настройте аватар, обложку, цвета и видимые достижения.'],
 ['packaged','Вход','Создайте свой аккаунт на компьютере и сохраните коды восстановления.']]
const dlg=$('dialog'),tabs=$('#tabs')
let current=0,large=0
const pad=n=>String(n).padStart(2,'0'),counter=i=>pad(i+1)+' / '+screens.length
function show(i,big=false){
 i=(i+screens.length)%screens.length
 const [file,name,desc]=screens[i],image=$(big?'#full':'#shot')
 image.src='media/'+file+'.png';image.alt=name+' — '+desc
 if(big){large=i;$('#number').textContent=counter(i);$('#fullTitle').textContent=name;if(!dlg.open)dlg.showModal();return}
 current=i;$('#counter').textContent=counter(i);$('#desc').textContent=desc
 for(const [j,t] of [...tabs.children].entries())t.setAttribute('aria-pressed',j===i)
 const t=tabs.children[i];tabs.scrollLeft=t.offsetLeft-tabs.children[0].offsetLeft-(tabs.clientWidth-t.clientWidth)/2
}
screens.forEach((v,i)=>{const t=document.createElement('button');t.textContent=v[1];t.onclick=()=>show(i);tabs.append(t)})
show(0)
all('[data-shot]').forEach(b=>b.onclick=()=>show(screens.findIndex(s=>s[0]===b.dataset.shot),true))
$('.gallery').onclick=()=>show(current,true)
function step(d){show((dlg.open?large:current)+d,dlg.open)}
all('[data-step]').forEach(b=>b.onclick=()=>step(+b.dataset.step))
$('#close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false);if(dlg.open||$('#screens').contains(e.target)){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}})
for(const el of [$('#full'),$('.gallery')]){let start;el.ontouchstart=e=>start=e.touches[0].pageX;el.ontouchend=e=>{let dx=start-e.changedTouches[0].pageX;if(Math.abs(dx)>55)step(Math.sign(dx))}}
function reveal(){if(['#sync','#install'].includes(location.hash))$(location.hash).open=true}
addEventListener('hashchange',reveal);reveal()
all('a[href="#sync"],a[href="#install"]').forEach(a=>a.addEventListener('click',()=>$(a.hash).open=true))
all('article').forEach(el=>{el.onpointermove=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;el.style.setProperty('--x',100*x+'%');el.style.setProperty('--y',e.clientY-r.top+'px');el.style.setProperty('--tilt',(x-.5)*4+'deg')}})
const canvas=$('#wave'),g=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let w,h,x=0,y=0,px=0,py=0,last=0
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight
 const d=Math.min(1.7,devicePixelRatio)
 canvas.width=w*d;canvas.height=h*d;g.setTransform(d,0,0,d,0,0);draw(0)
}
addEventListener('pointermove',e=>{x=e.clientX/w-.5;y=e.clientY/h-.5})
function draw(t){
 g.clearRect(0,0,w,h);px+=(x-px)*.055;py+=(y-py)*.055
 const mobile=w<680,mid=mobile?410:Math.min(530,409+w*.063)
 g.globalCompositeOperation='lighter'
 for(let side of [-1,1]){
  const edge=side<0?0:w
  const gl=g.createRadialGradient(edge,mid-78,0,edge,mid-78,w*.44)
  gl.addColorStop(0,side<0?'#532fd451':'#5f29d35c');gl.addColorStop(.55,'#39209720');gl.addColorStop(1,'#0c001900')
  g.fillStyle=gl;g.fillRect(0,0,w,h)
  for(let band=0;band<2;band++){
   const grad=g.createLinearGradient(edge,0,edge-side*w*.5,0)
   grad.addColorStop(0,band?'#6562fd':'#985dff');grad.addColorStop(.27,band?'#407af9':'#a375ff');grad.addColorStop(.58,'#864dff88');grad.addColorStop(1,'#421e9300')
   g.strokeStyle=grad
   for(let j=0;j<68;j++){
    const u=j/67,phase=t*.32+side*.85+band*2.7
    g.beginPath()
    for(let k=0;k<=105;k++){
     const a=k/105,xx=edge-side*(a*w*.51-2),b=a+.03*px*side
     const z=Math.sin(6*b+phase*.36+u*2.2)
     const yy=mid+((a-.58)*(band?176:250)+Math.sin(7.7*b+side*.64+phase*.27+u*1.35)*68+(u-.5)*(173*Math.cos(b*5.2+phase*.42)+35)+band*66+z*16+py*36)*(mobile?.61:1)
     if(!k)g.moveTo(xx,yy);else g.lineTo(xx,yy)
    }
    g.lineWidth=j%8===0?.97:.68;g.globalAlpha=(band?.27:.49)*(.42+.58*Math.sin(Math.PI*u));g.stroke()
   }
  }
  g.globalAlpha=1
 }
 for(let i=0;i<190;i++){
   const a=(i*.618034)%1,b=(i*.41421356)%1,r=(i%8===0?1.32:.67)
   g.fillStyle='rgba(186,163,255,'+(.3+.23*Math.cos(t*.56+i))+')'
   if(Math.abs(a-.5)>.28||b<.15)g.fillRect(a*w+px*15,b*h+py*13+Math.sin(i+t*.24)*9,r,r)
 }
 g.globalCompositeOperation='source-over'
}
function tick(time){if(!motion.matches&&!document.hidden&&scrollY<h&&!dlg.open&&time-last>46){draw(time*.001);last=time}requestAnimationFrame(tick)}
resize();addEventListener('resize',resize);requestAnimationFrame(tick)

