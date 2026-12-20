const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
assert(html.startsWith('<!DOCTYPE html>'), 'index.html must start with a doctype.');
const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1]).filter(source => source.trim());
assert.equal(scripts.length, 1, 'Expected one self-contained inline game script.');
new vm.Script(scripts[0], { filename: 'index.html:inline-script' });

const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
for (const match of html.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)) {
  assert(ids.has(match[1]), \`Missing DOM element #\${match[1]}\`);
}

const image = html.match(/const EMBEDDED_ROLLER_IMG = "data:image\/webp;base64,([^"]+)"/);
assert(image, 'Embedded Road Roller WebP is missing.');
const imageBytes = Buffer.from(image[1], 'base64');
assert.equal(imageBytes.toString('ascii', 0, 4), 'RIFF');
assert.equal(imageBytes.toString('ascii', 8, 12), 'WEBP');

for (const feature of [
  'function generatePseudoMoves', 'function applyMoveRaw', 'function getLegalMoves',
  'function validateRoadRollerTarget', 'function confirmRoadRoller',
  'function drawAnimeCracks', 'function spawnSmokeBurst', 'function spawnSparksAndDebris',
  'function spawnShockwave', 'function spawnKanji', 'function spawnMudaText',
  'function computeViewportCamera', 'playRoadRollerShout()', 'playWryyyShout()'
]) assert(scripts[0].includes(feature), \`Expected feature is missing: \${feature}\`);

const start = scripts[0].indexOf('const PIECE_VALUES');
const end = scripts[0].indexOf('/* =========================================================\n   5. BOT AI');
assert(start >= 0 && end > start, 'Could not isolate chess engine for rule tests.');
const engine = scripts[0].slice(start, end) + \`
globalThis.api = { createInitialBoard, getLegalMoves, applyMoveRaw };
\`;
const context = {};
vm.runInNewContext(engine, context);
const api = context.api;

const initial = {
  board: api.createInitialBoard(), turn: 'w',
  castling: { wK: true, wQ: true, bK: true, bQ: true },
  enPassant: null, halfmoveClock: 0
};
assert.equal(api.getLegalMoves(initial, 'w').length, 20);
const e4 = api.getLegalMoves(initial, 'w').find(m => m.fromR === 6 && m.fromC === 4 && m.toR === 4 && m.toC === 4);
assert(e4, 'e2-e4 should be legal.');
const afterE4 = api.applyMoveRaw(initial, e4).next;
assert.equal(afterE4.turn, 'b');
assert.deepEqual(JSON.parse(JSON.stringify(afterE4.enPassant)), { r: 5, c: 4 });
assert.equal(api.getLegalMoves(afterE4, 'b').length, 20);

const castleBoard = Array.from({ length: 8 }, () => Array(8).fill(null));
castleBoard[7][4] = { type: 'k', color: 'w' };
castleBoard[7][7] = { type: 'r', color: 'w' };
castleBoard[0][4] = { type: 'k', color: 'b' };
const castleState = { board: castleBoard, turn: 'w', castling: { wK: true, wQ: false, bK: false, bQ: false }, enPassant: null, halfmoveClock: 0 };
assert(api.getLegalMoves(castleState, 'w').some(m => m.castle === 'K'));

const epBoard = Array.from({ length: 8 }, () => Array(8).fill(null));
epBoard[7][4] = { type: 'k', color: 'w' };
epBoard[0][4] = { type: 'k', color: 'b' };
epBoard[3][3] = { type: 'p', color: 'w' };
epBoard[3][4] = { type: 'p', color: 'b' };
const epState = { board: epBoard, turn: 'w', castling: { wK: false, wQ: false, bK: false, bQ: false }, enPassant: { r: 2, c: 4 }, halfmoveClock: 0 };
assert(api.getLegalMoves(epState, 'w').some(m => m.enPassant && m.toR === 2 && m.toC === 4));

const promoBoard = Array.from({ length: 8 }, () => Array(8).fill(null));
promoBoard[7][4] = { type: 'k', color: 'w' };
promoBoard[0][4] = { type: 'k', color: 'b' };
promoBoard[1][0] = { type: 'p', color: 'w' };
const promoState = { board: promoBoard, turn: 'w', castling: { wK: false, wQ: false, bK: false, bQ: false }, enPassant: null, halfmoveClock: 0 };
assert.equal(api.getLegalMoves(promoState, 'w').filter(m => m.promotion).length, 4);

console.log('Smoke tests passed: HTML, DOM IDs, WebP, JS syntax, opening moves, castling, en passant and promotion.');
