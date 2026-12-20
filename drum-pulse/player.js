const el = id => document.getElementById(id);
const video = el('video');
const marks = data.accent_seconds;
const seek = el('seek');
const loop = el('loop');
const canvas = el('wave');
const ctx = canvas.getContext('2d');
let cycleToRepeat = -1;
const cells = Array.from({length:11}, (_, i) => {
  const b = document.createElement('span');
  b.className = 'cell';
  b.textContent = i + 1;
  el('cells').append(b);
  return b;
});
function locate(t) { return marks.filter(mark => mark <= t).length - 1; }
function jump(t) {
  video.currentTime = t;
  cycleToRepeat = locate(t);
  draw();
}
const buttons = marks.map((mark,i) => {
  const b = document.createElement('button');
  b.textContent = mark.toFixed(2).replace('.', ',');
  b.title = 'Акцент ' + (i + 1);
  b.onclick = () => { jump(mark); start(); };
  el('marks').append(b);
  return b;
});
async function start(){
  try { await video.play(); } catch { el('error').textContent = 'Не удалось запустить видео. Попробуйте ещё раз.'; }
}
el('play').onclick = () => video.paused ? start() : video.pause();
video.onclick = el('play').onclick;
video.onplay = () => { el('error').textContent=''; el('play').textContent='Ⅱ Пауза'; };
video.onpause = () => el('play').textContent='▶ Пуск';
video.onerror = () => el('error').textContent='Не удалось загрузить видео.';
video.onloadedmetadata = () => seek.max = video.duration;
el('speed').onchange = e => video.playbackRate = Number(e.target.value);
seek.oninput = () => jump(Number(seek.value));
loop.onchange = () => { cycleToRepeat = locate(video.currentTime); };
function draw(){
  let t = video.currentTime;
  const end = marks[cycleToRepeat+1] ?? video.duration;
  if (loop.checked && !video.paused && t >= end) {
    t = marks[cycleToRepeat] ?? 0;
    video.currentTime = t;
  }
  const i = locate(t);
  const length = i < 0 ? 1 : (marks[i+1] ?? marks[i]+data.cycle_seconds_mean)-marks[i];
  const cell = i < 0 ? -1 : Math.min(10,Math.floor(11*(t-marks[i])/length));
  el('count').textContent = i < 0 ? 'Вступление' : (cell+1)+' / 11';
  el('caption').textContent = i < 0 ? 'До первого акцента' : 'Акцент '+(i+1)+' из '+marks.length;
  cells.forEach((b,j)=>b.classList.toggle('on',j===cell));
  buttons.forEach((b,j)=>b.classList.toggle('active',j===i));
  seek.value = t;
  el('clock').textContent = '0:'+String(Math.floor(t)).padStart(2,'0');
  const w = canvas.clientWidth, h = canvas.clientHeight, dpr = devicePixelRatio || 1;
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
  }
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,w,h);
  const mid=w*.42;
  for(let j=Math.floor(t/.02)-100;j<Math.ceil(t/.02)+130;j++){
    const x=mid+(j*.02-t)*w/2.5;
    if(x<0||x>w||j<0||j>=data.flux.length)continue;
    const bar=Math.max(2,data.flux[j]*h/105);
    ctx.fillStyle=x<=mid?'#f8be74':'#6d9486';
    ctx.fillRect(x,h-bar,Math.max(1,w*.006),bar);
  }
  ctx.fillStyle='#ffdc9e'; ctx.fillRect(mid,0,1,h);
}
video.onended = () => {
  if(loop.checked){jump(marks[cycleToRepeat]??0);start();}
};
function frame(){ draw(); requestAnimationFrame(frame); }
frame();
