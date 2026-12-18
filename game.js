(function(){
'use strict';
const $=id=>document.getElementById(id);
const files='abcdefgh';
if(typeof Chess==='undefined'){
 $('status').textContent='Не удалось загрузить шахматный движок. Проверь интернет и обнови страницу.';
 return;
}
const glyph={wk:'♔',wq:'♕',wr:'♖',wb:'♗',wn:'♘',wp:'♙',bk:'♚',bq:'♛',br:'♜',bb:'♝',bn:'♞',bp:'♟'};
const ELO_STEPS=[500,700,900,1100,1300,1500,1700,1900,2100,2300,2500];
const STANDS=[
 {id:'star',name:'Star Platinum',icon:'✦',color:'#b9a2ff',tag:'PRECISION / POWER',skills:[
  {id:'starFinger',name:'Star Finger',kind:'strike',range:3,desc:'Выбери вражескую фигуру в радиусе до 3 клеток от особой пешки. Она снимается с доски.',fx:'star',label:'РАДИУС 3'},
  {id:'oraBarrage',name:'ORA ORA BARRAGE',kind:'cone',desc:'Удар по трём клеткам впереди особой пешки: прямо и по диагоналям. Все вражеские фигуры в зоне будут сняты.',fx:'barrage',label:'3 КЛЕТКИ ВПЕРЁД'}
 ]},
 {id:'stw',name:'Star Platinum: The World',icon:'◷',color:'#8cb8ff',tag:'TIME CONTROL',skills:[
  {id:'starFinger2',name:'Star Finger: Impact',kind:'area2',range:3,desc:'Выбери угол области 2×2 в пределах 3 клеток от особой пешки. Все враги внутри области будут поражены.',fx:'time',label:'ОБЛАСТЬ 2×2'},
  {id:'timeStop',name:'TIME STOP',kind:'freeze',blockedTypes:['q','r','b','n'],duration:2,grantMoves:1,desc:'Остановка времени: ты получаешь два шахматных хода подряд, а соперник ограничен пешками и королём на два своих хода.',fx:'time',label:'2 ХОДА СОПЕРНИКА'}
 ]},
 {id:'world',name:'The World',icon:'⌛',color:'#f0c66f',tag:'DOMINANCE',skills:[
  {id:'timeSkip',name:'TIME SKIP',kind:'teleport',range:2,desc:'Перемести особую пешку на любую пустую клетку в радиусе 2 клеток.',fx:'gold',label:'РЫВОК 2'},
  {id:'worldTime',name:'WORLD TIME',kind:'freeze',blockedTypes:['q','r'],duration:1,desc:'Сбивает темп соперника: ферзь и ладьи не могут ходить в его следующий ход. Эффект не блокирует все легальные ответы.',fx:'time',label:'БЛОК ФЕРЗЯ И ЛАДЕЙ'}
 ]},
 {id:'twoh',name:'The World Over Heaven',icon:'◇',color:'#f3edff',tag:'REALITY REWRITE',skills:[
  {id:'heavenStop',name:'HEAVEN TIME STOP',kind:'freeze',blockedTypes:['q','r','b','n'],duration:3,grantMoves:2,desc:'Три шахматных хода подряд для тебя; соперник ограничен пешками и королём на три своих хода.',fx:'heaven',label:'3 ХОДА СОПЕРНИКА'},
  {id:'heavenRestore',name:'HEAVEN RESTORE',kind:'revive',range:8,desc:'Выбери любую ранее потерянную фигуру своей стороны и верни её на пустую клетку.',fx:'heaven',label:'ВОЗВРАТ ФИГУРЫ'}
 ]},
 {id:'crazy',name:'Crazy Diamond',icon:'✧',color:'#ff9bc6',tag:'RESTORATION',skills:[
  {id:'restoration',name:'RESTORATION',kind:'revive',range:1,desc:'Верни последнюю потерянную фигуру своей стороны на пустую клетку рядом с особой пешкой.',fx:'diamond',label:'ВОЗВРАТ ФИГУРЫ'},
  {id:'crazyPulse',name:'CRAZY PULSE',kind:'zoneShield',range:2,desc:'Защитный импульс: все свои фигуры в радиусе 2 клеток от особой пешки нельзя будет взять в следующий ход соперника.',fx:'diamond',label:'ЗОНА 2'}
 ]},
 {id:'killer',name:'Killer Queen',icon:'◉',color:'#ff8a91',tag:'BOMB / TRAP',skills:[
  {id:'bombTag',name:'BOMB TRAP',kind:'trap',range:3,desc:'Поставь невидимую ловушку на пустую клетку. Первая вражеская фигура, наступившая туда, активирует взрыв 2×2.',fx:'bomb',label:'СКРЫТАЯ ЛОВУШКА'},
  {id:'sheerHeart',name:'SHEER HEART ATTACK',kind:'sheer',range:4,desc:'Призови неуязвимую машинку и выбери вражескую фигуру-цель. Она будет приближаться к цели каждый твой ход.',fx:'bomb',label:'АВТОНОМНАЯ ОХОТА'}
 ]},
 {id:'crimson',name:'King Crimson',icon:'⏳',color:'#dc8a9e',tag:'FUTURE / ERASE',skills:[
  {id:'epitaph',name:'EPITAPH',kind:'reveal',desc:'Заранее показывает все клетки, на которые соперник сможет легально сходить следующим ходом.',fx:'crimson',label:'ПРЕДВИДЕНИЕ'},
  {id:'timeErase',name:'TIME ERASE',kind:'teleport',range:2,desc:'Сотри промежуток времени: перемести особую пешку в любую пустую клетку в радиусе 2.',fx:'crimson',label:'РЫВОК 2'}
 ]},
 {id:'hierophant',name:'Hierophant Green',icon:'❖',color:'#76d4b0',tag:'RANGE / BARRIER',skills:[
  {id:'emeraldSplash',name:'EMERALD SPLASH',kind:'line',range:4,desc:'Выбери вражескую фигуру на прямой или диагонали. Изумрудный снаряд поражает первую фигуру на линии.',fx:'emerald',label:'ЛИНИЯ 4'},
  {id:'emeraldBarrier',name:'EMERALD BARRIER',kind:'zoneShield',range:2,desc:'Создай барьер: свои фигуры в радиусе 2 клеток от особой пешки защищены от взятия на следующий ход.',fx:'emerald',label:'ЗОНА 2'}
 ]},
 {id:'gold',name:'Gold Experience',icon:'❋',color:'#e4c66d',tag:'LIFE / CREATION',skills:[
  {id:'lifeGiver',name:'LIFE GIVER',kind:'createPawn',range:1,desc:'Создай дополнительную пешку на пустой соседней клетке. На доске не может быть больше 8 пешек твоего цвета.',fx:'gold',label:'СОЗДАНИЕ ПЕШКИ'},
  {id:'goldenGuard',name:'GOLDEN GUARD',kind:'zoneShield',range:1,desc:'Ожившая энергия защищает все свои фигуры в радиусе 1 клетки от особой пешки на следующий ход соперника.',fx:'gold',label:'ЗОНА 1'}
 ]},
 {id:'silver',name:'Silver Chariot',icon:'➶',color:'#b5c9e8',tag:'SPEED / PRECISION',skills:[
  {id:'rapierThrust',name:'RAPIER THRUST',kind:'line',range:3,desc:'Быстрый выпад по прямой или диагонали. Выбери вражескую фигуру на чистой линии до 3 клеток.',fx:'chariot',label:'ЛИНИЯ 3'},
  {id:'armorRelease',name:'ARMOR RELEASE',kind:'dashShield',range:2,desc:'Сними броню и сделай рывок особой пешкой в пустую клетку до 2 клеток. После рывка она защищена на ход.',fx:'chariot',label:'РЫВОК + ЗАЩИТА'}
 ]},
 {id:'sticky',name:'Sticky Fingers',icon:'⌁',color:'#8ed5ea',tag:'ZIPPER / CONTROL',skills:[
  {id:'zipperPull',name:'ZIPPER PULL',kind:'pull',range:3,desc:'Выбери вражескую фигуру на одной линии с особой пешкой. Она сдвинется на одну клетку ближе к ней, если клетка свободна.',fx:'zip',label:'ПЕРЕМЕЩЕНИЕ 1'},
  {id:'zipperSeal',name:'ZIPPER SEAL',kind:'blockFile',range:3,desc:'Выбери клетку. Соперник не сможет завершить ход на этой вертикали в свой следующий ход.',fx:'zip',label:'БЛОК ВЕРТИКАЛИ'}
 ]}
];
const game=new Chess();
let mode='ai',busy=false,flipped=false,selected=null,legal=[],aiming=null,standOwner='w';
let standBySide={w:'star',b:'world'},standPawn={w:'e2',b:'e7'};
let used={w:{},b:{}},cooldowns={w:{},b:{}},abilityUsedTurn={w:false,b:false},bonusMoves={w:0,b:0},effects=[];
let capturedPieces={w:[],b:[]},reviveChoice={w:null,b:null},log=[],lastMove=null,plyCount=0,heavenCharge={w:0,b:0},ultimateWinner=null,awarded=false,ratingApplied=false;
let playerElo=readNumber('jojoPlayerElo',500),aiElo=readNumber('jojoAiElo',900);
let snapshots=[],annotations=[],markStart=null,toastTimer=null;
function readNumber(key,fallback){try{const n=Number(localStorage.getItem(key));return Number.isFinite(n)&&n>=100?n:fallback;}catch(e){return fallback;}}
function persist(key,value){try{localStorage.setItem(key,String(value));}catch(e){}}
function deep(x){return x==null?x:JSON.parse(JSON.stringify(x));}
function sideName(s){return s==='w'?'белых':'чёрных';}
function other(s){return s==='w'?'b':'w';}
function standFor(s){return STANDS.find(x=>x.id===standBySide[s])||STANDS[0];}
function pawnAnchor(side){const sq=standPawn[side],p=sq&&game.get(sq);return p&&p.color===side?sq:null;}
function pos(s){return {r:8-Number(s[1]),c:files.indexOf(s[0])};}
function square(r,c){return r<0||r>7||c<0||c>7?null:files[c]+(8-r);}
function dist(a,b){const x=pos(a),y=pos(b);return Math.max(Math.abs(x.r-y.r),Math.abs(x.c-y.c));}
function pieceValue(t){return ({p:1,n:3,b:3,r:5,q:9,k:100})[t]||0;}
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2500);}
function status(msg,kind){const el=$('status');el.textContent=msg;el.className='status '+(kind||'');}
function saveSnapshot(){snapshots.push({fen:game.fen(),mode,flipped,standBySide:deep(standBySide),standPawn:deep(standPawn),used:deep(used),cooldowns:deep(cooldowns),abilityUsedTurn:deep(abilityUsedTurn),bonusMoves:deep(bonusMoves),effects:deep(effects),capturedPieces:deep(capturedPieces),log:deep(log),lastMove:deep(lastMove),plyCount,heavenCharge:deep(heavenCharge),ultimateWinner,playerElo,awarded,ratingApplied});if(snapshots.length>120)snapshots.shift();}
function restoreSnapshot(s){game.load(s.fen);mode=s.mode;flipped=s.flipped;standBySide=deep(s.standBySide);standPawn=deep(s.standPawn);used=deep(s.used);cooldowns=deep(s.cooldowns||{w:{},b:{}});abilityUsedTurn=deep(s.abilityUsedTurn);bonusMoves=deep(s.bonusMoves||{w:0,b:0});effects=deep(s.effects);capturedPieces=deep(s.capturedPieces);log=deep(s.log);lastMove=deep(s.lastMove);plyCount=s.plyCount;heavenCharge=deep(s.heavenCharge||{w:0,b:0});ultimateWinner=s.ultimateWinner||null;playerElo=s.playerElo;awarded=s.awarded;ratingApplied=s.ratingApplied;selected=null;legal=[];aiming=null;busy=false;render();status('Последнее действие отменено.','ok');if(window.JojoAudio)window.JojoAudio.play('undo');}
function syncEngineAfterBoardEdit(){const fen=game.fen();if(!game.load(fen))throw new Error('Unable to reload edited chess position: '+fen);}
function baseMoves(){return game.moves({verbose:true});}
function captureSquare(m){return String(m.flags||'').includes('e')?m.to[0]+m.from[1]:m.to;}
function moveAllowedByEffect(m,e){
 const p=game.get(m.from),capSq=captureSquare(m);
 if(e.blockedTypes&&e.blockedTypes.includes(p.type))return false;
 if(e.lockedSquares&&e.lockedSquares.includes(m.from))return false;
 if(e.blockedSquares&&e.blockedSquares.includes(m.to))return false;
 if(e.blockedFiles&&e.blockedFiles.includes(m.to[0]))return false;
 if(e.blockedRanks&&e.blockedRanks.includes(m.to[1]))return false;
 if(e.protectedSquares&&m.captured&&e.protectedSquares.includes(capSq))return false;
 return true;
}
function legalMoves(){
 const all=baseMoves(),active=effects.filter(e=>e.targetSide===game.turn()&&e.remaining>0&&e.type!=='reveal');
 if(!active.length)return all;
 const allowed=all.filter(m=>active.every(e=>moveAllowedByEffect(m,e)));
 if(!allowed.length&&all.length){effects=effects.filter(e=>!active.includes(e));toast('Ограничение снято: иначе не осталось бы легальных ходов.');return all;}
 return allowed;
}
function updateProtectedSquares(mover,from,to){
 effects.forEach(e=>{
  if(e.owner===mover&&e.protectedSquares){
   e.protectedSquares=e.protectedSquares.map(s=>s===from?to:s);
  }
  if(e.owner===mover&&e.lockedSquares){
   e.lockedSquares=e.lockedSquares.map(s=>s===from?to:s);
  }
 });
}
function noteCapture(piece,sq){
 if(!piece||piece.type==='k')return;
 const isStand=standPawn[piece.color]===sq;
 capturedPieces[piece.color].push({piece:deep(piece),square:sq,isStand});
 if(isStand)standPawn[piece.color]=null;
}
function updateStandPawn(mover,from,to){
 if(standPawn[mover]===from)standPawn[mover]=to;
}
function addMoveLog(text,side,kind){log.push({text,side,kind:kind||'move'});}
function expireEffectsAfterMove(mover){
 effects.forEach(e=>{if(e.targetSide===mover)e.remaining--;});
 effects=effects.filter(e=>e.remaining>0);
 Object.keys(cooldowns[mover]||{}).forEach(k=>{if(cooldowns[mover][k]>0){cooldowns[mover][k]--;if(cooldowns[mover][k]===0)used[mover][k]=false;}});
}
function getSkill(side,slot){return standFor(side).skills[slot];}
function isAIMove(){return mode==='ai'&&game.turn()==='b';}
function canUseSkill(side,slot){
 return !busy&&!game.game_over()&&!isAIMove()&&(!used[side][slot]||!(cooldowns[side][slot]>0))&&!abilityUsedTurn[side]&&!!pawnAnchor(side);
}
function nearSquares(anchor,radius,predicate){
 if(!anchor)return [];
 const a=pos(anchor),out=[];
 for(let r=0;r<8;r++)for(let c=0;c<8;c++){const s=square(r,c);if(dist(anchor,s)<=radius&&(!predicate||predicate(s,game.get(s))))out.push(s);}
 return out;
}
function lineInfo(anchor,target){
 if(!anchor||anchor===target)return null;
 const a=pos(anchor),b=pos(target),dr=b.r-a.r,dc=b.c-a.c;
 if(!(dr===0||dc===0||Math.abs(dr)===Math.abs(dc)))return null;
 const sr=Math.sign(dr),sc=Math.sign(dc),steps=Math.max(Math.abs(dr),Math.abs(dc));
 let cells=[];
 for(let i=1;i<=steps;i++){const sq=square(a.r+sr*i,a.c+sc*i);if(!sq)return null;cells.push(sq);}
 return {cells,steps};
}
function skillTargets(skill,side){
 const anchor=pawnAnchor(side);if(!anchor)return [];
 const enemy=other(side),targets=[];
 for(let r=0;r<8;r++)for(let c=0;c<8;c++){
  const s=square(r,c),p=game.get(s),d=dist(anchor,s);
  if(skill.kind==='strike'&&p&&p.color===enemy&&p.type!=='k'&&d<=skill.range)targets.push(s);
  else if((skill.kind==='line'||skill.kind==='pull')&&p&&p.color===enemy&&p.type!=='k'){
   const ln=lineInfo(anchor,s);if(ln&&ln.steps<=skill.range&&(skill.kind!=='pull'||ln.steps>1)&&ln.cells.slice(0,-1).every(q=>!game.get(q)))targets.push(s);
  }else if(skill.kind==='area2'&&d<=skill.range)targets.push(s);
  else if(skill.kind==='area3'&&d<=skill.range)targets.push(s);
  else if(skill.kind==='sheer'&&p&&p.color===enemy&&p.type!=='k'&&d<=skill.range)targets.push(s);
  else if(skill.kind==='teleport'&&d<=skill.range&&!p&&!(game.get(anchor).type==='p'&&(s[1]==='1'||s[1]==='8')))targets.push(s);
  else if(skill.kind==='dashShield'&&d<=skill.range&&!p&&!(game.get(anchor).type==='p'&&(s[1]==='1'||s[1]==='8')))targets.push(s);
  else if(skill.kind==='revive'&&d<=skill.range&&!p&&capturedPieces[side].length&&capturedPieces[side][capturedPieces[side].length-1].piece.type!=='k')targets.push(s);
  else if(skill.kind==='createPawn'&&d<=skill.range&&!p&&s[1]!=='1'&&s[1]!=='8'&&countPieces(side,'p')<8)targets.push(s);
  else if(skill.kind==='protect'&&d<=skill.range&&p&&p.color===side&&p.type!=='k')targets.push(s);
  else if(skill.kind==='lockPiece'&&d<=skill.range&&p&&p.color===enemy&&p.type!=='k')targets.push(s);
  else if(skill.kind==='trap'&&d<=skill.range&&!p)targets.push(s);
  else if(skill.kind==='blockFile'&&d<=skill.range)targets.push(s);
 }
 return targets;
}
function countPieces(side,type){
 let n=0;game.board().forEach(row=>row.forEach(p=>{if(p&&p.color===side&&(!type||p.type===type))n++;}));return n;
}
function area2(anchorCell){
 const p=pos(anchorCell),r=p.r>6?p.r-1:p.r,c=p.c>6?p.c-1:p.c;
 return [square(r,c),square(r+1,c),square(r,c+1),square(r+1,c+1)].filter(Boolean);
}
function area3(center){
 const p=pos(center),out=[];
 for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const s=square(p.r+dr,p.c+dc);if(s)out.push(s);}
 return out;
}
function coneCells(side){
 const anchor=pawnAnchor(side);if(!anchor)return [];
 const p=pos(anchor),forward=side==='w'?-1:1;
 return [square(p.r+forward,p.c),square(p.r+forward,p.c-1),square(p.r+forward,p.c+1)].filter(Boolean);
}
function zoneFriendly(side,radius){
 const anchor=pawnAnchor(side);return nearSquares(anchor,radius,(s,p)=>p&&p.color===side&&p.type!=='k');
}
function isValidTarget(s,skill,side){return skillTargets(skill,side).includes(s);}
function skillReady(side,skill){
 if(skill.kind==='cone')return coneCells(side).some(s=>{const p=game.get(s);return p&&p.color===other(side)&&p.type!=='k';});
 if(skill.kind==='revive')return capturedPieces[side].length>0&&skillTargets(skill,side).length>0;
 if(skill.kind==='zoneShield')return zoneFriendly(side,skill.range).length>0;
 const targets=skillTargets(skill,side);
 if(skill.kind==='area2')return targets.some(s=>area2(s).some(q=>{const p=game.get(q);return p&&p.color===other(side)&&p.type!=='k';}));
 if(skill.kind==='area3')return targets.some(s=>area3(s).some(q=>{const p=game.get(q);return p&&p.color===other(side)&&p.type!=='k';}));
 if(['strike','line','pull','lockPiece','sheer'].includes(skill.kind))return targets.length>0;
 if(['teleport','dashShield','createPawn','blockFile','protect','trap'].includes(skill.kind))return targets.length>0;
 return true;
}
function markSkillUsed(side,slot){
 used[side][slot]=true;cooldowns[side][slot]=4;abilityUsedTurn[side]=true;aiming=null;selected=null;legal=[];
}
function effectAdd(e){effects.push(e);}
function fxName(skill){return skill.fx||standFor(game.turn()).id;}
function playFx(fx,squares,label){
 const layer=$('fxLayer');if(!layer)return;
 if(window.JojoAudio)window.JojoAudio.play(fx);
 const boardWrap=document.querySelector('.board-wrap'),boardFx='fx-board-'+fx;
 if(boardWrap){boardWrap.classList.add(boardFx);setTimeout(()=>boardWrap.classList.remove(boardFx),620);}
 const wrap=document.createElement('div');wrap.className='fx-screen fx-'+fx;
 layer.append(wrap);
 (squares||[]).forEach((sq,i)=>{
  const p=pos(sq),visRow=flipped?7-p.r:p.r,visCol=flipped?7-p.c:p.c;
  const hit=document.createElement('div');hit.className='fx-impact fx-'+fx;
  hit.style.left=(visCol*12.5)+'%';hit.style.top=(visRow*12.5)+'%';
  hit.style.animationDelay=(i*45)+'ms';layer.append(hit);
  setTimeout(()=>hit.remove(),1050);
 });
 if(label){const t=document.createElement('div');t.className='fx-label';t.textContent=label.toUpperCase()+'!';layer.append(t);setTimeout(()=>t.remove(),1500);}
 if(fx==='time'||fx==='heaven'){
  const clock=document.createElement('div');clock.className='time-clock';clock.innerHTML='<div class="time-clock-face"><span>XII</span><i class="hand hour"></i><i class="hand minute"></i><b>TIME<br>STOP</b></div>';
  layer.append(clock);setTimeout(()=>clock.remove(),2200);
 }
 setTimeout(()=>wrap.remove(),1000);
}
function confirmSkill(side,slot,skill,impactSquares){
 markSkillUsed(side,slot);addMoveLog('✦ '+skill.name,side,'skill');playFx(skill.fx,impactSquares||[pawnAnchor(side)],skill.name);if(window.JojoAudio&&window.JojoAudio.shout)window.JojoAudio.shout(standFor(side).id,skill.id);
 saveSnapshot();render();status(skill.name+' активирована. Теперь сделай обычный шахматный ход.','ok');
}
function captureBySkill(side,skill,targets){
 const valid=[...new Set(targets)].filter(s=>{const p=game.get(s);const warded=effects.some(e=>e.targetSide===side&&e.protectedSquares&&e.protectedSquares.includes(s));return p&&p.color!==side&&p.type!=='k'&&!warded;});
 if(!valid.length){toast('В зоне способности нет подходящих фигур.');return false;}
 const before=deep(capturedPieces),oldPawn=deep(standPawn),removed=[];
 valid.forEach(s=>{const p=game.remove(s);if(p){removed.push({square:s,piece:deep(p)});noteCapture(p,s);}});
 syncEngineAfterBoardEdit();
 if(game.in_check()){
  removed.forEach(x=>game.put(x.piece,x.square));syncEngineAfterBoardEdit();capturedPieces=before;standPawn=oldPawn;
  toast('Нельзя: после способности твой король останется под шахом.');return false;
 }
 confirmSkill(side,activeSlot(skill),skill,valid);return true;
}
function activeSlot(skill){return standFor(game.turn()).skills.findIndex(s=>s.id===skill.id);}
function applyEffectSkill(side,slot,skill,effect,impactSquares){
 if(effect.type==='freeze'&&effect.grantMoves)bonusMoves[side]=Math.max(bonusMoves[side]||0,effect.grantMoves);
 effectAdd({owner:side,targetSide:other(side),remaining:effect.remaining||1,ability:skill.name,fx:skill.fx,...effect});
 confirmSkill(side,slot,skill,(impactSquares&&impactSquares.length?impactSquares:[pawnAnchor(side)]).filter(Boolean));return true;
}
function activateTargetedSkill(side,slot,skill,target){
 const anchor=pawnAnchor(side),p=game.get(target),d=dist(anchor,target),enemy=other(side);
 if(!isValidTarget(target,skill,side)){toast('Эта клетка не подходит для способности. Подсветка показывает доступные цели.');return false;}
 if(skill.kind==='strike')return captureBySkill(side,skill,[target]);
 if(skill.kind==='sheer'){
  const targetPiece=game.get(target);if(!targetPiece||targetPiece.color===side||targetPiece.type==='k')return false;
  return applyEffectSkill(side,slot,skill,{type:'sheer',targetSquare:target,haSquare:anchor,remaining:99},[anchor,target]);
 }
 if(skill.kind==='area2'){
  const cells=area2(target);return captureBySkill(side,skill,cells);
 }
 if(skill.kind==='area3'){
  const cells=area3(target);return captureBySkill(side,skill,cells);
 }
 if(skill.kind==='line'){
  const ln=lineInfo(anchor,target);if(!ln)return false;
  const first=ln.cells.find(s=>game.get(s));if(first!==target){toast('На линии есть другая фигура — выстрел попадёт в неё первой.');return first?captureBySkill(side,skill,[first]):false;}
  return captureBySkill(side,skill,[target]);
 }
 if(skill.kind==='pull'){
  const ln=lineInfo(anchor,target),step=ln?ln.cells[0]:null;
  if(!step||game.get(step)){toast('Невозможно подтянуть фигуру: клетка рядом со стендом занята.');return false;}
  const piece=game.remove(target);if(!piece||!game.put(piece,step)){if(piece)game.put(piece,target);syncEngineAfterBoardEdit();toast('На выбранную клетку нельзя переместить эту фигуру.');return false;}
  syncEngineAfterBoardEdit();
  if(game.in_check()){game.remove(step);game.put(piece,target);syncEngineAfterBoardEdit();toast('Такое перемещение оставит короля под шахом.');return false;}
  if(standPawn[enemy]===target)standPawn[enemy]=step;
  lastMove={from:target,to:step};
  capturedPieces[enemy]=capturedPieces[enemy]||[];
  confirmSkill(side,slot,skill,[target,step]);return true;
 }
 if(skill.kind==='teleport'||skill.kind==='dashShield'){
  const piece=game.remove(anchor);if(!piece||!game.put(piece,target)){if(piece)game.put(piece,anchor);syncEngineAfterBoardEdit();return false;}
  syncEngineAfterBoardEdit();
  if(game.in_check()){game.remove(target);game.put(piece,anchor);syncEngineAfterBoardEdit();toast('Рывок оставит короля под шахом.');return false;}
  standPawn[side]=target;lastMove={from:anchor,to:target};
  if(skill.kind==='dashShield')effectAdd({owner:side,targetSide:enemy,remaining:1,ability:skill.name,fx:skill.fx,protectedSquares:[target]});
  confirmSkill(side,slot,skill,[anchor,target]);return true;
 }
 if(skill.kind==='revive'){
  const list=capturedPieces[side],choice=standFor(side).id==='twoh'?reviveChoice[side]:null,record=list.splice(choice==null?list.length-1:choice,1)[0];reviveChoice[side]=null;if(!record)return false;
  if(!game.put(record.piece,target)){list.push(record);toast('Эту фигуру нельзя восстановить на выбранной клетке.');return false;}
  syncEngineAfterBoardEdit();
  if(game.in_check()){game.remove(target);syncEngineAfterBoardEdit();list.push(record);toast('Восстановление оставит короля под шахом.');return false;}
  if(record.isStand)standPawn[side]=target;
  confirmSkill(side,slot,skill,[target]);return true;
 }
 if(skill.kind==='createPawn'){
  if(!game.put({type:'p',color:side},target))return false;
  syncEngineAfterBoardEdit();
  if(game.in_check()){game.remove(target);syncEngineAfterBoardEdit();toast('Создание пешки оставит короля под шахом.');return false;}
  confirmSkill(side,slot,skill,[target]);return true;
 }
 if(skill.kind==='protect'){
  return applyEffectSkill(side,slot,skill,{type:'shield',protectedSquares:[target],remaining:1},[target]);
 }
 if(skill.kind==='lockPiece'){
  return applyEffectSkill(side,slot,skill,{type:'lock',lockedSquares:[target],remaining:1},[target]);
 }
 if(skill.kind==='trap'){
  return applyEffectSkill(side,slot,skill,{type:'trap',trapSquare:target,blockedSquares:[],remaining:99},[target]);
 }
 if(skill.kind==='sheer'){
  const targetPiece=game.get(target);if(!targetPiece||targetPiece.color===side||targetPiece.type==='k')return false;
  return applyEffectSkill(side,slot,skill,{type:'sheer',targetSquare:target,haSquare:anchor,remaining:99},[anchor,target]);
 }
 if(skill.kind==='blockFile'){
  return applyEffectSkill(side,slot,skill,{type:'file',blockedFiles:[target[0]],remaining:1},[target]);
 }
 return false;
}
function activateSkill(slot){
 const side=game.turn(),skill=getSkill(side,slot);
 if(!canUseSkill(side,slot)){toast(!pawnAnchor(side)?'Особая пешка потеряна — стенд не может проявиться.':abilityUsedTurn[side]?'В этом ходу способность уже применена.':'Эта способность уже использована.');return;}
 if(!skillReady(side,skill)){toast('Сейчас для этой способности нет подходящих целей.');return;}
 if(skill.kind==='revive'&&standFor(side).id==='twoh'){
  const list=capturedPieces[side],names={p:'Пешка',n:'Конь',b:'Слон',r:'Ладья',q:'Ферзь'};
  const menu=list.map((x,i)=>(i+1)+'. '+(names[x.piece.type]||x.piece.type.toUpperCase())).join('\n');
  const answer=window.prompt('Какую фигуру вернуть? Введи номер:\n'+menu,String(list.length));
  if(answer===null)return;
  const index=Number(answer)-1;if(!Number.isInteger(index)||index<0||index>=list.length){toast('Неверный номер фигуры.');return;}
  reviveChoice[side]=index;
 }
 if(aiming){aiming=null;render();status('Выбор цели отменён.');return;}
 if(['cone','freeze','reveal','zoneShield'].includes(skill.kind)){
  if(skill.kind==='cone'){
   const targets=coneCells(side).filter(s=>{const p=game.get(s);return p&&p.color===other(side)&&p.type!=='k';});
   if(!targets.length){toast('В трёх клетках перед особой пешкой нет вражеских фигур.');return;}
   captureBySkill(side,skill,targets);return;
  }
  if(skill.kind==='freeze')return applyEffectSkill(side,slot,skill,{type:'freeze',blockedTypes:skill.blockedTypes,remaining:skill.duration||1,grantMoves:skill.grantMoves||0});
  if(skill.kind==='reveal')return applyEffectSkill(side,slot,skill,{type:'reveal',remaining:1});
  if(skill.kind==='zoneShield'){
   const protectedSquares=zoneFriendly(side,skill.range);
   if(!protectedSquares.length){toast('Рядом с особой пешкой нет своих фигур для защиты.');return;}
   return applyEffectSkill(side,slot,skill,{type:'shield',protectedSquares,remaining:1},protectedSquares);
  }
 }
 aiming={side,slot,skill};selected=null;legal=[];render();status('Выбери подсвеченную клетку для '+skill.name+'.','target');
}
function applyBonusMove(side){if((bonusMoves[side]||0)>0&&!game.game_over()){const parts=game.fen().split(' ');parts[1]=side;parts[3]='-';const ok=game.load(parts.join(' '));if(!ok){toast('TIME STOP: не удалось продлить ход — попробуй обычный ход.');bonusMoves[side]=0;return false;}bonusMoves[side]--;return true;}return false;}
function completeMove(from,to){
 if(busy||game.game_over())return;
 const side=game.turn(),allowed=legalMoves();
 if(!allowed.some(m=>m.from===from&&m.to===to)){toast('Такой ход сейчас недоступен.');return;}
 const oldSpecial=standPawn[side],capSq=(()=>{const m=allowed.find(x=>x.from===from&&x.to===to);return captureSquare(m);})();
 let move;
 try{move=game.move({from,to,promotion:'q'});}catch(e){move=null;}
 if(!move){toast('Шахматный движок отклонил ход.');return;}
 if(window.JojoAudio)window.JojoAudio.play(move.captured?'capture':game.in_check()?'check':'move');
 if(move.captured){noteCapture({type:move.captured,color:other(side)},capSq);}
 updateSheerTarget(side,from,to,move.captured?capSq:null);
 const hitHunter=effects.find(e=>e.type==='sheer'&&e.owner!==side&&e.haSquare===to);if(hitHunter)detonateSheer(hitHunter,to);
 const triggered=effects.filter(e=>e.type==='trap'&&e.owner!==side&&e.trapSquare===to);
 triggered.forEach(e=>{effects=effects.filter(x=>x!==e);const c=pos(to),cells=[square(c.r,c.c),square(c.r+1,c.c),square(c.r,c.c+1),square(c.r+1,c.c+1)].filter(Boolean);detonateCells(e.owner,cells,'BOMB TRAP');});
 updateProtectedSquares(side,from,to);updateStandPawn(side,from,to);
 if(standPawn[other(side)]===capSq&&move.captured)standPawn[other(side)]=null;
 lastMove={from,to};plyCount++;if(standBySide[side]==='twoh')heavenCharge[side]++;addMoveLog(move.san,side,'move');
 expireEffectsAfterMove(side);abilityUsedTurn[other(side)]=false;applyBonusMove(side);
 selected=null;legal=[];aiming=null;
 saveSnapshot();render();afterMove(side);
}
function afterMove(mover){
 if(game.game_over()){finishGame();return;}
 advanceSheerHeart(mover);
 if(mode==='ai'&&game.turn()==='b'){busy=true;status('Компьютер выбирает ход…');setTimeout(aiTurn,420);return;}
 status(game.in_check()?'ШАХ! Найди ответ.':'Ход '+sideName(game.turn())+'.','ok');
}
function evalPosition(position,side){
 const values={p:100,n:315,b:330,r:500,q:900,k:0};let score=0;
 position.board().forEach((row,r)=>row.forEach((p,c)=>{
  if(!p)return;const sign=p.color===side?1:-1;score+=sign*(values[p.type]||0);
  const center=3.5-(Math.abs(3.5-r)+Math.abs(3.5-c))/2;
  if(p.type!=='k')score+=sign*center*(p.type==='p'?4:2);
 }));
 if(position.turn()!==side&&position.in_check())score-=35;
 return score;
}
function aiChooseMove(){
 const moves=legalMoves();if(!moves.length)return null;
 if(aiElo<=500)return moves[Math.floor(Math.random()*moves.length)];
 const scored=moves.map(m=>{
  const test=new Chess(game.fen());test.move({from:m.from,to:m.to,promotion:'q'});
  let score=evalPosition(test,'b');
  if(m.captured)score+=pieceValue(m.captured)*3;
  if(test.in_check())score-=18;
  return {move:m,score:score+(Math.random()*.8)};
 }).sort((a,b)=>b.score-a.score);
 const count=aiElo<=700?14:aiElo<=900?11:aiElo<=1100?8:aiElo<=1300?6:aiElo<=1500?4:aiElo<=1900?2:1;
 const top=scored.slice(0,Math.min(count,scored.length));
 return top[Math.floor(Math.random()*top.length)].move;
}
function aiTrySkill(){
 const side='b',stand=standFor(side);
 if(abilityUsedTurn.b||!pawnAnchor('b'))return false;
 for(let slot=0;slot<2;slot++){
  if(used.b[slot])continue;
  const skill=stand.skills[slot],targets=skillTargets(skill,side);
  if(['strike','line','area2','area3'].includes(skill.kind)&&targets.length){
   let best=null,bestScore=-1;
   targets.forEach(s=>{
    let cells=skill.kind==='area2'?area2(s):skill.kind==='area3'?area3(s):[s];
    let score=cells.reduce((v,q)=>{const p=game.get(q);return v+(p&&p.color==='w'&&p.type!=='k'?pieceValue(p.type):0);},0);
    if(score>bestScore){bestScore=score;best=s;}
   });
   if(best&&bestScore>0){if(skill.kind==='strike'||skill.kind==='line')activateTargetedSkill(side,slot,skill,best);else activateTargetedSkill(side,slot,skill,best);return true;}
  }
  if(skill.kind==='cone'){
   const hits=coneCells(side).filter(s=>{const p=game.get(s);return p&&p.color==='w'&&p.type!=='k';});
   if(hits.length){captureBySkill(side,skill,hits);return true;}
  }
  if(skill.kind==='freeze'&&!effects.some(e=>e.owner==='b')){
   applyEffectSkill(side,slot,skill,{type:'freeze',blockedTypes:skill.blockedTypes,remaining:skill.duration||1,grantMoves:skill.grantMoves||0});return true;
  }
  if(skill.kind==='reveal'){applyEffectSkill(side,slot,skill,{type:'reveal',remaining:1});return true;}
  if(skill.kind==='zoneShield'&&zoneFriendly(side,skill.range).length>1){
   applyEffectSkill(side,slot,skill,{type:'shield',protectedSquares:zoneFriendly(side,skill.range),remaining:1});return true;
  }
 }
 return false;
}
function detonateCells(owner,cells,label){
 const removed=[];
 [...new Set(cells)].forEach(sq=>{const p=game.get(sq);if(p&&p.color!==owner&&p.type!=='k'){const piece=game.remove(sq);if(piece){removed.push(sq);noteCapture(piece,sq);}}});
 if(removed.length){syncEngineAfterBoardEdit();addMoveLog('✦ '+label,owner,'skill');playFx('bomb',removed,label);render();}
}
function updateSheerTarget(mover,from,to,capturedSquare){
 effects.slice().forEach(h=>{
  if(h.type!=='sheer'||h.owner===mover)return;
  if(h.targetSquare===from)h.targetSquare=to;
  else if(capturedSquare&&h.targetSquare===capturedSquare)detonateSheer(h,capturedSquare);
 });
}
function advanceSheerHeart(owner){
 const hunter=effects.find(e=>e.type==='sheer'&&e.owner===owner);
 if(!hunter)return;
 const from=hunter.haSquare,target=hunter.targetSquare;
 if(!from||!target)return;
 if(from===target){detonateSheer(hunter,target);return;}
 const a=pos(from),b=pos(target),candidates=[];
 for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
  if(!dr&&!dc)continue;const q=square(a.r+dr,a.c+dc);if(!q)continue;
  const piece=game.get(q);
  if(!piece||piece.color!==owner)candidates.push({q,score:dist(q,target),piece});
 }
 candidates.sort((x,y)=>x.score-y.score);
 const next=candidates[0];
 if(!next){return;}
 if(next.q===target||next.piece){detonateSheer(hunter,next.q);return;}
 hunter.haSquare=next.q;playFx('bomb',[from,next.q],'SHEER HEART ATTACK');render();
}
function detonateSheer(hunter,center){
 const cells=area2(center);
 detonateCells(hunter.owner,cells,'SHEER HEART ATTACK');
 effects=effects.filter(e=>e!==hunter);
 toast('SHEER HEART ATTACK: цель уничтожена!');
}
function aiTurn(){
 if(mode!=='ai'||game.turn()!=='b'){busy=false;return;}
 aiTrySkill();
 const m=aiChooseMove();
 if(!m){busy=false;finishGame();return;}
 const side='b',capSq=captureSquare(m),move=game.move({from:m.from,to:m.to,promotion:'q'});
 if(window.JojoAudio)window.JojoAudio.play(move.captured?'capture':game.in_check()?'check':'move');
 if(move.captured)noteCapture({type:move.captured,color:'w'},capSq);
 updateSheerTarget(side,m.from,m.to,move.captured?capSq:null);
 const hitHunter=effects.find(e=>e.type==='sheer'&&e.owner!=='b'&&e.haSquare===m.to);if(hitHunter)detonateSheer(hitHunter,m.to);
 const triggered=effects.filter(e=>e.type==='trap'&&e.owner!=='b'&&e.trapSquare===m.to);
 triggered.forEach(e=>{effects=effects.filter(x=>x!==e);const c=pos(m.to),cells=[square(c.r,c.c),square(c.r+1,c.c),square(c.r,c.c+1),square(c.r+1,c.c+1)].filter(Boolean);detonateCells(e.owner,cells,'BOMB TRAP');});
 updateProtectedSquares(side,m.from,m.to);updateStandPawn(side,m.from,m.to);
 if(standPawn.w===capSq&&move.captured)standPawn.w=null;
 lastMove={from:m.from,to:m.to};plyCount++;if(standBySide[side]==='twoh')heavenCharge[side]++;addMoveLog(move.san,side,'move');
 expireEffectsAfterMove(side);abilityUsedTurn.w=false;applyBonusMove(side);advanceSheerHeart(side);saveSnapshot();render();
 if(game.game_over()){busy=false;finishGame();return;}
 if(game.turn()==='b'){busy=true;status('Компьютер продолжает ход во время остановки времени…');setTimeout(aiTurn,260);return;}
 busy=false;status(game.in_check()?'ШАХ! Твой король под атакой.':'Твой ход.','ok');
}
function eloOptions(select,value){
 select.innerHTML='';ELO_STEPS.forEach(n=>{const o=document.createElement('option');o.value=String(n);o.textContent=n+' ELO';select.append(o);});
 let nearest=ELO_STEPS.reduce((a,b)=>Math.abs(b-value)<Math.abs(a-value)?b:a,ELO_STEPS[0]);select.value=String(nearest);
}
function renderElo(){
 $('eloValue').textContent=String(playerElo);$('eloValue').dataset.value=String(playerElo);
 $('playerElo').value=String(ELO_STEPS.reduce((a,b)=>Math.abs(b-playerElo)<Math.abs(a-playerElo)?b:a,ELO_STEPS[0]));
 $('aiElo').value=String(aiElo);
 $('aiEloText').textContent=String(aiElo);
}
function finishGame(){
 busy=false;render();
 if(ultimateWinner){status(ultimateWinner==='w'?'THE WORLD OVER HEAVEN — АВТОПОБЕДА!':'THE WORLD OVER HEAVEN — ПОБЕДА СОПЕРНИКА.','result');if(window.JojoAudio)window.JojoAudio.play(ultimateWinner==='w'?'win':'lose');return;}
 if(game.in_checkmate()){
  const winner=other(game.turn());
  status((winner==='w'?'ПОБЕДА!':'МАТ. ПОБЕДИЛ СОПЕРНИК.'),'result');if(window.JojoAudio)window.JojoAudio.play(winner==='w'?'win':'lose');
  if(mode==='ai'&&!ratingApplied){
   const score=winner==='w'?1:0,expected=1/(1+Math.pow(10,(aiElo-playerElo)/400));
   playerElo=Math.max(100,Math.round(playerElo+24*(score-expected)));
   persist('jojoPlayerElo',playerElo);ratingApplied=true;
   if(winner==='w'&&!awarded){const coins=readNumber('jojoCoins',0)+20;persist('jojoCoins',coins);$('coins').textContent=String(coins);awarded=true;toast('Победа! +20 монет. ELO обновлён.');}
   else toast('ELO обновлён по результату партии.');
   renderElo();saveSnapshot();
  }
 }else{
  status('НИЧЬЯ. Партия завершена.','result');if(window.JojoAudio)window.JojoAudio.play('time');
  if(mode==='ai'&&!ratingApplied){
   const expected=1/(1+Math.pow(10,(aiElo-playerElo)/400));
   playerElo=Math.max(100,Math.round(playerElo+24*(0.5-expected)));
   persist('jojoPlayerElo',playerElo);ratingApplied=true;renderElo();saveSnapshot();
  }
 }
}
function activateHeavenUltimate(side){if(standBySide[side]!=='twoh'||heavenCharge[side]<50||ultimateWinner||game.game_over())return;ultimateWinner=side;addMoveLog('✦ HEAVEN ASCENDED — АВТОПОБЕДА',side,'skill');playFx('heaven',['e4','d4','e5','d5'],'HEAVEN ASCENDED');finishGame();}
function beginMode(next){
 const previousStands=deep(standBySide);
 mode=next;game.reset();busy=false;selected=null;legal=[];aiming=null;flipped=false;
 standBySide={w:previousStands.w||'star',b:next==='ai'?'world':(previousStands.b||'world')};standPawn={w:'e2',b:'e7'};
 used={w:{},b:{}};cooldowns={w:{},b:{}};abilityUsedTurn={w:false,b:false};bonusMoves={w:0,b:0};effects=[];heavenCharge={w:0,b:0};ultimateWinner=null;
 capturedPieces={w:[],b:[]};reviveChoice={w:null,b:null};log=[];lastMove=null;plyCount=0;awarded=false;ratingApplied=false;annotations=[];markStart=null;standOwner='w';snapshots=[];
 saveSnapshot();render();status(next==='ai'?'Выбери стенд и начинай партию с компьютером.':'Выбери стенд для белых и чёрных.','ok');
}
function onSquare(s){
 if(busy||game.game_over()||isAIMove())return;
 if(aiming){activateTargetedSkill(aiming.side,aiming.slot,aiming.skill,s);return;}
 const p=game.get(s);
 if(selected&&legal.some(m=>m.from===selected&&m.to===s)){completeMove(selected,s);return;}
 if(p&&p.color===game.turn()){selected=s;legal=legalMoves().filter(m=>m.from===s);render();return;}
 selected=null;legal=[];render();
}
function renderBoard(){
 const board=$('board');board.innerHTML='';
 const reveal=effects.some(e=>e.targetSide===game.turn()&&e.type==='reveal');
 const foresight=reveal?baseMoves().map(m=>m.to):[];
 const targetSet=aiming?skillTargets(aiming.skill,aiming.side):[];
 const coneSet=aiming&&aiming.skill.kind==='cone'?coneCells(aiming.side):[];
 for(let r=0;r<8;r++)for(let c=0;c<8;c++){
  const rank=flipped?1+r:8-r,fileIndex=flipped?7-c:c,s=files[fileIndex]+rank,p=game.get(s);
  const cell=document.createElement('div');cell.className='square '+((rank+fileIndex)%2?'dark':'light');cell.dataset.square=s;cell.tabIndex=0;
  if(s===selected)cell.classList.add('selected');
  if(legal.some(m=>m.to===s)){cell.classList.add('legal');if(p)cell.classList.add('occupied');}
  if(targetSet.includes(s)||coneSet.includes(s))cell.classList.add('skill-target');
  if(foresight.includes(s))cell.classList.add('foresight');
  if(lastMove&&(lastMove.from===s||lastMove.to===s))cell.classList.add('last');
  if(p){
   const wrap=document.createElement('span');wrap.className='piece-wrap';
   const span=document.createElement('span');span.className='piece '+p.color;
   if(lastMove&&lastMove.to===s){span.classList.add('piece-arrive');const fromPos=pos(lastMove.from),toPos=pos(s),fromCol=flipped?7-fromPos.c:fromPos.c,fromRow=flipped?7-fromPos.r:fromPos.r,toCol=flipped?7-toPos.c:toPos.c,toRow=flipped?7-toPos.r:toPos.r;span.style.setProperty('--from-x',((fromCol-toCol)*100)+'%');span.style.setProperty('--from-y',((fromRow-toRow)*100)+'%');}
   span.textContent=glyph[p.color+p.type];wrap.append(span);
   if(standPawn[p.color]===s&&(mode==='local'||p.color==='w')){const badge=document.createElement('i');badge.className='stand-sigil '+standFor(p.color).id;badge.textContent=standFor(p.color).icon;wrap.append(badge);cell.classList.add('stand-square');}
   cell.append(wrap);
  }
  effects.filter(e=>e.type==='sheer'&&e.haSquare===s).forEach(()=>{const ha=document.createElement('span');ha.className='sheer-marker';ha.textContent='◉';ha.title='SHEER HEART ATTACK';cell.append(ha);});
  if(c===0||r===7){const co=document.createElement('span');co.className='coord';co.textContent=c===0?rank:files[fileIndex];cell.append(co);}
  cell.addEventListener('click',()=>onSquare(s));cell.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSquare(s);}});
  cell.addEventListener('dragover',e=>e.preventDefault());cell.addEventListener('drop',e=>{e.preventDefault();const from=e.dataTransfer&&e.dataTransfer.getData('text/plain');if(from)completeMove(from,s);});
  if(p&&p.color===game.turn()&&!isAIMove()){cell.draggable=true;cell.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',s);selected=s;legal=legalMoves().filter(m=>m.from===s);});}
  board.append(cell);
 }
 renderAnnotations();
}
function renderAnnotations(){
 const svg=$('arrows');if(!svg)return;svg.innerHTML='<defs><marker id="arrowHead" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#e8c66c"/></marker></defs>';
 annotations.forEach(a=>{
  const point=s=>{const p=pos(s),rr=flipped?7-p.r:p.r,cc=flipped?7-p.c:p.c;return {x:cc*100+50,y:rr*100+50};};
  const p=point(a[0]),q=point(a[1]);
  const node=document.createElementNS('http://www.w3.org/2000/svg',a[0]===a[1]?'circle':'line');
  if(a[0]===a[1]){node.setAttribute('cx',p.x);node.setAttribute('cy',p.y);node.setAttribute('r','32');node.setAttribute('fill','#e8c66c22');node.setAttribute('stroke','#e8c66c');node.setAttribute('stroke-width','5');}
  else{node.setAttribute('x1',p.x);node.setAttribute('y1',p.y);node.setAttribute('x2',q.x);node.setAttribute('y2',q.y);node.setAttribute('stroke','#e8c66c');node.setAttribute('stroke-width','8');node.setAttribute('stroke-linecap','round');node.setAttribute('marker-end','url(#arrowHead)');}
  svg.append(node);
 });
}
function renderStands(){
 const grid=$('standGrid');grid.innerHTML='';const current=standFor(standOwner);
 STANDS.forEach(stand=>{
  const b=document.createElement('button');b.type='button';b.className='stand-card'+(stand.id===current.id?' selected':'');b.style.setProperty('--stand-color',stand.color);
  const disabled=plyCount>0||busy||(mode==='ai'&&standOwner==='b')||Object.keys(used[standOwner]).length>0;
  b.disabled=disabled;
  const icon=document.createElement('span');icon.className='stand-icon';icon.textContent=stand.icon;
  const copy=document.createElement('span');copy.className='stand-copy';const name=document.createElement('b');name.textContent=stand.name;const tag=document.createElement('small');tag.textContent=stand.tag;copy.append(name,tag);
  b.append(icon,copy);
  b.addEventListener('click',()=>{if(disabled)return;standBySide[standOwner]=stand.id;saveSnapshot();render();status(stand.name+' выбран.','ok');});
  grid.append(b);
 });
 $('standOwnerLabel').textContent=mode==='ai'?'ТВОЙ СТЕНД':standOwner==='w'?'СТЕНД БЕЛЫХ':'СТЕНД ЧЁРНЫХ';
 $('seatSwitch').hidden=mode!=='local';
 document.querySelectorAll('[data-seat]').forEach(x=>x.classList.toggle('active',x.dataset.seat===standOwner));
}
function renderSkills(){
 const side=game.turn(),stand=standFor(side),host=$('skillList');host.innerHTML='';
 stand.skills.forEach((skill,slot)=>{
  const usedNow=!!used[side][slot]&&cooldowns[side][slot]>0,active=aiming&&aiming.slot===slot&&aiming.side===side,available=canUseSkill(side,slot)&&skillReady(side,skill);
  const card=document.createElement('div');card.className='skill-card'+(active?' targeting':'');
  const top=document.createElement('div');top.className='skill-top';
  const num=document.createElement('span');num.className='skill-num';num.textContent='0'+(slot+1);
  const title=document.createElement('div');title.className='skill-name';const name=document.createElement('b');name.textContent=skill.name;const tag=document.createElement('small');tag.textContent=skill.label;title.append(name,tag);
  const charge=document.createElement('span');charge.className='charge '+(usedNow?'spent':'');charge.textContent=usedNow?'ПЕРЕЗАРЯДКА · '+cooldowns[side][slot]+' ХОД.':'ГОТОВО';
  top.append(num,title,charge);
  const desc=document.createElement('p');desc.className='skill-desc';desc.textContent=skill.desc;
  const button=document.createElement('button');button.type='button';button.className='skill-btn'+(active?' active':'');button.textContent=active?'ОТМЕНИТЬ ВЫБОР':usedNow?'ПЕРЕЗАРЯДКА · '+cooldowns[side][slot]:abilityUsedTurn[side]?'УЖЕ ИСПОЛЬЗОВАНО В ЭТОМ ХОДУ':skillReady(side,skill)?'АКТИВИРОВАТЬ':'НЕТ ЦЕЛЕЙ';
  button.disabled=(!available&&!active)||isAIMove()||game.game_over();
  button.addEventListener('click',()=>activateSkill(slot));
  card.append(top,desc,button);host.append(card);
 });
 if(stand.id==='twoh'){
  const ready=heavenCharge[side]>=50;
  const ult=document.createElement('div');ult.className='skill-card heaven-ultimate';
  const heading=document.createElement('b');heading.textContent='HEAVEN ASCENDED · УЛЬТА';
  const desc=document.createElement('p');desc.className='skill-desc';desc.textContent='После 50 собственных ходов активируй переписывание реальности и мгновенно выиграй партию. Прогресс: '+Math.min(50,heavenCharge[side])+'/50.';
  const btn=document.createElement('button');btn.type='button';btn.className='skill-btn';btn.textContent=ready?'АКТИВИРОВАТЬ АВТОПОБЕДУ':'ЗАРЯДКА УЛЬТЫ';btn.disabled=!ready||isAIMove()||game.game_over();btn.addEventListener('click',()=>activateHeavenUltimate(side));
  ult.append(heading,desc,btn);host.append(ult);
 }
 $('skillStandName').textContent=stand.name;
 $('skillStandIcon').textContent=stand.icon;
 $('anchorLabel').textContent=pawnAnchor(side)||'ПОТЕРЯНА';
 $('activeEffects').innerHTML='';
 const active=effects.filter(e=>e.remaining>0);
 if(!active.length){const span=document.createElement('span');span.className='empty-effects';span.textContent='Нет активных эффектов';$('activeEffects').append(span);}
 active.forEach(e=>{const row=document.createElement('div');row.className='effect-row';const left=document.createElement('b');left.textContent=e.ability;const right=document.createElement('span');right.textContent=(e.targetSide==='w'?'БЕЛЫЕ':'ЧЁРНЫЕ')+' · '+e.remaining+' ход.';row.append(left,right);$('activeEffects').append(row);});
 $('turnName').textContent=game.turn()==='w'?'ХОД БЕЛЫХ':'ХОД ЧЁРНЫХ';
}
function renderLog(){
 const host=$('moves');host.innerHTML='';
 if(!log.length){const e=document.createElement('div');e.className='empty';e.textContent='Пока нет ходов. Начни битву!';host.append(e);return;}
 log.slice(-36).forEach(row=>{const el=document.createElement('div');el.className='log-row '+row.side+(row.kind==='skill'?' skill-log':'');const a=document.createElement('span');a.className='log-side';a.textContent=row.side==='w'?'БЕЛ':'ЧЁР';const b=document.createElement('span');b.textContent=row.text;el.append(a,b);host.append(el);});
 host.scrollTop=host.scrollHeight;
}
function render(){
 renderBoard();renderStands();renderSkills();renderLog();renderElo();
 $('whiteName').textContent=mode==='ai'?'ТЫ':'ИГРОК 1';$('blackName').textContent=mode==='ai'?'КОМПЬЮТЕР':'ИГРОК 2';
 $('whiteStandName').textContent=standFor('w').name;$('blackStandName').textContent=standFor('b').name;
 $('whiteBadge').textContent=standPawn.w?'СТЕНД АКТИВЕН':'СТЕНД ПОТЕРЯН';$('blackBadge').textContent=standPawn.b?'СТЕНД АКТИВЕН':'СТЕНД ПОТЕРЯН';
 $('whiteTurn').classList.toggle('active',game.turn()==='w');$('blackTurn').classList.toggle('active',game.turn()==='b');
 $('whiteTurn').textContent=game.turn()==='w'?'ХОД':'ОЖИДАНИЕ';$('blackTurn').textContent=game.turn()==='b'?'ХОД':'ОЖИДАНИЕ';
 $('modeAI').classList.toggle('active',mode==='ai');$('modeLocal').classList.toggle('active',mode==='local');
 $('undo').disabled=busy||snapshots.length<2;$('boardState').textContent=game.in_check()?'ШАХ':game.game_over()?'ПАРТИЯ ЗАВЕРШЕНА':'ШАХМАТНЫЕ ПРАВИЛА';
 $('coins').textContent=String(readNumber('jojoCoins',0));
}
function startNewGame(){beginMode(mode);}
function undoAction(){
 if(busy||snapshots.length<2)return;
 const target=Math.max(0,plyCount-(mode==='ai'?2:1));
 if(plyCount===0){snapshots.pop();restoreSnapshot(snapshots[snapshots.length-1]);return;}
 do{snapshots.pop();if(!snapshots.length)break;restoreSnapshot(snapshots[snapshots.length-1]);}while(snapshots.length>1&&snapshots[snapshots.length-1].plyCount>target);
}
$('modeAI').addEventListener('click',()=>beginMode('ai'));
$('modeLocal').addEventListener('click',()=>beginMode('local'));
$('newGame').addEventListener('click',startNewGame);
$('undo').addEventListener('click',undoAction);
$('flip').addEventListener('click',()=>{flipped=!flipped;render();});
$('clearMarks').addEventListener('click',()=>{annotations=[];markStart=null;renderAnnotations();});
$('playerElo').addEventListener('change',e=>{playerElo=Number(e.target.value);persist('jojoPlayerElo',playerElo);renderElo();status('Твой стартовый ELO установлен: '+playerElo+'.','ok');});
$('aiElo').addEventListener('change',e=>{aiElo=Number(e.target.value);persist('jojoAiElo',aiElo);renderElo();status('Выбран уровень компьютера: '+aiElo+' ELO.','ok');});
document.querySelectorAll('[data-seat]').forEach(b=>b.addEventListener('click',()=>{if(mode!=='local'||plyCount>0)return;standOwner=b.dataset.seat;renderStands();renderSkills();}));
$('board').addEventListener('contextmenu',e=>{e.preventDefault();const cell=e.target.closest('.square');if(!cell)return;const s=cell.dataset.square;if(!markStart){markStart=s;annotations.push([s,s]);}else{annotations.pop();annotations.push([markStart,s]);markStart=null;}renderAnnotations();});
eloOptions($('playerElo'),playerElo);eloOptions($('aiElo'),aiElo);
$('coins').textContent=String(readNumber('jojoCoins',0));
beginMode('ai');status('Выбери стенд и начни партию.','ok');
})();