(function(){
'use strict';
const button=document.getElementById('soundToggle');
const AudioCtor=window.AudioContext||window.webkitAudioContext;
let context=null,master=null;
let enabled=true;
try{enabled=localStorage.getItem('jojoSound')!=='off';}catch(e){}
function setButton(){
 if(!button)return;
 button.textContent=enabled?'♫ ЗВУК ВКЛ':'♫ ЗВУК ВЫКЛ';
 button.setAttribute('aria-pressed',String(enabled));
 button.title=enabled?'Выключить звуковые эффекты':'Включить звуковые эффекты';
 button.classList.toggle('sound-off',!enabled);
}
function getContext(){
 if(!AudioCtor)return null;
 if(!context){
  context=new AudioCtor();
  master=context.createGain();
  master.gain.value=enabled?.22:0;
  master.connect(context.destination);
 }
 if(context.state==='suspended')context.resume().catch(()=>{});
 return context;
}
function volume(value){return Math.max(.0001,Math.min(.5,value));}
function tone(freq,duration,shape,level,slide){
 const ctx=getContext();if(!ctx||!master||!enabled)return;
 const start=ctx.currentTime,osc=ctx.createOscillator(),amp=ctx.createGain();
 osc.type=shape||'sine';
 osc.frequency.setValueAtTime(Math.max(30,freq),start);
 if(slide)osc.frequency.exponentialRampToValueAtTime(Math.max(30,slide),start+duration);
 amp.gain.setValueAtTime(.0001,start);
 amp.gain.exponentialRampToValueAtTime(volume(level),start+.012);
 amp.gain.exponentialRampToValueAtTime(.0001,start+duration);
 osc.connect(amp);amp.connect(master);osc.start(start);osc.stop(start+duration+.025);
}
function noise(duration,level,filterFreq){
 const ctx=getContext();if(!ctx||!master||!enabled)return;
 const count=Math.max(1,Math.floor(ctx.sampleRate*duration)),buffer=ctx.createBuffer(1,count,ctx.sampleRate),data=buffer.getChannelData(0);
 for(let i=0;i<count;i++)data[i]=(Math.random()*2-1)*(1-i/count);
 const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),amp=ctx.createGain();
 source.buffer=buffer;filter.type='lowpass';filter.frequency.value=filterFreq||1800;
 amp.gain.setValueAtTime(volume(level),ctx.currentTime);
 amp.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration);
 source.connect(filter);filter.connect(amp);amp.connect(master);source.start();source.stop(ctx.currentTime+duration+.02);
}
const sounds={
 move(){tone(390,.065,'triangle',.045,520);},
 capture(){noise(.12,.12,1250);tone(145,.18,'sine',.13,65);tone(760,.045,'square',.025,330);},
 check(){tone(620,.12,'square',.045,470);tone(820,.16,'triangle',.035,680);},
 undo(){tone(500,.08,'sine',.035,280);},
 win(){tone(523,.16,'triangle',.07,659);setTimeout(()=>tone(659,.18,'triangle',.07,784),90);setTimeout(()=>tone(784,.3,'sine',.065,1046),190);},
 lose(){tone(310,.22,'triangle',.07,220);setTimeout(()=>tone(220,.35,'sine',.055,150),120);},
 star(){tone(980,.09,'square',.055,1450);setTimeout(()=>tone(1450,.15,'sine',.055,840),55);noise(.075,.035,3500);},
 barrage(){[0,65,130].forEach((delay,i)=>setTimeout(()=>{tone(135+i*27,.12,'sawtooth',.09,75+i*12);noise(.08,.07,1100);},delay));},
 time(){tone(185,.42,'sawtooth',.075,65);tone(730,.48,'sine',.045,1080);setTimeout(()=>tone(1040,.22,'triangle',.04,520),100);},
 gold(){tone(330,.22,'triangle',.07,660);setTimeout(()=>tone(660,.25,'sine',.045,880),90);},
 heaven(){[523,659,784,1046].forEach((n,i)=>setTimeout(()=>tone(n,.35,'sine',.05,n*1.35),i*65));noise(.2,.025,5200);},
 diamond(){[392,523,659,784].forEach((n,i)=>setTimeout(()=>tone(n,.25,'sine',.045,n*1.2),i*80));},
 bomb(){tone(90,.32,'sawtooth',.18,38);noise(.24,.18,850);setTimeout(()=>tone(510,.08,'square',.05,190),65);},
 crimson(){tone(960,.28,'sine',.065,120);noise(.19,.035,2400);},
 emerald(){[880,1175,1568].forEach((n,i)=>setTimeout(()=>tone(n,.13,'triangle',.045,n*.72),i*55));},
 chariot(){tone(1480,.13,'sawtooth',.04,450);setTimeout(()=>tone(950,.1,'triangle',.045,1750),65);},
 zip(){tone(280,.23,'sawtooth',.045,980);setTimeout(()=>tone(1050,.1,'sine',.04,540),95);}
};
const shouts={
 star:{starFinger:'STAR FINGER!',oraBarrage:'ORA ORA ORA ORA!'},
 stw:{starFinger2:'STAR FINGER!',timeStop:'THE WORLD! TIME STOP!'},
 world:{timeSkip:'MUDA! TIME SKIP!',worldTime:'THE WORLD!'},
 twoh:{heavenStop:'THE WORLD OVER HEAVEN! ZA WARUDO!',heavenRestore:'REALITY REWRITE!'},
 crazy:{restoration:'DORARARA! RESTORE!',crazyPulse:'DORARARA!'},
 killer:{bombTag:'KILLER QUEEN! BOMBA!',sheerHeart:'SHEER HEART ATTACK!'},
 crimson:{epitaph:'KING CRIMSON! EPI TAPH!',timeErase:'KING CRIMSON!'},
 emerald:{emeraldSplash:'EMERALD SPLASH!',emeraldBarrier:'EMERALD BARRIER!'},
 gold:{lifeGiver:'GOLD EXPERIENCE!',goldenGuard:'GOLDEN GUARD!'},
 chariot:{rapier:'SILVER CHARIOT!',armor:'SILVER CHARIOT!'},
 zip:{zipperPull:'STICKY FINGERS! ZIP!',zipperSeal:'STICKY FINGERS!'}
};
function shout(stand,skill){
 if(!enabled||!('speechSynthesis'in window)||!window.SpeechSynthesisUtterance)return;
 const phrase=(shouts[stand]&&shouts[stand][skill])||String(skill||'STAND ABILITY').replace(/([A-Z])/g,' $1').toUpperCase()+'!';
 try{
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(phrase);
  utterance.lang='en-US';utterance.rate=.82;utterance.pitch=stand==='star'||stand==='stw'?1.25:stand==='twoh'?.72:.92;utterance.volume=.95;
  window.speechSynthesis.speak(utterance);
 }catch(e){}
}
function play(name){
 if(!enabled)return;
 getContext();
 const fn=sounds[name]||sounds.star;
 try{fn();}catch(e){}
}
function toggle(){
 enabled=!enabled;
 try{localStorage.setItem('jojoSound',enabled?'on':'off');}catch(e){}
 const ctx=getContext();
 if(master)master.gain.setTargetAtTime(enabled?.22:0,ctx.currentTime,.025);
 setButton();
 if(enabled)play('move');
}
if(button)button.addEventListener('click',toggle);
setButton();
window.JojoAudio={play,shout,toggle,get enabled(){return enabled;},setEnabled(value){enabled=!!value;try{localStorage.setItem('jojoSound',enabled?'on':'off');}catch(e){}const ctx=getContext();if(master)master.gain.setTargetAtTime(enabled?.22:0,ctx.currentTime,.025);setButton();}};
})();