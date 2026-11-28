const finite = (value) => typeof value === 'number' && Number.isFinite(value);
const clamp = (value) => Math.max(0, Math.min(1, value));

// Scores and hold progress come from the server. Only deadline countdowns run
// locally; standing in the circle never creates points on the client.
export function tideView(snapshot, now, map, line) {
  if (!snapshot || snapshot.phase !== 'live' || !finite(snapshot.endsAt)
      || !finite(now) || now >= snapshot.endsAt) return null;
  const scoped = snapshot.map === map && snapshot.line === line;
  let tran = null, leader = null;
  const raw = snapshot.tran;
  if (scoped && raw && finite(raw.x) && finite(raw.y)
      && finite(raw.endsAt) && raw.endsAt > now) {
    const holdMs = finite(raw.holdMs) && raw.holdMs > 0 ? raw.holdMs : 10000;
    tran = {
      ...raw,
      r: finite(raw.r) && raw.r > 0 ? raw.r : 3,
      left: Math.max(0, Math.ceil((Math.min(raw.endsAt, snapshot.endsAt) - now) / 1000)),
      prog: clamp(finite(raw.hold) ? raw.hold / holdMs : finite(raw.prog) ? raw.prog : 0),
    };
  }
  const boss = snapshot.leader;
  if (scoped && boss && typeof boss.id === 'string' && typeof boss.kind === 'string'
      && finite(boss.hp) && boss.hp > 0 && finite(boss.maxHp) && boss.maxHp > 0
      && finite(boss.endsAt) && boss.endsAt > now) {
    leader = {
      ...boss,
      pct: clamp(boss.hp / boss.maxHp),
      left: Math.max(0, Math.ceil((Math.min(boss.endsAt, snapshot.endsAt) - now) / 1000)),
    };
  }
  return { ...snapshot, tran, leader };
}

export class TideFieldView {
  constructor(scene, label) {
    this.scene = scene;
    this.label = label;
    this.ring = null;
    this.text = null;
    this.key = '';
    this.caption = '';
  }

  sync(snapshot, now, map, line) {
    const tran = tideView(snapshot, now, map, line)?.tran;
    if (!tran) {
      this.destroy();
      return;
    }
    this.ring ||= this.scene.add.graphics().setDepth(-5);
    this.text ||= this.scene.add.text(0, 0, '', {
      fontFamily: 'sans-serif', fontStyle: 'bold', fontSize: '14px',
      color: '#ffe7a0', stroke: '#30271d', strokeThickness: 4,
    }).setOrigin(0.5, 1).setDepth(99990);
    const x = tran.x * 32, y = tran.y * 32, r = tran.r * 32;
    const key = `${x}|${y}|${r}|${tran.prog}`;
    if (key !== this.key) {
      this.key = key;
      this.ring.clear().fillStyle(0xf4c85b, 0.14).fillCircle(x, y, r)
        .lineStyle(3, 0xf4c85b, 0.95).strokeCircle(x, y, r);
      if (tran.prog > 0) this.ring.lineStyle(6, 0xfff3b0, 1).beginPath()
        .arc(x, y, r - 6, -Math.PI / 2, -Math.PI / 2 + tran.prog * Math.PI * 2).strokePath();
      this.text.setPosition(x, y - r - 8);
    }
    const caption = this.label(tran);
    if (caption !== this.caption) {
      this.caption = caption;
      this.text.setText(caption);
    }
  }

  destroy() {
    this.ring?.destroy();
    this.text?.destroy();
    this.ring = this.text = null;
    this.key = this.caption = '';
  }
}
