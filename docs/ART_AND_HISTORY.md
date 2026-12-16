# Art direction and historical integrity

## Approved visual reference
[View the owner’s original upload](reference/karlovo-owner-target.png) · [Project reference](reference/karlovo-visual-target.png)

Both images share the same 1672 × 941 RGB pixels. For the first square comparison, look at the exposed side of the left house, the curved wall leading uphill behind Levski and the shadows crossing the lane. Keep the route readable at the player's feet.

Open reference/karlovo-visual-target.png. This is the original generated concept screenshot explicitly liked by the project owner. It sets the look, not literal art dimensions, exact map, historical evidence, or guaranteed final fidelity.

Target: three-quarter overhead angle, hand-painted textured worlds, limewashed upper walls, dark timber, stone masonry, red terracotta roof tiles, warm late-afternoon light, muted greens/ochre, narrow cobbled lanes, courtyards and small market stalls. Characters have clear readable silhouettes and plausible period-inspired attire. Player ring, subtle fictional detection cone, small portrait HUD for funds/provisions/suspicion, modest quest tracker and unobtrusive journal/map/satchel hotkeys.

Keep streets playable: visual contrast, coherent scale, y-sort, clear interactive door highlights, surfaces that do not suggest walkability when blocked. Interior scenes or roof fading after first milestone. A camera somewhat higher/less obstructed than the screenshot is an acceptable implementation decision if readability improves. Do not flatten the screenshot into a background or rely on text inside it for UI. Reproduce the atmosphere with independent modular sprites, not a pixel-exact reproduction.

## Practical art plan
1. Phase M1: original programmatic texture kit/palette; clear placeholders for player, doors, walls, market, houses; establish movement, tile pitch, sprite anchor and camera.
2. M2–M3: visual warning language, coherent readable silhouettes and feedback.
3. M4: production kit of independently reusable tiles/props, player sprite sheet, civilian/guard variants, original portraits, a few landmark pieces, interiors, original sound/licensed audio. Review one golden example before scaling. Image generation optional for textures/portraits, never a dependency of runtime. If tool availability or quality blocks the approved direction, document what is missing and propose a practical alternative rather than claiming fidelity.
4. Later towns reuse material kits with specific local landmarks researched and separated from fictional levels.
Track each shipped source, rights, modifications and path in docs/ASSETS.md. Only original, appropriately licensed or verified public-domain assets. No commercial recording or game asset copying.

## History
Levski established revolutionary committees in the Bulgarian lands and was executed in 1873. The April Uprising occurred in 1876 and drew on the network established by Levski and his collaborators. Initial starting research:
- Bulgarian Academy of Sciences, Historical Review, "The Internal Revolutionary Organisation in Bulgarian Lands — Tasks and Messages in 1876": https://ipr.ihist.bas.bg/resumees/2006_34/IPr_2006_3-4_199.pdf
- Manchester Scholarship Online, "The Bulgarian atrocities: a bird’s eye view of intervention with emphasis on Britain, 1875–78": https://academic.oup.com/manchester-scholarship-online/book/16587/chapter/173650259

These establish general context, not exact street layouts, outfits or personal culpability. Use museum sources, Bulgarian scholarship and period imagery for production verification. Mark fictional missions, names and statistics. No invented accusation about a documented historical person. Depict oppression and resistance without stereotyping ethnic or religious groups, including the Ottoman Empire's diverse population. Add concise optional historical notes after chapters.
