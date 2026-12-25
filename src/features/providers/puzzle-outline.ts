type Point = [number, number];

// Trace the exposed edges first so inner and outer turns share the same curve.
export function roundedOutline(xs: number[], spans: [number, number][][], radius: number) {
  const ys = [...new Set(spans.flat(2))].sort((a, b) => a - b);
  const edges = new Map<string, Point>();
  function edge(a: Point, b: Point) {
    if (!edges.delete(`${b}:${a}`)) {
      edges.set(`${a}:${b}`, b);
    }
  }
  spans.forEach((column, i) => {
    for (let j = 1; j < ys.length; j++) {
      const mid = (ys[j - 1] + ys[j]) / 2;
      if (!column.some(([top, bottom]) => top <= mid && mid < bottom)) {
        continue;
      }
      const a: Point = [xs[i], ys[j - 1]];
      const b: Point = [xs[i + 1], ys[j - 1]];
      const c: Point = [xs[i + 1], ys[j]];
      const d: Point = [xs[i], ys[j]];
      edge(a, b);
      edge(b, c);
      edge(c, d);
      edge(d, a);
    }
  });

  const outgoing = new Map<string, Point[]>();
  for (const [key, end] of edges) {
    const origin = key.split(":")[0];
    const choices = outgoing.get(origin) ?? [];
    choices.push(end);
    outgoing.set(origin, choices);
  }

  let path = "";
  while (outgoing.size) {
    const origin = outgoing.keys().next().value!;
    const loop: Point[] = [];
    let point = origin.split(",").map(Number) as Point;
    do {
      const choices = outgoing.get(String(point))!;
      const previous = loop.at(-1);
      // At a diagonal contact, turn right to keep separate pieces rounded.
      if (previous && choices.length === 2) {
        const [x, y] = point;
        const [nx, ny] = choices[0];
        if ((x - previous[0]) * (ny - y) > (y - previous[1]) * (nx - x)) {
          choices.reverse();
        }
      }
      loop.push(point);
      if (choices.length === 1) {
        outgoing.delete(String(point));
      }
      point = choices.pop()!;
    } while (String(point) !== origin);

    const corners = loop.filter((_, i) => {
      const prev = loop[(i + loop.length - 1) % loop.length];
      const next = loop[(i + 1) % loop.length];
      return prev[0] !== next[0] && prev[1] !== next[1];
    });
    corners.forEach(([x, y], i) => {
      const prev = corners[(i + corners.length - 1) % corners.length];
      const next = corners[(i + 1) % corners.length];
      // Inward turns are joins. Keep the full radius on exposed tile corners.
      const inward = (x - prev[0]) * (next[1] - y) < (y - prev[1]) * (next[0] - x);
      const r = Math.min(
        inward ? radius / 2 : radius,
        Math.hypot(prev[0] - x, prev[1] - y) / 2,
        Math.hypot(next[0] - x, next[1] - y) / 2,
      );
      const toward = ([px, py]: Point) =>
        `${x + Math.sign(px - x) * r} ${y + Math.sign(py - y) * r}`;
      path += `${i ? "L" : "M"}${toward(prev)} Q${x} ${y} ${toward(next)}`;
    });
    path += "Z";
  }
  return path;
}
