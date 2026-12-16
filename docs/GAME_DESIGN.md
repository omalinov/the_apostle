# Game design (agreed direction)

## Premise and pillars
The player is Vasil Levski, an organiser in the Bulgarian lands during the National Revival. The player develops a revolutionary network while managing personal and organisational risk. Victory is the legacy, not survival or combat power. Historical outcomes and fictional missions are explicitly distinguished.

1. Be the Apostle, not an invisible administrator.
2. Physical world matters: exploration, access, people and buildings enable choices.
3. Stealth is legible, fair, recoverable; social and resource decisions create tension.
4. Growth creates escalating problems rather than repetitive resource grinding.
5. A playable, charming district is more valuable than a huge empty map.

## Perspective and controls
Three-quarter top-down game camera (angled art, orthographic projection and orthogonal movement/collision in MVP). Camera follows the only controlled character, Levski. Character sprites move among independently placed houses, walls, trees, villagers and guards; interiors via door triggers or small separate room scenes. Roof fading optional later. WASD/arrows move, Shift careful walk, E interact, Esc pause, J journal, M map, B satchel. Mouse for panel selection. No mobile input initially. Consider accessible keyboard remapping later.

## Local flow
Arrive → explore → meet quest giver → accept or decline full quest description → complete steps at actual locations → return for reward/decision → visit committee headquarters → leave the town. Optional tasks provide alternative benefits, not mandatory chores.

## Physical locations
| Location | Actions possible only when present |
| --- | --- |
| Inn | Rest, buy provisions, converse with contacts |
| Merchant or market | Donations, purchases and local quests |
| Committee room | Recruit/propose membership, fund committee, decisions, resolve disputes |
| Private homes/church | Fictional contacts, assignments and correspondence |
| Tailor | Obtain outfit item later |
| Town exit/stable | Choose a connected destination, confirm costs |

Menus: journal (quests), map (places and travel connections), satchel (money, supplies, belongings), notebook (committee knowledge and last update), pause/settings. These are primarily informational. No remote allocation, recruitment or god-view actions. Map travel activation only at authored exit.

## Quest UX and data
At an interactable NPC, E opens a complete panel with simultaneous title, giver, description, objectives and known reward. Buttons Accept/Decline, optional later full-text discrete decisions. On return, same-panel completion/rewards. No consecutive chat bubbles or text-click chains. Pause world simulation during quest panels in MVP, restore focus on close. Journal shows status and objective tracking. Localize BG/EN using stable keys. Original typography and interface, not recreation of a commercial game.

Quest state: Available → Accepted → ObjectivesComplete → Rewarded, or Declined (may reopen when appropriate). Track prerequisites, objective IDs, reward effects and idempotent application. Denial must not trap the main story. Optional quests can be tracked/untracked; one simple active main pointer.

## Resources and attributes
| Resource/attribute | How gained | How used / why matters |
| --- | --- | --- |
| Personal funds (grosh, fictional balance) | Donations, quests | Purchases, travel, physical allocation to committees |
| Provisions | Shops or gifts | Travel and selected rest costs |
| Supporters | Physical recruitment/quest outcomes | Committee strength and sustainability; not currency |
| Supplies | Purchases and deliveries | Committee readiness, limited capacity |
| Intelligence | Conversations and letters | Unlock leads or show world/committee updates |
| Time | Elapses with travel, activity, rest | Changing world conditions, selected authored windows |
| NPC trust | Decisions and fulfilled promises | Access/support/alternate quest solutions |
| Local reputation | Outcomes of missions | Willingness of NPCs to support you |
| Suspicion | Noisy/suspicious fictional game events | Alert levels, access restrictions, increased obstacles |

Prototype focus: funds/supporters/trust/suspicion/readiness. Add provisions, supplies, time and information as they justify decisions. No inventory grind. All numeric costs and thresholds are tunable fictional gameplay values.

Each committee tracks members, treasury, supplies, readiness, cohesion, local suspicion, operational state and last known update. A few resource choices can raise readiness but growth can also create risk and competing obligations. At committee headquarters, allocate funds and resolve concerns. Later deterministic off-screen updates create requests or setbacks, with reliable flags and clear responses. Do not make random losses unavoidable or softlock the story.

## Stealth and obstacles
- Fictional guards use authored movement routes and readable game alert states. Keep mechanics abstract, not real-world evasion advice.
- Starting tuning: movement 130 world px/s, careful walk 75; interaction radius 42 px; per-guard suspicion 0–100, detection cone, occlusion by collision map, hidden state; visibility adds about 35/s, decay 20/s. Tune after playtests.
- Calm (<25), curious (25–59), investigating (60–99), detected (100). FSM patrol → suspicious → investigate → alert/search → return. Clear sound/UI feedback, indicators not color-only.
- Authored hiding spots and outfit option with game-only access tags; no invisible rules. Multiple paths but no arbitrary confusing doors.
- Social barriers: reluctance, disagreements, broken promises, fictional unreliable supporters, investigations, compromised committees. Strategic barriers: time, resources, conflicting needs.
- Escaping danger preserves progress potentially with increased regional suspicion. Local alert and persistent regional suspicion are distinct.
- Combat is deferred until the stealth loop is enjoyable. Later optional abstract escape/defence mechanic; pushing/freeing the player, limited health and rare firearm as an emergency game action with broad consequences. No realistic tactics, weapon model details, execution sequences, kill XP, or combat farming. Escalation costs reputation or mission opportunity.
- Checkpoints for ordinary capture/death; missed optional quest or committee setback creates persistent consequences rather than automatic restart. Avoid unwinnable campaign states and untelegraphed failures.

## First playable mission: "The Merchant of Karlovo"
An original fictional district inspired by Karlovo circa 1870, not reconstructed historical events.
Map approximately 32x24 collision tiles (48 px each), camera ~960x600 world viewport. An open square, stalls, inn, two courtyards, streets with alternative routes, committee room and town exit. Three to five original fictional NPCs:
- Merchant gives a donation quest.
- Courier/representative is the objective contact.
- Committee host can receive funds and register support.
- Innkeeper (optional later).
- Teacher/craftsman (optional later).

Sequence:
1. Enter and learn movement by playing; no intrusive tutorial.
2. Approach merchant, accept the quest "A Merchant's Contribution" (whole text panel) or leave it to return later.
3. Reach the committee representative, obtain confirmation as a quest state.
4. Return to merchant, receive a one-time donation (60 grosh starting value). Journal records completion.
5. Visit committee host and allocate the donation or a smaller amount to the committee. Result shows funds, supporters and readiness changes. No remote allocation.
6. Leave at town exit; mission completion. M1 can have simple safe walk-and-interact with no guards. M2 adds two patrol NPCs and two marked hiding spots. M3 expands trust, optional choices and stakes.
Baseline goals: no clipping, no accidental repeated rewards, no skipping required stages, no forced grind, retry after declining or restarting.

## Out of scope in the early build
Massive open world, multiplayer, procedural city generation, online saves, runtime LLMs, large armies, complex combat, detailed historical route reconstructions, real-time economy with dozens of variables, 3D rendering, copied UI/assets.
