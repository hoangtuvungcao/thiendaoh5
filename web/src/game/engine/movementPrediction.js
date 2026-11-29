// Keep only input that follows a server acknowledgement. A delayed correction
// must not erase the steps taken while that reply was on its way to the client.
const MAX_SAMPLES = 64;
const MAX_STEPS = 360;
const MAX_UNSENT_STEPS = 120;

export class MovementPrediction {
  sequence = 0;
  acknowledged = 0;
  samples = [];
  steps = [];

  get pending() {
    return this.samples.length > 0 || this.steps.length > 0;
  }

  track(dx, dy, seconds) {
    if (![dx, dy, seconds].every(Number.isFinite) || seconds <= 0
      || Math.hypot(dx, dy) < 1e-8) return;
    this.steps.push({ dx, dy, seconds: Math.min(0.24, seconds) });
    if (this.steps.length > MAX_UNSENT_STEPS) this.steps.shift();
  }

  sent(sequence, x, y) {
    this.sequence = sequence;
    this.samples.push({ sequence, x, y, steps: this.steps });
    this.steps = [];
    let count = this.samples.reduce((sum, sample) => sum + sample.steps.length, 0);
    while (this.samples.length > MAX_SAMPLES || count > MAX_STEPS) {
      count -= this.samples.shift().steps.length;
    }
  }

  canAcknowledge(sequence) {
    return Number.isSafeInteger(sequence) && sequence > this.acknowledged
      && this.samples.some((sample) => sample.sequence === sequence);
  }

  acknowledge(packet, replay) {
    if (!Number.isFinite(packet.x) || !Number.isFinite(packet.y)
      || !this.canAcknowledge(packet.s)) return null;
    this.acknowledged = packet.s;
    this.samples = this.samples.filter((sample) => sample.sequence > packet.s);
    let position = { x: packet.x, y: packet.y };
    for (const sample of this.samples) {
      for (const step of sample.steps) position = replay(position, step);
      sample.x = position.x;
      sample.y = position.y;
    }
    for (const step of this.steps) position = replay(position, step);
    return position;
  }

  reset() {
    this.acknowledged = this.sequence;
    this.samples = [];
    this.steps = [];
  }
}
