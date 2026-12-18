# JOJO Chess — Stand Battle

A JoJo-inspired browser chess prototype with a custom Stand ability system.

## Run locally

Open [index.html](./index.html) in a modern browser. The chess rules engine is loaded from cdnjs, so an internet connection is required.

## Game modes

- **VS Computer** — play as White against a lightweight move-selection AI.
- **Local Duel** — two people can play on the same device, taking turns.

## Stand roster

Every Stand has one ability charge per match. Activating an ability does not consume your normal chess move. Effects are designed to last for one opponent turn unless stated otherwise, and a restriction is cancelled if it would leave the opponent with no legal move.

| Stand | Ability | Effect |
|---|---|---|
| Star Platinum | ORA Guard | Protect one friendly non-king piece from capture for the opponent's next turn. |
| Star Platinum: The World | Time Stop | Prevent captures for the opponent's next turn. |
| The World | Clock Pressure | Seal the opponent's queen for one turn. |
| The World Over Heaven | Reality Rewrite | Seal one selected enemy non-king piece for one turn. |
| Crazy Diamond | Restoration | If a piece is captured on the opponent's next turn, restore a pawn on the first free square of the owner's home rank. |
| Killer Queen | Bites the Dust | Block one selected empty square for the opponent's next turn. |
| King Crimson | Epitaph | Reveal the opponent's legal destination squares for their next turn. |
| Hierophant Green | Emerald Net | Block one selected file for the opponent's next turn. |
| Gold Experience | Life Giver | Protect one selected friendly pawn for the opponent's next two turns. |
| Silver Chariot | Rapier Lock | Prevent the opponent's knights from moving for one turn. |
| Sticky Fingers | Zipper Seal | Prevent the opponent's rooks from moving for one turn. |

## Other features

- Legal chess moves powered by chess.js, including check, checkmate, castling and promotion.
- Click-to-move and drag-and-drop.
- Legal-move highlights, last-move highlights and move history.
- Undo, board flip and right-click arrows/circles.
- Local coin counter saved in browser storage.
- Responsive dark interface with a unified visual theme.

## Current limitations

This is a **prototype**, not a finished online chess service. The computer player uses a simple heuristic and is not Stockfish. Online matchmaking, accounts, cloud saves, ranked ELO, a shop and cross-device progression are not implemented. Stand artwork is represented by original abstract emblems rather than official character illustrations.
