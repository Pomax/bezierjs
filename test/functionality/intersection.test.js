import { Bezier } from "../../src/bezier.js";

describe(`Intersection testing`, () => {
  test(`line/curve intersection`, () => {
    var b = new Bezier(76, 250, 77, 150, 220, 50);
    var line = { p1: { x: 13, y: 140 }, p2: { x: 213, y: 140 } };
    var intersections = b.intersects(line);

    expect(intersections.length).toBe(1); // curve intersects horizontal
    expect(intersections[0]).toBe(0.55); // curve intersects horizontal
  });

  test("quadratic with nearly linear x coordinates crosses a vertical segment", () => {
    const curve = new Bezier(1, 0, 0.25, 1, -0.5 + Number.EPSILON, 0);
    const bottom = { x: 0, y: -1 };
    const top = { x: 0, y: 1 };

    for (const [p1, p2] of [
      [bottom, top],
      [top, bottom],
    ]) {
      const intersections = curve.intersects({ p1, p2 });
      expect(intersections).toHaveLength(1);
      expect(intersections[0]).toBeCloseTo(2 / 3, 14);
    }

    expect(curve.intersects({ p1: { x: 0, y: 0.5 }, p2: top })).toEqual([]);
  });

  test("quadratic tangent to a line at its starting point", () => {
    const curve = new Bezier(0, 0, 1, 0, 2, 1);
    const line = { p1: { x: -1, y: 0 }, p2: { x: 1, y: 0 } };
    expect(curve.intersects(line).map(Math.abs)).toEqual([0, 0]);
  });
});
