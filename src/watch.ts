import type Phaser from "phaser";
import { halfAngle, reach, alertLevel, type patrols } from "./stealth";

export function watch(scene: Phaser.Scene) {
  const sheet = scene.textures.get("watchman");
  // Align torsos across poses despite unequal source frame spacing.
  [282, 792, 1320, 1848].forEach((center, i) =>
    sheet.add(String(i), 0, center - 250, 0, 500, 704),
  );
  const fan = scene.add.graphics().setDepth(0);
  const actors = Array.from({ length: 2 }, () => ({
    shadow: scene.add.ellipse(0, 0, 38, 10, 0x231823, 0.42),
    figure: scene.add
      .image(0, 0, "watchman", "1")
      .setOrigin(0.5, 1)
      .setDisplaySize(55, 77),
    label: scene.add
      .text(0, 0, "", {
        font: "bold 15px Georgia",
        color: "#ffe89c",
        backgroundColor: "#2e1c19",
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0.5, 1)
      .setDepth(1800),
  }));
  return (guards: ReturnType<typeof patrols>) => {
    fan.clear();
    guards.forEach((g, i) => {
      const { figure, label, shadow } = actors[i];
      shadow.setPosition(g.x - 6, g.y).setDepth(g.y - 1);
      figure
        .setFrame(String(g.walking ? Math.floor(g.distance / 13) % 4 : 1))
        .setPosition(g.x, g.y)
        .setDepth(g.y)
        .setFlipX(Math.cos(g.facing) < 0);
      const symbol = {
        calm: "◇",
        curious: "?",
        investigating: "!",
        caught: "!!",
      }[alertLevel(g.suspicion)];
      label.setPosition(g.x, g.y - 78).setText(g.chasing ? "!" : symbol);
      const color = g.chasing ? 0xff8438 : 0xffc15a;
      fan
        .fillStyle(color, g.seen ? 0.36 : 0.2)
        .lineStyle(1, color, 0.85)
        .beginPath()
        .moveTo(g.x, g.y);
      for (let j = -32; j <= 32; j++) {
        const a = g.facing + (halfAngle * j) / 32,
          d = reach(g, a);
        fan.lineTo(g.x + Math.cos(a) * d, g.y + Math.sin(a) * d);
      }
      fan.closePath().fillPath().strokePath();
    });
  };
}
