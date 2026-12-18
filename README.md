# Poop Quest | Sacred Flush

[**Play the Director’s Cut in your browser**](https://keanus-fridge.github.io/poop-quest/)

Dinner is over. The bathroom has opened a portal. Assemble a party of animals, grab a plunger and fight through the Toilet Dimension in a turn-based deckbuilding RPG.

## First Edition

**Visit the Roll Library.** Look for Margot, the moth with gold spectacles, in the first passage, the Drowned Belfry or the Gurgleworks elite room. Press **M** or click her. Pick a card with **1–3** to reserve it for the second slot in your opening hand. Your meal or newly learned move keeps the first slot. Choose the marked card again to remove the bookmark.

**Read the next hit.** Every card has its own painting. Hover or focus a playable card to preview damage after armor, changes to Block and the enemy’s next direct attack. A pale section on the enemy health bar shows extra damage a high roll could deal. Watch for **Parry ready**. Against Cat Ninja, block both strikes and win to learn Moonpaw.

**Build a party.** Each pair has a different bonus. Try Solara and Bramble for Night Garden, then chain four plays to call down Eclipse Garden. Weapons change the attack animation. Press **D** after two different cards to summon or revive.

**Win another run.** A victory unlocks an heirloom, a trial and a railway route. Further wins open the Royal Express and the Golden Plunger. Collect illustrated endings in the Stool Museum.

## Difficulty and the road to the throne

- Pick **Just Chilling** or **Holy Shit, What Did I Do?** on the title screen. On hard, playing three or more cards without a Block card adds 3 damage per incoming hit. The king also enters Fury earlier. Hard mode adds 50% to the final score.
- Cross the moonlit bridge and choose a teacher. Parry an attack to earn a card for the rest of the run.
- Fuse two different echoes to summon an ally. In the Ninth Stall, save your summon for Final Eclipse.
- At the end, choose **Immortalize This Poop**. Select a score in the Hall of Fame to see that party and the battles it won.

## Your first trip to the bell tower

Choose **Quick Auto-Prep** for Solara and Bramble, then **Enter Toilet Dimension → Rusty Plunger → Loot → Fight**. Pick the Cistern Warden on the bridge.

Let him charge Faultline. With the Warden above half HP, play a Block card and aim for at least 12 Block. Check the two outcomes with **G**, close Scout, then ring the bell with **B**. His 18-damage strike becomes three hits of 4. Block all three and win the fight to claim Moonpaw. If you’re just short, your first attack with the Plunger grants 2 more Block.

## PC controls

| Key | Action |
| --- | --- |
| WASD or arrows | Walk at home. Move left or right in corridors. |
| E or Space | Interact |
| Number keys | Choose an opponent on the bridge or play a card in battle |
| M | Browse Margot’s library in a passage where she appears |
| Z / X | Tag in an ally once per battle. Play their free card this turn. |
| G | Scout the enemy and compare incoming damage |
| B | Ring the bell when available |
| D | Open the duel menu in battle |
| L | Review the battle log |
| P / Q / W / R | Paw-Slam, first ally, second ally or Duo Limit Break |

Play four cards in one turn with two allies to unlock their **Duo Limit Break**.

## Running locally

Serve the repository root with a static web server. For example, with Python 3 installed, run `python -m http.server 8000 --bind 127.0.0.1` and open [the local game](http://127.0.0.1:8000/). There is no build step.

The game is designed for a desktop browser. Progress is saved in the current browser profile and site. The hosted game and a local copy have separate saves. Existing GitHub Pages scores, discoveries, settings, achievements and workshop progress carry over in the same browser profile. Older scores have no recorded party.
