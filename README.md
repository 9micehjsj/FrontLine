# JOJO Chess — Stand Battle 2.0

A JoJo-inspired browser chess prototype with a Stand Pawn, two signature abilities for every Stand, animated effects, and configurable ELO presets.

## Run

Open [index.html](./index.html) in a modern browser. The chess rules engine is loaded from cdnjs; an internet connection is required. The main gameplay code is in [game.js](./game.js).

## Game modes

- **С компьютером** — play White against a configurable computer opponent.
- **На одном устройстве** — local two-player mode. Each player can select a Stand before the first move.

## Stand Pawn

Each side has exactly one marked Stand Pawn at the start of a match (White: e2, Black: e7). Its glowing sigil follows that piece as it moves. The other pawns keep their regular appearance. Stand abilities are cast from the current square of this marked piece. If it is captured, the Stand loses its anchor and cannot cast abilities.

## Stand roster and abilities

Every Stand has two abilities. Each ability recharges after four of that player's own chess moves; only one ability can be cast during a player's turn. Casting an ability does not spend the normal chess move. Abilities cannot target a king, and a damaging ability is cancelled if it would leave the caster's own king in check.

| Stand | Ability 1 | Ability 2 |
|---|---|---|
| Star Platinum | **Star Finger** — remove one enemy piece within a 3-square radius. | **ORA ORA BARRAGE** — hit the three squares directly in front of the Stand Pawn. |
| Star Platinum: The World | **Star Finger: Impact** — hit a selected 2×2 area within range. | **Time Stop** — grants White/Black two consecutive chess moves and restricts the opponent to pawn and king moves for two opponent turns. |
| The World | **Time Skip** — teleport the Stand Pawn to an empty square within 2 squares. | **World Time** — temporarily locks the opponent's queen and rooks. |
| The World Over Heaven | **Heaven Time Stop** — grants three consecutive chess moves and restricts the opponent to pawn and king moves for three opponent turns. | **Heaven Restore** — choose and revive one previously captured friendly piece. Its ultimate unlocks after 50 of its owner's moves and grants an instant win. |
| Crazy Diamond | **Restoration** — revive the last friendly piece lost on an adjacent empty square. | **Crazy Pulse** — protect friendly pieces within 2 squares for one opponent turn. |
| Killer Queen | **Bomb Trap** — place an invisible trap; an enemy landing there triggers a 2×2 blast. | **Sheer Heart Attack** — summon an autonomous, invulnerable marker that hunts a selected enemy piece once per owner's turn; stepping onto it also triggers its blast. |
| King Crimson | **Epitaph** — reveal the opponent's available destination squares for the next turn. | **Time Erase** — move the Stand Pawn to an empty square within 2 squares. |
| Hierophant Green | **Emerald Splash** — hit the first enemy piece on a clear rank, file, or diagonal line. | **Emerald Barrier** — protect nearby friendly pieces for one opponent turn. |
| Gold Experience | **Life Giver** — create one friendly pawn on an adjacent empty square (maximum eight pawns). | **Golden Guard** — protect nearby friendly pieces for one opponent turn. |
| Silver Chariot | **Rapier Thrust** — strike the first enemy piece on a clear line. | **Armor Release** — dash the Stand Pawn and protect it for one opponent turn. |
| Sticky Fingers | **Zipper Pull** — pull an enemy piece one square toward the Stand Pawn along a clear line. | **Zipper Seal** — block one file for the opponent's next turn. |

A restriction is cancelled if it would leave the affected player with no legal move. King safety is checked after direct piece removals, creation, revival, and repositioning.

## ELO settings

- The local player can select a starting ELO preset.
- The computer has a separate ELO difficulty preset.
- After a completed game against the computer, the local rating updates using an Elo-style expected-score formula.
- Bot ELO is an approximate difficulty control, not a measured tournament rating or online matchmaking rank.

## Other features

- Standard chess rules through chess.js: legal moves, check, checkmate, castling, en passant and promotion.
- Click-to-move and drag-and-drop.
- Legal move highlights, move history, undo and board flip.
- Right-click arrows and circles.
- Local coin counter.
- Stand-specific sound effects synthesized with the Web Audio API, ability shout captions, a full-board animated clock for time-stop abilities, and an on/off control. No copyrighted anime voice recordings are embedded.
- Animated piece arrivals, glowing target squares, Stand-specific impact rings, board flashes and subtle screen shakes.
- Stand-specific color effects, target highlighting and a unified responsive interface.
- GitHub Actions checks JavaScript syntax and runs browser-DOM smoke tests for the board, key Stand abilities, Stand Pawn skin tracking and ELO selectors.

## Limitations

This is a prototype, not a finished online chess service. The computer uses a lightweight move-selection heuristic, not Stockfish. Online matchmaking, accounts, cloud saves, official ranked ELO, a real store and cross-device progression are not implemented. Stand artwork currently uses original abstract emblems rather than official character illustrations.
