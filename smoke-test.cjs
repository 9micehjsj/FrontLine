const fs = require('node:fs');
const { JSDOM, VirtualConsole } = require('jsdom');

function assert(condition, message) {
  if (!condition) throw new Error('SMOKE TEST FAILED: ' + message);
}
function clickSquare(document, square) {
  const cell = document.querySelector('.square[data-square="' + square + '"]');
  assert(cell, 'missing square ' + square);
  cell.click();
}
function move(document, from, to) {
  clickSquare(document, from);
  clickSquare(document, to);
  const piece = document.querySelector('.square[data-square="' + to + '"] .piece');
  assert(piece, 'piece did not arrive on ' + to + ' after ' + from + '-' + to);
  assert(piece.classList.contains('piece-arrive'), 'moved piece should animate on arrival: ' + from + '-' + to);
}
function standCard(document, name) {
  const cards = [...document.querySelectorAll('.stand-card')];
  const card = cards.find(node => node.textContent.includes(name));
  assert(card, 'stand card not found: ' + name);
  assert(!card.disabled, 'stand card is disabled before first move: ' + name);
  card.click();
}
function skillButton(document, index) {
  const buttons = [...document.querySelectorAll('.skill-btn')];
  assert(buttons[index], 'skill button not found: ' + index);
  assert(!buttons[index].disabled, 'skill button is unexpectedly disabled: ' + index);
  return buttons[index];
}

(async function main() {
  const html = fs.readFileSync('index.html', 'utf8');
  const gameSource = fs.readFileSync('game.js', 'utf8');
  const audioSource = fs.readFileSync('audio.js', 'utf8');
  const chessSource = fs.readFileSync('/tmp/chess.min.js', 'utf8');
  const virtualConsole = new VirtualConsole();
  const runtimeErrors = [];
  virtualConsole.on('jsdomError', error => runtimeErrors.push(error.stack || error.message));
  const dom = new JSDOM(html, {
    url: 'https://jojo-chess.local/',
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole
  });
  const window = dom.window;
  const document = window.document;
  window.addEventListener('error', event => runtimeErrors.push(event.error && event.error.stack ? event.error.stack : String(event.message)));
  let oscillatorCount=0,bufferSourceCount=0;
  const audioParam=()=>({value:0,setValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(){}});
  class FakeAudioContext {
    constructor(){this.currentTime=1;this.sampleRate=8000;this.state='running';this.destination={};}
    createGain(){return {gain:audioParam(),connect(){}};}
    createOscillator(){oscillatorCount++;return {type:'sine',frequency:audioParam(),connect(){},start(){},stop(){}};}
    createBiquadFilter(){return {frequency:audioParam(),type:'lowpass',connect(){}};}
    createBuffer(_channels,length){const data=new Float32Array(length);return {getChannelData(){return data;}};}
    createBufferSource(){bufferSourceCount++;return {buffer:null,connect(){},start(){},stop(){}};}
    resume(){this.state='running';return Promise.resolve();}
  }
  window.AudioContext=FakeAudioContext;
  window.eval(chessSource);
  window.eval(audioSource);
  assert(window.JojoAudio && window.JojoAudio.enabled, 'sound engine should start enabled');
  assert(document.getElementById('soundToggle'), 'sound toggle should exist');
  document.getElementById('soundToggle').click();
  assert(!window.JojoAudio.enabled && document.getElementById('soundToggle').getAttribute('aria-pressed')==='false', 'sound toggle should mute audio');
  document.getElementById('soundToggle').click();
  assert(window.JojoAudio.enabled, 'sound toggle should enable audio again');
  window.JojoAudio.play('move');
  assert(oscillatorCount>0, 'Web Audio sound should create oscillator nodes');
  assert(typeof window.Chess === 'function', 'chess.js global did not load');
  window.eval(gameSource);

  assert(document.querySelectorAll('.square').length === 64, 'board should render 64 squares');
  assert(document.querySelectorAll('.stand-card').length === 11, 'all 11 Stands should render');
  assert(document.querySelectorAll('.skill-card').length === 2, 'two abilities should render');
  assert(document.querySelectorAll('.stand-sigil').length === 1, 'AI mode should show exactly one player Stand Pawn skin');
  assert(document.getElementById('soundToggle').textContent.includes('ЗВУК'), 'sound button should render a readable label');
  assert(html.includes('@keyframes pieceArrive') && html.includes('@keyframes boardImpact'), 'movement and impact animation keyframes should be present');

  document.getElementById('modeLocal').click();
  assert(document.querySelectorAll('.stand-sigil').length === 2, 'local mode should show one Stand Pawn skin per side');

  // Star Finger: target and remove an enemy piece in range, without ending the turn.
  move(document, 'e2', 'e4');
  move(document, 'd7', 'd5');
  skillButton(document, 0).click();
  const starTarget = document.querySelector('.square[data-square="d5"]');
  assert(starTarget.classList.contains('skill-target'), 'Star Finger should highlight its target');
  clickSquare(document, 'd5');
  assert(!document.querySelector('.square[data-square="d5"] .piece'), 'Star Finger should remove the selected enemy piece');
  assert(document.querySelector('.square[data-square="e4"] .stand-sigil'), 'Stand Pawn skin should follow the moved pawn');
  assert(bufferSourceCount>0, 'ability sound should generate a noise impact');
  assert(document.querySelectorAll('.skill-btn').length===2, 'two skill buttons should remain after Star Finger');
  assert(document.querySelectorAll('.skill-btn')[0].disabled, 'used Star Finger should be disabled');
  move(document, 'g1', 'f3');

  // ORA ORA Barrage: the three forward cells include d5 from e4.
  document.getElementById('newGame').click();
  move(document, 'e2', 'e4');
  move(document, 'd7', 'd5');
  skillButton(document, 1).click();
  assert(!document.querySelector('.square[data-square="d5"] .piece'), 'Barrage should hit the forward-left cell');
  assert(document.querySelector('.square[data-square="e7"] .piece'), 'Barrage should not affect pieces outside its three-cell cone');

  // Star Platinum: The World — 2x2 impact and Time Stop restrictions.
  document.getElementById('newGame').click();
  standCard(document, 'Star Platinum: The World');
  move(document, 'e2', 'e4');
  move(document, 'd7', 'd5');
  skillButton(document, 0).click();
  clickSquare(document, 'd5');
  assert(!document.querySelector('.square[data-square="d5"] .piece'), '2x2 Star Finger impact should hit d5');
  move(document, 'g1', 'f3');
  move(document, 'a7', 'a6');
  skillButton(document, 1).click();
  move(document, 'b1', 'c3');
  move(document, 'h2', 'h3'); // Time Stop grants a second consecutive chess move.
  clickSquare(document, 'd8');
  assert(!document.querySelectorAll('.square.legal').length, 'Time Stop should restrict the black queen');
  clickSquare(document, 'a6');
  assert(document.querySelector('.square[data-square="a5"]').classList.contains('legal'), 'Time Stop should still allow a black pawn move');

  // Crazy Diamond — revive a friendly captured pawn on a neighboring empty square.
  document.getElementById('newGame').click();
  standCard(document, 'Crazy Diamond');
  move(document, 'g1', 'f3');
  move(document, 'e7', 'e5');
  move(document, 'd2', 'd4');
  move(document, 'e5', 'd4');
  skillButton(document, 0).click();
  clickSquare(document, 'd3');
  const revived = document.querySelector('.square[data-square="d3"] .piece');
  assert(revived && revived.classList.contains('w'), 'Crazy Diamond should restore the captured white pawn');

  // King Crimson — teleport the marked Stand Pawn and keep its skin attached.
  document.getElementById('newGame').click();
  standCard(document, 'King Crimson');
  skillButton(document, 1).click();
  clickSquare(document, 'e3');
  assert(document.querySelector('.square[data-square="e3"] .stand-sigil'), 'Time Erase should move the Stand Pawn skin to e3');
  assert(!document.querySelector('.square[data-square="e2"] .piece'), 'Time Erase should vacate the origin square');

  // ELO selectors should update the displayed player rating and bot preset.
  const playerElo = document.getElementById('playerElo');
  playerElo.value = '1500';
  playerElo.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert(document.getElementById('eloValue').textContent === '1500', 'player ELO selector should update the rating display');
  const aiElo = document.getElementById('aiElo');
  aiElo.value = '1700';
  aiElo.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert(document.getElementById('aiEloText').textContent === '1700', 'computer ELO selector should update');

  await new Promise(resolve => setTimeout(resolve, 20));
  assert(runtimeErrors.length === 0, 'runtime errors: ' + runtimeErrors.join(' | '));
  console.log('PASS: board UI, sound toggle and Web Audio synthesis, animated piece movement and impact effects, 11 Stands, 2-skill deck, Star Finger, Barrage, 2x2 strike, Time Stop, Crazy Diamond revival, King Crimson teleport, Stand Pawn skin tracking and ELO selectors.');
  window.close();
})().catch(error => {
  console.error(error.stack || error.message || error);
  process.exitCode = 1;
});
