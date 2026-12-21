/**
 * King Crimson — Epitaph (preview module)
 * Repository: 9micehjsj/FrontLine
 *
 * This module is deliberately isolated from index.html. It does not change
 * chess state or make moves. It needs the existing chess engine functions
 * supplied through the adapter below.
 *
 * Player: predicts up to 3 likely opponent replies after the engine's best
 * estimate of the player's next move. These are forecasts, not certainty.
 * Bot: predictBotMove returns the exact move selected by the bot's own
 * pickBotMove() function, so the bot can reveal/remember its actual plan.
 */
(function (root) {
  'use strict';

  function createKingCrimsonEpitaph(adapter) {
    const required = ['getLegal', 'applyRaw', 'minimax', 'evalB'];
    for (const key of required) {
      if (typeof adapter[key] !== 'function') {
        throw new TypeError('Epitaph adapter is missing function: ' + key);
      }
    }

    const cloneMove = (m) => ({
      fromR: m.fromR, fromC: m.fromC,
      toR: m.toR, toC: m.toC,
      promotion: m.promotion || null,
      cas: m.cas || null,
      ep: Boolean(m.ep)
    });

    // Returns a stable score from the requested side's perspective.
    function scoreFor(state, color, depth) {
      const score = adapter.minimax(state, depth, -Infinity, Infinity, true);
      return color === 'w' ? score : -score;
    }

    function chooseLikelyPlayerMove(state, playerColor, depth) {
      const moves = adapter.getLegal(state, playerColor);
      if (!moves.length) return null;

      let bestMove = null;
      let bestScore = -Infinity;
      for (const move of moves) {
        const next = adapter.applyRaw(state, move).next;
        const score = scoreFor(next, playerColor, depth);
        if (score > bestScore) {
          bestScore = score;
          bestMove = move;
        }
      }
      return bestMove;
    }

    /**
     * Predict three plausible replies for the opponent.
     * The preview starts by assuming the player's strongest estimated move.
     * Returns { assumedPlayerMove, replies, confidenceLabel }.
     */
    function predictPlayerFuture(state, playerColor, options) {
      const opts = Object.assign({ depth: 2, limit: 3 }, options || {});
      const opponent = playerColor === 'w' ? 'b' : 'w';
      const assumedPlayerMove = chooseLikelyPlayerMove(state, playerColor, opts.depth);
      if (!assumedPlayerMove) {
        return { assumedPlayerMove: null, replies: [], confidenceLabel: 'Нет легальных ходов' };
      }

      const afterPlayer = adapter.applyRaw(state, assumedPlayerMove).next;
      const replies = adapter.getLegal(afterPlayer, opponent)
        .map((move) => {
          const next = adapter.applyRaw(afterPlayer, move).next;
          return {
            move: cloneMove(move),
            score: scoreFor(next, opponent, opts.depth),
            notation: typeof adapter.toSAN === 'function'
              ? adapter.toSAN(afterPlayer, move, next)
              : null
          };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, Math.max(1, opts.limit));

      return {
        assumedPlayerMove: cloneMove(assumedPlayerMove),
        replies,
        confidenceLabel: 'Возможные варианты будущего'
      };
    }

    // Exact bot plan: use the same function that the bot uses to choose.
    function predictBotMove(state, pickBotMove, avoid) {
      if (typeof pickBotMove !== 'function') {
        throw new TypeError('predictBotMove needs the bot pickBotMove function');
      }
      const move = pickBotMove(state, avoid || null);
      return move ? cloneMove(move) : null;
    }

    return { predictPlayerFuture, predictBotMove };
  }

  root.createKingCrimsonEpitaph = createKingCrimsonEpitaph;
})(typeof window !== 'undefined' ? window : globalThis);
