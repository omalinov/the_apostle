// Torso centre and ground line in stride order, including both passing poses.
export const poses = [
  [221, 433],
  [638, 433],
  [1054, 433],
  [1471, 897],
  [223, 899],
  [640, 901],
  [1057, 902],
  [1473, 430],
] as const;
const frameTravel = 10;

export class WalkCycle {
  private travel = 0;
  left = false;

  step(dx: number, dy: number) {
    if (dx) this.left = dx < 0;
    const distance = Math.hypot(dx, dy);
    if (!distance) {
      this.travel = 0;
      return null;
    }
    this.travel = (this.travel + distance) % (poses.length * frameTravel);
    return Math.floor(this.travel / frameTravel);
  }
}
