import type Phaser from "phaser";
import { blocks, width, height, sites } from "./world";
export function district(scene: Phaser.Scene) {
  let seed = 71;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (...colors: string[]) =>
    colors[Math.floor(rand() * colors.length)];
  let c: CanvasRenderingContext2D;
  function texture(key: string, w: number, h: number, paint: () => void) {
    const tex = scene.textures.createCanvas(key, w, h)!;
    c = tex.context;
    paint();
    tex.refresh();
  }
  const wood = "#482d23",
    shade = "#301d234f";
  function box(
    color: string,
    x: number,
    y: number,
    w: number,
    h: number,
    r = 0,
  ) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function oval(color: string, x: number, y: number, w: number, h: number) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, 7);
    c.fill();
  }
  function poly(color: string, ...p: number[]) {
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.closePath();
    c.fill();
  }
  texture("ground", width, height, () => {
    box("#aa8c70", 0, 0, width, height);
    for (let j = -4; j < 152; j++) {
      for (let x = -20; x < width;) {
        const w = 11 + rand() * 12,
          y = j * 8 + 12 * Math.sin(x / 135 + j * 0.035) + rand() * 1.5;
        box(
          pick(
            "#cda989",
            "#c0a184",
            "#ceb394",
            "#d9b795",
            "#bda18b",
            "#d3ad87",
          ),
          x,
          y,
          w - 0.8,
          7.5,
          3,
        );
        box("#ffe4ba67", x + 3, y, w - 7, 1);
        x += w;
      }
    }
    for (const { x, y, w, h, kind } of blocks) {
      for (let i = 0; i < 130; i++) {
        const a = rand() * 6.28,
          d = rand() * 25;
        oval(
          pick("#75642f44", "#5d602e44", "#a1954155"),
          x + Math.cos(a) * (w / 2 + d),
          y - h / 2 + Math.sin(a) * (h / 2 + d),
          rand() * 12,
          rand() * 5,
        );
      }
      if (kind === "tree") oval(shade, x + 27, y - 7, 52, 22);
      else
        poly(
          shade,
          x - w / 2,
          y,
          x + w / 2 + 5,
          y + 5,
          x + w / 2 + 60,
          y - 38,
          x + w / 2,
          y - h,
          x - w / 2,
          y - h,
        );
    }
    for (let i = 0; i < 70000; i++)
      box(
        pick("#563c2826", "#fff6c733"),
        rand() * width,
        rand() * height,
        2,
        1,
      );
  });
  scene.add.image(0, 0, "ground").setOrigin(0);
  function roof(w: number, y: number, n: number) {
    const e = w / 2,
      h = n * 8;
    poly("#753925", -e, y + h, -e + 35, y, e - 35, y, e, y + h);
    box(wood, -e, y + h, w, 5);
    for (let j = 0; j < n; j++) {
      const edge = (n - j - 1) * 5;
      for (let x = -w / 2 + edge; x < w / 2 - edge - 5; x += 10) {
        box(
          pick("#a34429", "#bd5431", "#cd673b", "#af492b"),
          x,
          y + j * 8,
          10,
          9,
          2,
        );
        box("#ec935c", x + 1, y + j * 8, 3, 8, 2);
        box("#602e2399", x + 8, y + j * 8, 2, 8);
      }
    }
  }
  function building({ kind, w }: (typeof blocks)[number]) {
    let l = -w / 2;
    if (kind === "tree") {
      poly(
        wood,
        -11,
        0,
        -5,
        -42,
        -30,
        -70,
        -3,
        -52,
        3,
        -90,
        8,
        -55,
        35,
        -76,
        8,
        -38,
        10,
        0,
      );
      box("#97613a", -5, -42, 5, 39);
      for (let i = 0; i < 44; i++) {
        const a = rand() * 6.28,
          d = Math.sqrt(rand()),
          x = Math.cos(a) * d * 49,
          y = -90 + Math.sin(a) * d * 38;
        oval("#484d22", x, y, 19, 16);
        for (let k = 0; k < 55; k++) {
          const v = rand() * 25;
          oval(
            v < 10
              ? pick("#b1ab3f", "#d4b649", "#969631")
              : pick("#767924", "#636822", "#85822a"),
            x + rand() * 30 - 17,
            y + v - 18,
            2 + rand() * 3,
            2 + rand() * 2,
          );
        }
      }
      return;
    }
    if (kind === "stall") {
      box(wood, l, -80, w, 80);
      box("#a86839", l, -24, w, 23);
      for (let x = l; x < -l; x += 13) box("#693a27", x, -24, 2, 24);
      for (let j = 0; j < 3; j++) {
        box("#cb9358", l + j * 43, -40, 41, 17);
        for (let i = 0; i < 25; i++)
          oval(
            ["#bb3821", "#d9aa36", "#81902b"][j],
            l + j * 43 + 4 + rand() * 34,
            -40 + rand() * 11,
            4,
            4,
          );
      }
      for (let i = 0; i < 10; i++) {
        const x = l + 13 * i,
          col = i % 2 ? "#a24931" : "#efd5a2";
        poly(col, x + 15, -97, x + 29, -97, x + 13, -59, x, -59);
        oval(col, x + 6, -59, 7, 7);
      }
      box(shade, l, -59, w, 8);
      return;
    }
    if (kind !== "wall") {
      poly("#644738", -l - 24, 0, -l, -26, -l, -145, -l - 24, -120);
      poly("#b59474", -l - 24, -59, -l, -85, -l, -142, -l - 24, -116);
      for (let i = 0; i < 2; i++)
        poly(
          wood,
          -l - 19 + i * 10,
          -72 - i * 10,
          -l - 13 + i * 10,
          -79 - i * 10,
          -l - 13 + i * 10,
          -118 - i * 10,
          -l - 19 + i * 10,
          -111 - i * 10,
        );
      c.translate(-12, 0);
      w -= 24;
      l = -w / 2;
    }
    box("#765c4a", l, -58, w, 58);
    for (let j = 0; j < 6; j++)
      for (let x = l; x < -l - 7; x += 18)
        box(
          pick("#957861", "#b89779", "#aa896b"),
          x + (j % 2) * 5,
          -10 - j * 10,
          17,
          9,
          2,
        );
    if (kind === "wall") {
      roof(w, -65, 3);
      return;
    }
    box(wood, -25, -54, 50, 54);
    for (let x = -21; x < 21; x += 7)
      box(kind === "committee" ? "#305854" : "#855033", x, -50, 6, 49);
    oval("#edbd65", 13, -22, 3, 3);
    box(wood, l - 5, -127, w + 10, 73);
    box(kind === "inn" ? "#efcb94" : "#efdab6", l, -124, w, 63);
    for (let x = l; x < -l - 33; x += 45) {
      box(wood, x, -125, 5, 66);
      box("#78472b", x + 11, -114, 26, 43);
      box("#323434", x + 14, -110, 20, 34);
      box("#8d9280", x + 15, -109, 8, 15);
      box("#ba8853", x + 23, -110, 2, 34);
      box("#bd9162", x + 14, -95, 20, 2);
      box(wood, x + 8, -73, 32, 4);
    }
    box(shade, l, -128, w, 18);
    box("#d8b695", l + 35, -201, 20, 50);
    box(wood, l + 32, -205, 26, 7);
    poly("#733222", -l + 8, -120, -l + 36, -149, -l - 23, -189, -l - 46, -189);
    for (let i = 0; i < 6; i++)
      poly(
        "#a85334",
        -l + 8 + i * 4,
        -125 - i * 4,
        -l + 10 + i * 4,
        -127 - i * 4,
        -l - 23,
        -189,
        -l - 26,
        -189,
      );
    roof(w + 20, -189, 8);
  }
  const sprites = blocks.map((b) => {
    if (!scene.textures.exists(b.kind))
      texture(b.kind, 300, 215, () => {
        c.translate(150, 215);
        building(b);
      });
    return scene.add.image(b.x, b.y, b.kind).setOrigin(0.5, 1).setDepth(b.y);
  });
  for (const [id, col] of Object.entries({
    hero: "#273341",
    merchant: "#953d28",
    delegate: "#275c53",
    host: "#6f3440",
    exit: wood,
  })) {
    texture(id, 74, 78, () => {
      c.translate(37, 71);
      oval(shade, 5, -2, 18, 6);
      if (id === "exit") {
        box(wood, -4, -57, 8, 57);
        poly("#784326", -31, -59, 16, -59, 34, -47, 16, -35, -31, -35);
        box("#f8df98", -17, -49, 31, 4);
        poly("#f8df98", 9, -55, 22, -47, 9, -39);
        return;
      }
      const hero = id === "hero";
      for (const x of [-9, 2]) {
        box("#312323", x, -25, 8, 25, 2);
        box("#221b19", x - 2, -5, 11, 6, 2);
      }
      poly("#251d20", -10, -45, 10, -45, 15, -11, -15, -11);
      poly(col, -9, -44, 9, -44, 12, -14, -13, -14);
      for (const x of [-12, 12]) {
        oval(hero ? col : "#f1d8ae", x, -33, 4, 12);
        oval("#da945f", x, -21, 3, 4);
      }
      poly("#fff1cd", -6, -45, 4, -45, 0, -33);
      box("#a74329", -10, -29, 21, 5);
      poly("#b28a51", 9, -44, 11, -42, -9, -23, -11, -25);
      oval(wood, 0, -53, 10, 12);
      oval("#dc9666", -1, -51, 8, 10);
      oval("#ffca8d", -4, -52, 5, 7);
      for (const x of [-6, 1]) box("#311f18", x, -54, 2, 2);
      oval(wood, -2, -47, 5, 1.6);
      oval(id === "host" ? "#e1c695" : hero ? "#262020" : wood, 0, -61, 11, 6);
      if (id === "merchant") box("#a63321", -10, -68, 20, 10, 3);
    });
    if (id !== "hero") {
      const p = sites[id as keyof typeof sites];
      scene.add
        .image(p.x, p.y, id)
        .setOrigin(0.5, 71 / 78)
        .setDepth(p.y);
    }
  }
  const ring = scene.add
    .ellipse(0, 0, 45, 17, 0xfbe982, 0.15)
    .setStrokeStyle(2, 0xffed96);
  const player = scene.add.image(0, 0, "hero").setOrigin(0.5, 71 / 78);
  const marker = scene.add
    .text(0, 0, "◆", {
      fontSize: "22px",
      color: "#ffdf77",
      stroke: wood,
      strokeThickness: 4,
    })
    .setOrigin(0.5)
    .setDepth(2000);
  scene.cameras.main
    .setBounds(-20, -95, width + 40, height + 165)
    .startFollow(ring, true);
  return { player, ring, marker, sprites };
}
