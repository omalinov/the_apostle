import { distance } from "./navigation";
import { advance, patrols, shelterAt, shelters } from "./stealth";
import { watch } from "./watch";
import Phaser from "phaser";
import { languages } from "./locales";
import { district } from "./art";
import {
  act,
  canLeave,
  fresh,
  move,
  nearby,
  quest,
  sites,
  target,
  type Action,
} from "./world";
import "./style.css";
const panel = document.querySelector("dialog")!,
  main = document.querySelector("main")!;
const hud = document.createElement("aside");
main.append(hud);
let t = languages.bg,
  s = fresh(),
  locked = true;
let checkpoint = { ...s },
  guards = patrols(),
  hidden = false;
function reset(retry = false) {
  if (!retry) checkpoint = fresh();
  s = { ...checkpoint };
  guards = patrols();
  hidden = false;
  locked = false;
  close();
}
const keys = new Set<string>();
function close() {
  panel.close();
  main.focus();
  keys.clear();
}
function show(title: string, body: string, ...buttons: [string, () => void][]) {
  keys.clear();
  panel.innerHTML = `<h1>${title}</h1>${body}<footer></footer>`;
  for (const [label, fn] of buttons) {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = fn;
    panel.querySelector("footer")!.append(b);
  }
  if (!panel.open) panel.showModal();
  panel.querySelector("button")!.focus();
}
function toggle() {
  t = t === languages.bg ? languages.en : languages.bg;
  document.documentElement.lang = t === languages.bg ? "bg" : "en";
  document.title = t.title;
  locked ? title() : pause();
}
function title() {
  show(
    t.title,
    `<strong>${t.setting}</strong><p>${t.controls}</p>`,
    [
      t.start,
      () => {
        locked = false;
        close();
      },
    ],
    [t.lang, toggle],
  );
}
function pause() {
  show(t.pause, `<p>${t.controls}</p>`, [t.close, close], [t.lang, toggle]);
}
function details() {
  const paid = s.funds + s.treasury > 0;
  return `<strong>${t.merchant}</strong><p>${t.story}</p><section>${s.stage === "confirmed" || paid ? "✓" : "◇"} ${t.accepted}<br>${paid ? "✓" : "◇"} ${t.confirmed}</section><p>${t.reward} · ${quest.reward} ${t.coin} ${paid ? " · " + t.done : ""}</p>`;
}
function summary() {
  return `<section>${t.funds} · ${s.funds} ${t.coin}<br>${t.treasury} · +${s.treasury} ${t.coin}<br>${t.support} · +${s.supporters}<br>${t.ready} · +${s.readiness}</section>`;
}
function choose(a: Action) {
  return () => {
    act(s, a, guards);
    checkpoint = { ...s };
    if (s.stage === "finished") {
      locked = true;
      show(t.result, summary(), [
        t.restart,
        () => {
          reset();
        },
      ]);
    } else close();
  };
}
function interact() {
  const site = nearby(s);
  if (!site) return;
  const back: [string, () => void] = [t.close, close];
  if (site !== target[s.stage])
    return show(t[site], `<p>${t[s.stage]}</p>`, back);
  switch (s.stage) {
    case "available":
    case "declined":
      return show(
        t.quest,
        details(),
        [t.accept, choose("accept")],
        [t.decline, choose("decline")],
      );
    case "accepted":
      return show(
        t.delegate,
        `<p>${t.note}</p>`,
        [t.confirm, choose("confirm")],
        back,
      );
    case "confirmed":
      return show(t.quest, details(), [t.claim, choose("claim")], back);
    case "rewarded":
      return show(
        t.host,
        `<p>${t.give}</p>`,
        ["60 " + t.coin, choose(60)],
        ["30 " + t.coin, choose(30)],
        back,
      );
    case "funded":
      if (!canLeave(guards))
        return show(t.exit, "<p>" + t.exitBlocked + "</p>", back);
      return show(t.exit, summary(), [t.leave, choose("leave")], back);
  }
}
panel.oncancel = (e) => {
  e.preventDefault();
  if (!locked) close();
};
window.onblur = () => keys.clear();
class Town extends Phaser.Scene {
  drawWatch!: ReturnType<typeof watch>;
  art!: ReturnType<typeof district>;
  preload() {
    for (const id of [
      "market",
      "people",
      "stones",
      "cover",
      "watchman",
      "levski-walk",
    ])
      this.load.image(id, "./assets/" + id + ".png");
  }
  create() {
    this.art = district(this);
    this.drawWatch = watch(this);
    // Handle Escape before native dialog cancellation and Phaser's queued input.
    window.addEventListener("keydown", (e) => {
      if (e.code === "KeyH" && !panel.open && !e.repeat && shelterAt(s)) {
        hidden = !hidden;
        keys.clear();
        return;
      }
      if (e.code !== "Escape") return;
      e.preventDefault();
      if (locked || e.repeat) return;
      if (panel.open) close();
      else pause();
    });
    this.input.keyboard!.on("keydown", (e: KeyboardEvent) => {
      if (e.repeat || e.code === "Escape" || e.code === "KeyH") return;
      if (panel.open) {
        if (
          e.code === "KeyJ" &&
          panel.querySelector("h1")?.textContent === t.journal
        )
          close();
        return;
      }
      keys.add(e.code);
      if (e.code === "KeyE") interact();
      if (e.code === "KeyJ")
        show(
          t.journal,
          `<h2>${t.quest}</h2>${details()}<strong>${t[s.stage]}</strong>`,
          [t.close, close],
        );
    });
    this.input.keyboard!.on("keyup", (e: KeyboardEvent) => keys.delete(e.code));
    title();
  }
  update(_time: number, dt: number) {
    const startX = s.x,
      startY = s.y;
    const down = (a: string, b: string) => Number(keys.has(a) || keys.has(b));
    const dx = down("KeyD", "ArrowRight") - down("KeyA", "ArrowLeft"),
      dy = down("KeyS", "ArrowDown") - down("KeyW", "ArrowUp");
    if (!panel.open) {
      if (dx || dy) hidden = false;
      move(s, dx, dy, dt, !!down("ShiftLeft", "ShiftRight"));
      for (const guard of guards) advance(guard, s, hidden, dt);
      if (guards.some((g) => g.suspicion >= 100)) {
        locked = true;
        show(
          t.caught,
          "<p>" + t.recovery + "</p>",
          [t.retry, () => reset(true)],
          [t.restart, () => reset()],
        );
      }
    }
    this.drawWatch(guards);
    this.art.player.setVisible(!hidden);
    this.art.ring.setVisible(!hidden);
    const { drawPlayer, ring, marker, sprites } = this.art;
    ring.setPosition(s.x, s.y).setDepth(s.y - 0.1);
    drawPlayer(s.x, s.y, s.x - startX, s.y - startY);
    for (const obj of sprites)
      obj.setAlpha(
        !hidden &&
          obj.y > s.y &&
          obj.y - s.y < obj.displayHeight &&
          Math.abs(obj.x - s.x) < obj.displayWidth / 2
          ? 0.42
          : 1,
      );
    const p = sites[target[s.stage]],
      site = nearby(s);
    marker.setPosition(p.x, p.y - 89);
    const direction = (point: { x: number; y: number }) =>
      "→↘↓↙←↖↑↗"[
        (Math.round((Math.atan2(point.y - s.y, point.x - s.x) * 4) / Math.PI) +
          8) %
          8
      ];
    const arrow = direction(p);
    hud.hidden = locked;
    main.dataset.x = String(Math.round(s.x));
    main.dataset.y = String(Math.round(s.y));
    for (const guard of guards) {
      main.dataset[guard.id + "X"] = String(Math.round(guard.x));
      main.dataset[guard.id + "Y"] = String(Math.round(guard.y));
    }
    const risk = Math.max(...guards.map((g) => g.suspicion));
    const chasing = guards.some((g) => g.chasing);
    const cover = shelters.reduce((a, b) =>
      distance(s, a) < distance(s, b) ? a : b,
    );
    const warning = hidden
      ? t.hidden
      : chasing
        ? t.seen
        : risk > 0
          ? t.fading
          : "";
    const nearbyCover = shelterAt(s);
    const hint = nearbyCover
      ? hidden
        ? t.leaveCover + " · " + t[nearbyCover.object.kind]
        : t.hide + " · " + t[nearbyCover.object.kind]
      : chasing
        ? direction(cover) + " " + t[cover.object.kind]
        : "";
    const status = [warning, hint].filter(Boolean).join(" · ");
    const html = `<div>${t.hero}<br><b>◉ &nbsp;${s.funds} ${t.coin}</b></div><div>${t.quest}<br><b>${arrow} &nbsp;${t[s.stage]}</b></div><div>J &nbsp;${t.journal}　 Esc &nbsp;${t.pause}</div>${site ? "<div>E　" + t[site] + "</div>" : ""}${status ? "<div class=warning>" + status + "</div>" : ""}`;
    if (hud.dataset.content !== html) {
      hud.innerHTML = html;
      hud.dataset.content = html;
    }
  }
}
new Phaser.Game({
  type: Phaser.CANVAS,
  parent: main,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1344,
    height: 756,
  },
  scene: Town,
});
