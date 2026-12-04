const canvas=document.getElementById("gameCanvas");
const ctx=canvas.getContext("2d");
const scoreEl=document.getElementById("score");
const statusEl=document.getElementById("gameStatus");
const startBtn=document.getElementById("startBtn");
let player={x:280,y:315,w:40,h:18,speed:6};
let blocks=[],score=0,running=false,keys={},lastSpawn=0,lastTime=0,raf=0;
function reset(){player.x=280;blocks=[];score=0;scoreEl.textContent="0";lastSpawn=0;lastTime=0}
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.strokeStyle="#18223a";ctx.lineWidth=1;
 for(let x=0;x<600;x+=30){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,360);ctx.stroke()}
 for(let y=0;y<360;y+=30){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(600,y);ctx.stroke()}
 ctx.fillStyle="#8fe8d4";ctx.shadowColor="#8fe8d4";ctx.shadowBlur=16;
 ctx.beginPath();ctx.roundRect(player.x,player.y,player.w,player.h,5);ctx.fill();ctx.shadowBlur=0;
 blocks.forEach(b=>{ctx.fillStyle="#a58bff";ctx.shadowColor="#a58bff";ctx.shadowBlur=12;ctx.beginPath();ctx.roundRect(b.x,b.y,b.w,b.h,4);ctx.fill();ctx.shadowBlur=0});
}
function endGame(){running=false;cancelAnimationFrame(raf);statusEl.textContent=`Game over — score: ${score}. Try again!`;startBtn.textContent="Play again";draw()}
function loop(t){
 if(!running)return;
 const dt=Math.min((t-lastTime)/16.67||1,2);lastTime=t;
 if(keys.ArrowLeft||keys.a||keys.A)player.x-=player.speed*dt;
 if(keys.ArrowRight||keys.d||keys.D)player.x+=player.speed*dt;
 player.x=Math.max(0,Math.min(canvas.width-player.w,player.x));
 if(t-lastSpawn>650){blocks.push({x:Math.random()*565,y:-20,w:20+Math.random()*22,h:18+Math.random()*12,s:2.2+Math.random()*1.8+score*.025});lastSpawn=t}
 blocks.forEach(b=>b.y+=b.s*dt);
 blocks=blocks.filter(b=>b.y<380);
 for(const b of blocks){if(player.x<b.x+b.w&&player.x+player.w>b.x&&player.y<b.y+b.h&&player.y+player.h>b.y){endGame();return}}
 score+=Math.floor(dt);scoreEl.textContent=score;
 draw();raf=requestAnimationFrame(loop)
}
function start(){cancelAnimationFrame(raf);reset();running=true;statusEl.textContent="Avoid the falling blocks!";startBtn.textContent="Restart";raf=requestAnimationFrame(loop)}
startBtn.addEventListener("click",start);
window.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault();keys[e.key]=true});
window.addEventListener("keyup",e=>keys[e.key]=false);
function hold(id,key){const el=document.getElementById(id);el.addEventListener("pointerdown",e=>{e.preventDefault();keys[key]=true});["pointerup","pointerleave","pointercancel"].forEach(ev=>el.addEventListener(ev,()=>keys[key]=false))}
hold("leftBtn","ArrowLeft");hold("rightBtn","ArrowRight");
document.getElementById("year").textContent=new Date().getFullYear();
draw();
