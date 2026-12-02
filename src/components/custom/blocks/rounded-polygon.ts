export type Vertex = { x: number; y: number; r: number };

/**
 * One continuous rounded path through `pts`, closed.
 *
 * The folder's back panel is drawn as a single path so the tab and the body
 * share one silhouette. Two stacked elements cannot do this: a fillet where
 * the tab meets the body would have to straddle the boundary between them, so
 * the join always shows a notch and the slant corners can never round.
 *
 * `smoothing` follows the squircle convention (0 is a plain circular fillet,
 * 0.6 is the default): tangent points slide outward along each edge while
 * control points stay at their circular distance, so curvature ramps in
 * gradually. Convex and concave corners use the same math, which is what lets
 * the slant's inner corner round too. The front pocket reuses it as a
 * clip-path, so the pocket's squircle and the body's fillets match exactly.
 */
export function roundedPolygon(pts: Vertex[], smoothing = 0.6) {
  const n = pts.length;
  const unit = (x: number, y: number) => {
    const l = Math.hypot(x, y) || 1;
    return { x: x / l, y: y / l };
  };

  const cs = pts.map((p, i) => {
    const prev = pts[(i - 1 + n) % n];
    const next = pts[(i + 1) % n];
    const inV = unit(p.x - prev.x, p.y - prev.y);
    const outV = unit(next.x - p.x, next.y - p.y);
    const phi = Math.acos(Math.max(-1, Math.min(1, inV.x * outV.x + inV.y * outV.y)));
    const flat = phi < 1e-4;
    // tangent distance for a fillet of radius r across a turn of `phi`
    const t = flat ? 0 : p.r * Math.tan(phi / 2);
    // control-point distance from the corner: the exact circular-fillet value,
    // held fixed while `smoothing` pushes the tangent points outward
    const dC = flat ? 0 : t * (1 - ((4 / 3) * Math.tan(phi / 4)) / Math.tan(phi / 2));
    return { p, inV, outV, t, dC, T: t * (1 + smoothing) };
  });

  // two fillets sharing an edge must never overrun it
  for (let i = 0; i < n; i++) {
    const a = cs[i];
    const b = cs[(i + 1) % n];
    const edge = Math.hypot(b.p.x - a.p.x, b.p.y - a.p.y);
    const need = a.T + b.T;
    if (need > edge && need > 0) {
      const k = edge / need;
      a.T *= k;
      a.dC *= k;
      b.T *= k;
      b.dC *= k;
    }
  }

  const d: string[] = [];
  cs.forEach((c, i) => {
    const ax = c.p.x - c.inV.x * c.T, ay = c.p.y - c.inV.y * c.T;
    const bx = c.p.x + c.outV.x * c.T, by = c.p.y + c.outV.y * c.T;
    const c1x = c.p.x - c.inV.x * c.dC, c1y = c.p.y - c.inV.y * c.dC;
    const c2x = c.p.x + c.outV.x * c.dC, c2y = c.p.y + c.outV.y * c.dC;
    d.push(`${i === 0 ? "M" : "L"} ${ax.toFixed(2)} ${ay.toFixed(2)}`);
    d.push(`C ${c1x.toFixed(2)} ${c1y.toFixed(2)} ${c2x.toFixed(2)} ${c2y.toFixed(2)} ${bx.toFixed(2)} ${by.toFixed(2)}`);
  });
  return `${d.join(" ")} Z`;
}

/**
 * The back panel and tab shared by the library's folders: a tab on the left
 * and a body below it, drawn as one rounded silhouette. `Folder` and the
 * Design folders call this so every folder's corners and tab slant match.
 * `r` is the body's corner radius; the tab corners derive from it.
 */
export function folderOutline(w: number, h: number, r = w * 0.08) {
  const tabW = w * 0.42;
  const tabH = h * 0.13;
  const tabCut = tabH * 1.1;
  // Clockwise from the tab's top-left. There is deliberately no vertex where
  // the tab meets the body on the left: that edge is one straight run from
  // (0, 0) to (0, h), which is precisely what removes the old notch.
  return roundedPolygon([
    { x: 0, y: 0, r: r * 0.55 }, // tab top-left
    { x: tabW - tabCut, y: 0, r: r * 0.9 }, // slant starts (convex)
    { x: tabW, y: tabH, r: r * 1.2 }, // slant meets the body top (concave)
    { x: w, y: tabH, r }, // body top-right
    { x: w, y: h, r }, // body bottom-right
    { x: 0, y: h, r }, // body bottom-left
  ]);
}

/**
 * The Design folders' silhouette: a tab on the left, a body whose sides lean in
 * towards the bottom, and the same fillets as `folderOutline` (so the corners
 * read as `Folder`'s). The leaning body and the long tab slant are the Design
 * folders' own shape.
 */
export function designFolderOutline(w: number, h: number, r = w * 0.08) {
  return roundedPolygon([
    { x: w * 0.003, y: 0, r: r * 0.55 }, // tab top-left
    { x: w * 0.515, y: 0, r: r * 0.9 }, // slant starts (convex)
    { x: w * 0.618, y: h * 0.219, r: r * 1.2 }, // slant meets the body top (concave)
    { x: w * 0.997, y: h * 0.219, r }, // body top-right
    { x: w * 0.9545, y: h, r }, // body bottom-right
    { x: w * 0.045, y: h, r }, // body bottom-left
  ]);
}
