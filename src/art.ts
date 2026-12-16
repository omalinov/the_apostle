import { poses, WalkCycle } from "./walk";
import type Phaser from "phaser";
import { blocks, width, height, sites } from "./world";

// Pixel bounds for scenery and standing characters.
const covers = {
  hayCart: [110, 18, 790, 690],
  rugs: [1270, 0, 820, 710],
} as const;
const scenery = {
  ...covers,
  house: [0, 0, 642, 676],
  tree: [644, 0, 610, 659],
  stall: [20, 700, 568, 535],
  wall: [595, 800, 655, 325],
} as const;
const people = {
  hero: [70, 0, 330, 880],
  merchant: [480, 0, 365, 880],
  delegate: [945, 0, 330, 880],
  host: [1370, 0, 350, 880],
} as const;

export function district(scene: Phaser.Scene) {
  const ground = scene.textures.createCanvas(
    "square",
    width + 160,
    height + 320,
  )!;
  const c = ground.context;
  c.imageSmoothingQuality = "high";
  const stones = scene.textures
    .get("stones")
    .getSourceImage() as HTMLImageElement;
  // Bend the paving courses gently through the market.
  const tile = document.createElement("canvas");
  tile.width = 336;
  tile.height = 240;
  const paint = tile.getContext("2d")!;
  paint.filter = "saturate(70%)";
  paint.drawImage(stones, 0, 0, 336, 240);
  for (let x = 0; x < ground.width; x += 4) {
    const offset = Math.round(24 * Math.sin(x / 135));
    for (let y = -240; y < ground.height + 240; y += 240)
      c.drawImage(tile, x % 336, 0, 4, 240, x, y + offset, 4, 240);
  }
  c.filter = "none";
  c.translate(80, 200);
  const textureFor = (frame: string) =>
    scene.textures.get(frame in covers ? "cover" : "market");
  for (const [id, rect] of Object.entries(scenery))
    textureFor(id).add(id, 0, rect[0], rect[1], rect[2], rect[3]);
  const sprites = blocks.map(({ kind, x, y, w }) => {
    const frame = kind === "inn" || kind === "committee" ? "house" : kind;
    const rect = scenery[frame];
    const sheet = textureFor(frame);
    const size =
      frame === "tree" ? 158 + (x % 68) : w + (frame === "house" ? 52 : 22);
    const h = (size * rect[3]) / rect[2];
    const sprite = scene.add
      .image(x, y + 5, sheet.key, frame)
      .setOrigin(0.5, 1)
      .setDisplaySize(size, h)
      .setDepth(y);
    sprite.setFlipX(
      kind === "inn" ||
        (kind !== "committee" && x % 3 === 0 && (frame !== "stall" || x < 500)),
    );
    // Project the same silhouette onto the pavement towards the lower left.
    c.save();
    c.translate(x, y);
    c.transform(sprite.flipX ? -1 : 1, 0, 0.62, -0.28, 0, 0);
    c.globalAlpha = 0.36;
    c.filter = "brightness(22%) blur(2px)";
    c.drawImage(
      sheet.getSourceImage() as HTMLImageElement,
      rect[0],
      rect[1],
      rect[2],
      rect[3],
      -size / 2,
      -h,
      size,
      h,
    );
    c.restore();
    const shade = c.createRadialGradient(x, y, 0, x, y, size * 0.56);
    shade.addColorStop(0, "#321d18aa");
    shade.addColorStop(1, "#38231700");
    c.fillStyle = shade;
    c.fillRect(x - size, y - size, size * 2, size * 2);
    return sprite;
  });
  ground.refresh();
  scene.add.image(-80, -200, "square").setOrigin(0).setDepth(-10);
  const cast = scene.textures.get("people");
  function figure(id: keyof typeof people, x: number, y: number) {
    const rect = people[id];
    cast.add(id, 0, rect[0], rect[1], rect[2], rect[3]);
    return scene.add
      .image(x, y, "people", id)
      .setOrigin(0.5, 1)
      .setDisplaySize(rect[2] * 0.084, 74)
      .setDepth(y);
  }
  for (const id of ["merchant", "delegate", "host"] as const) {
    const { x, y } = sites[id];
    scene.add.ellipse(x - 9, y, 46, 12, 0x231823, 0.46).setDepth(y - 1);
    figure(id, x, y).setFlipX(id === "delegate");
  }
  const { x, y } = sites.exit;
  scene.add
    .text(x, y, "➜", {
      fontSize: "40px",
      backgroundColor: "#482d23",
      color: "#ffe0a6",
    })
    .setOrigin(0.5, 1)
    .setDepth(y);
  const ring = scene.add
    .ellipse(0, 0, 43, 15, 0x391b12, 0.38)
    .setStrokeStyle(1.6, 0xffe399);
  const player = figure("hero", 0, 0);
  const walkSheet = scene.textures.get("levski-walk");
  poses.forEach(([center, sole], i) =>
    walkSheet.add(String(i), 0, center - 165, sole - 410, 330, 414),
  );
  const cycle = new WalkCycle();
  function drawPlayer(x: number, y: number, dx: number, dy: number) {
    const pose = cycle.step(dx, dy);
    if (pose === null) {
      if (player.texture !== cast)
        player
          .setTexture("people", "hero")
          .setOrigin(0.5, 1)
          .setDisplaySize(people.hero[2] * 0.084, 74);
    } else if (
      player.texture !== walkSheet ||
      player.frame.name !== String(pose)
    ) {
      player
        .setTexture("levski-walk", String(pose))
        .setOrigin(0.5, 410 / 414)
        .setScale(0.185);
    }
    player.setPosition(x, y).setDepth(y).setFlipX(cycle.left);
  }
  const marker = scene.add
    .text(0, 0, "◆", {
      fontSize: "17px",
      color: "#ffdf77",
      stroke: "#482d23",
      strokeThickness: 3,
    })
    .setOrigin(0.5)
    .setDepth(2000);
  scene.cameras.main
    .setZoom(1.5)
    .setBounds(-20, -95, width + 40, height + 165)
    .startFollow(ring, true);
  return { player, drawPlayer, ring, marker, sprites };
}
