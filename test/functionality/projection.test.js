import { Bezier } from "../../src/bezier.js";

describe(`projections onto curves`, () => {
  test("on returns the mean parameter of the samples within the tolerance", () => {
    const curve = new Bezier(0, 0, 50, 0, 100, 0);
    expect(curve.on({ x: 0, y: 0 }, 0.1)).toBe(0);
    expect(curve.on({ x: 100, y: 0 }, 0.1)).toBe(1);
    expect(curve.on({ x: 25.5, y: 0 }, 0.6)).toBeCloseTo(0.255);
    expect(curve.on({ x: 25.5, y: 4 }, 0.6)).toBe(false);
  });

  test(`projects onto the correct on-curve point`, () => {
    var b = new Bezier([0, 0, 100, 0, 100, 100]);
    var projection = b.project({ x: 80, y: 20 });
    expect(projection).toEqual({
      x: 75,
      y: 25,
      t: 0.5,
      d: 7.0710678118654755,
    });
  });
});
