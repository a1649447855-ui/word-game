# Word Vault — The Letter Budget Ladder

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/a1649447855-ui/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/a1649447855-ui/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for the [make.fun bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).


Entry for the make.fun bounty "Build a Word Game People Want to Play"
($100, 10 prizes).

A small, complete, original word game that runs in desktop Chrome from
static files, with no install and no network.

## The game

Turn the start word into the target word, changing **one letter at a
time**. Every step must be a real word — and every new letter costs its
Scrabble value in coins. Reach the target inside the 20-coin budget and
the 90-second clock. 5 rounds:

| Round | Start → Target | Par |
|---|---|---|
| 1 | COLD → WARM | 4 |
| 2 | HEAD → TAIL | 5 |
| 3 | GOLD → MINE | 5 |
| 4 | LOVE → HATE | 4 |
| 5 | KING → LORD | 5 |

The twist: cheap letters win. A short ladder of dear letters can
bankrupt you — find the thrifty route. Score = coins left × 10 +
seconds left × 2, plus 50 for finishing under par.

## Controls

Click a letter, type its replacement (it previews on the tile with its
price), press **Enter** to spend the coins and step. **Backspace**
undoes, **Hint** (3 coins) shows the next best step, arrow keys move
between tiles.

## Run

```sh
node serve.ts   # then open http://localhost:8080
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are staged with `?shot=start|play|end`, playing the game's
own rules forward from a fresh round.
