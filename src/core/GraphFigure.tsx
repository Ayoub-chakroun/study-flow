import { useMemo, type ReactNode } from 'react';
import { edgeKey, parseGraph, type Frame, type GEdge, type GNode, type GraphSpec, type Kind, type Tone } from './graphSpec';
import { useT } from './i18n';
import { StepThrough } from './StepThrough';

/**
 * Draws a ```graph block from a lesson: vertices, edges, arcs and network devices,
 * with marks for the answer and, when the block has steps, Back and Next to walk through it.
 * Colours come from the theme, so the drawing follows light, dark and the other themes.
 */

const UNIT = 86; // one grid square in the drawing

type P = { x: number; y: number };

// Half width and half height of each shape, used to stop lines at the shape's edge.
const SIZE: Record<Kind, [number, number]> = {
  vertex: [17, 17], router: [21, 21], switch: [27, 16], hub: [25, 13], pc: [20, 15], server: [15, 21],
};

const nodeName = (n: GNode) => n.text ?? n.id.replace(/_/g, ' ');
const idSize = (text: string) => ([...text].length > 3 ? 12 : 15);

/** Half width and half height of a node. A vertex with a long name becomes a pill, so the name fits. */
function dims(n: GNode): [number, number] {
  const [w, h] = SIZE[n.kind];
  if (n.kind !== 'vertex') return [w, h];
  const text = nodeName(n);
  return [Math.max(w, textWidth(text, idSize(text)) / 2 + 2), h];
}

/** Final states get a second ring, so lines stop at the outer one. */
const RING = 4;

function place(nodes: GNode[]): Map<string, P> {
  const at = new Map<string, P>();
  const placed = nodes.filter((n) => n.x !== undefined);
  if (placed.length === 0) {
    // No positions given: put the vertices on a circle, the first one on the left.
    const r = Math.max(1.1, nodes.length * 0.3);
    nodes.forEach((n, i) => {
      const a = Math.PI + (2 * Math.PI * i) / nodes.length;
      at.set(n.id, { x: (r + r * Math.cos(a)) * UNIT, y: (r + r * Math.sin(a)) * UNIT * 0.8 });
    });
    return at;
  }
  const bottom = Math.max(...placed.map((n) => n.y!));
  let spare = 0;
  for (const n of nodes) {
    if (n.x !== undefined) at.set(n.id, { x: n.x * UNIT, y: n.y! * UNIT });
    else at.set(n.id, { x: spare++ * UNIT, y: (bottom + 1) * UNIT });
  }
  return at;
}

interface Box { kind: Kind; w: number; h: number; ring: number }

const box = (n: GNode): Box => {
  const [w, h] = dims(n);
  return { kind: n.kind, w, h, ring: n.final ? RING : 0 };
};

/** Where a line coming from direction (dx, dy) meets the shape around a node. */
function rim(b: Box, dx: number, dy: number, extra = 0): number {
  const len = Math.hypot(dx, dy) || 1;
  const w = b.w + b.ring;
  const h = b.h + b.ring;
  if ((b.kind === 'vertex' && b.w === b.h) || b.kind === 'router') return w + extra;
  const t = Math.min(w / Math.abs(dx / len || 1e-9), h / Math.abs(dy / len || 1e-9));
  return t + extra;
}

const towards = (p: P, q: P, d: number): P => {
  const len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
  return { x: p.x + ((q.x - p.x) / len) * d, y: p.y + ((q.y - p.y) / len) * d };
};

const textWidth = (s: string, size: number) => [...s].length * size * 0.58 + 10;

function Pill({ x, y, text, className, size = 13 }: { x: number; y: number; text: string; className: string; size?: number }) {
  const w = textWidth(text, size);
  const h = size + 8;
  return (
    <g className={className}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} />
      <text x={x} y={y + size * 0.36} fontSize={size} textAnchor="middle">{text}</text>
    </g>
  );
}

function Shape({ b }: { b: Box }) {
  const { kind, w, h } = b;
  switch (kind) {
    case 'switch':
      return <rect className="g-shape" x={-w} y={-h} width={2 * w} height={2 * h} rx={7} />;
    case 'hub':
      return <rect className="g-shape" x={-w} y={-h} width={2 * w} height={2 * h} rx={h} />;
    case 'router':
      return <circle className="g-shape" r={w} />;
    case 'pc':
      return (
        <>
          <rect className="g-shape" x={-w} y={-h} width={2 * w} height={2 * h - 6} rx={4} />
          <path className="g-stand" d={`M -8 ${h + 2} H 8 M 0 ${h - 6} V ${h + 2}`} />
        </>
      );
    case 'server':
      return <rect className="g-shape" x={-w} y={-h} width={2 * w} height={2 * h} rx={4} />;
    default:
      if (w > h) return <rect className="g-shape" x={-w} y={-h} width={2 * w} height={2 * h} rx={h} />;
      return <circle className="g-shape" r={w} />;
  }
}

/** The second ring of a final state, drawn around the shape. */
function Ring({ b }: { b: Box }) {
  const w = b.w + RING;
  const h = b.h + RING;
  if (b.w > b.h) return <rect className="g-ring" x={-w} y={-h} width={2 * w} height={2 * h} rx={h} />;
  return <circle className="g-ring" r={w} />;
}

const SIDE_ANGLES = [-Math.PI / 2, Math.PI, 0, Math.PI / 2];

/**
 * Picks the side of a node with the most room from its edges: used for loops (top first)
 * and for the start arrow (left first), so they don't sit on another line.
 */
function freeSide(id: string, spec: GraphSpec, at: Map<string, P>, order: number[], taken: number[] = []): number {
  const p = at.get(id)!;
  const dirs = spec.edges
    .filter((e) => (e.a === id) !== (e.b === id))
    .map((e) => {
      const q = at.get(e.a === id ? e.b : e.a)!;
      return Math.atan2(q.y - p.y, q.x - p.x);
    })
    .concat(taken);
  const gap = (a: number) => Math.min(Math.PI, ...dirs.map((d) => Math.abs(Math.atan2(Math.sin(a - d), Math.cos(a - d)))));
  // The first side in the order that is clear of lines wins, else the clearest one.
  const clear = order.find((a) => gap(a) >= Math.PI / 3);
  if (clear !== undefined) return clear;
  return order.reduce((best, a) => (gap(a) > gap(best) ? a : best), order[0]);
}

const START_SIDES = [Math.PI, -Math.PI / 2, Math.PI / 2, 0];

/** Which side each start arrow comes from, so loops can keep away from it. */
function startSides(spec: GraphSpec, at: Map<string, P>): Map<string, number> {
  return new Map(spec.nodes.filter((n) => n.start).map((n) => [n.id, freeSide(n.id, spec, at, START_SIDES)]));
}

interface Drawn { key: string; d: string; arrow?: string; mid: P; ends: [P, P] }

function drawEdges(spec: GraphSpec, at: Map<string, P>, boxes: Map<string, Box>): Drawn[] {
  // Edges between the same two vertices bend apart so each one stays visible.
  const groups = new Map<string, GEdge[]>();
  const startAt = startSides(spec, at);
  for (const e of spec.edges) {
    const k = edgeKey(e.a, e.b);
    groups.set(k, [...(groups.get(k) ?? []), e]);
  }
  return spec.edges.map((e, idx) => {
    const key = edgeKey(e.a, e.b);
    const p = at.get(e.a)!;
    const q = at.get(e.b)!;
    if (e.a === e.b) {
      // A loop sits on the side with the most room, top first.
      const b = boxes.get(e.a)!;
      const ang = freeSide(e.a, spec, at, SIDE_ANGLES, startAt.has(e.a) ? [startAt.get(e.a)!] : []);
      const ux = Math.cos(ang);
      const uy = Math.sin(ang);
      const r = Math.abs(ux) * (b.w + b.ring) + Math.abs(uy) * (b.h + b.ring) - 2;
      // (ux, uy) points out of the node, (vx, vy) along its side.
      const vx = -uy;
      const vy = ux;
      const at2 = (out: number, side: number) => ({ x: p.x + ux * out + vx * side, y: p.y + uy * out + vy * side });
      const s = at2(r, -9);
      const t = at2(r, 9);
      const c1 = at2(r + 46, -34);
      const c2 = at2(r + 46, 34);
      const d = `M ${s.x} ${s.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${t.x} ${t.y}`;
      return { key: key + '#' + idx, d, arrow: e.arc ? arrowHead(at2(r + 26, 24), t) : undefined, mid: at2(r + 40, 0), ends: [s, t] };
    }
    const group = groups.get(key)!;
    const n = group.indexOf(e);
    // Same direction for the whole group, so two opposite arcs bend to opposite sides.
    const flip = e.a < e.b ? 1 : -1;
    const bend = (n - (group.length - 1) / 2) * 30 * flip;
    const len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
    const nx = -(q.y - p.y) / len;
    const ny = (q.x - p.x) / len;
    const c = { x: (p.x + q.x) / 2 + nx * bend, y: (p.y + q.y) / 2 + ny * bend };
    const aim = bend === 0 ? q : c;
    const s = towards(p, aim, rim(boxes.get(e.a)!, aim.x - p.x, aim.y - p.y, 2));
    const back = bend === 0 ? p : c;
    const t = towards(q, back, rim(boxes.get(e.b)!, back.x - q.x, back.y - q.y, e.arc ? 3 : 2));
    const d = bend === 0 ? `M ${s.x} ${s.y} L ${t.x} ${t.y}` : `M ${s.x} ${s.y} Q ${c.x} ${c.y} ${t.x} ${t.y}`;
    const mid = bend === 0 ? { x: (s.x + t.x) / 2, y: (s.y + t.y) / 2 } : { x: (s.x + 2 * c.x + t.x) / 4, y: (s.y + 2 * c.y + t.y) / 4 };
    return { key: key + '#' + idx, d, arrow: e.arc ? arrowHead(back, t) : undefined, mid, ends: [s, t] };
  });
}

function arrowHead(from: P, tip: P): string {
  const len = Math.hypot(tip.x - from.x, tip.y - from.y) || 1;
  const ux = (tip.x - from.x) / len;
  const uy = (tip.y - from.y) / len;
  const b = { x: tip.x - ux * 11, y: tip.y - uy * 11 };
  return `M ${tip.x} ${tip.y} L ${b.x - uy * 5.5} ${b.y + ux * 5.5} L ${b.x + uy * 5.5} ${b.y - ux * 5.5} Z`;
}

interface Badge { key: string; x: number; y: number; text: string; port: string }

/** Port badges sit right next to their own end of the link, so two badges on one link stay apart. */
function portBadges(spec: GraphSpec, drawn: Drawn[], frame: Frame): Badge[] {
  const out: Badge[] = [];
  drawn.forEach((d, i) => {
    const e = spec.edges[i];
    for (const [from, to, name, near, far] of [[e.a, e.b, e.portA, d.ends[0], d.ends[1]], [e.b, e.a, e.portB, d.ends[1], d.ends[0]]] as const) {
      const port = `${from}>${to}`;
      const text = [name, frame.port[port]?.text].filter(Boolean).join(' ');
      if (!text) continue;
      const len = Math.hypot(far.x - near.x, far.y - near.y) || 1;
      const along = Math.abs(far.x - near.x) / len;
      const p = towards(near, far, Math.min((along * textWidth(text, 11)) / 2 + (1 - along) * 10 + 4, len * 0.4));
      out.push({ key: d.key + from, x: p.x, y: p.y, text, port });
    }
  });
  return out;
}

const segDist = (p: P, a: P, b: P) => {
  const l2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2 || 1;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / l2));
  return Math.hypot(p.x - a.x - t * (b.x - a.x), p.y - a.y - t * (b.y - a.y));
};

const SIDES = [-90, -45, -135, 0, 180, 45, 135, 90].map((d) => (d * Math.PI) / 180);

function besideNode(b: Box, angle: number, halfW: number, halfH: number): P {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const d = rim(b, dx, dy) + Math.abs(dx) * halfW + Math.abs(dy) * halfH + 4;
  return { x: dx * d, y: dy * d };
}

/**
 * Picks where each vertex's note and small line go: the side with the most room away from
 * lines, weights, badges and other vertices. It is worked out once for all steps, so notes don't jump.
 */
function layoutLabels(spec: GraphSpec, at: Map<string, P>, drawn: Drawn[], boxes: Map<string, Box>, starts: Map<string, [P, P]>) {
  const segs: [P, P][] = drawn.flatMap((d, i) => {
    const e = spec.edges[i];
    const [s, t] = d.ends;
    return e.a === e.b ? [[s, d.mid], [d.mid, t]] : d.d.includes('Q') ? [[s, d.mid], [d.mid, t]] : [[s, t]];
  });
  for (const seg of starts.values()) segs.push(seg);
  const points: P[] = drawn.filter((_, i) => spec.edges[i].label).map((d) => d.mid);
  for (const f of spec.frames) for (const b of portBadges(spec, drawn, f)) points.push(b);
  const centres = [...at.values()];

  const room = (c: P, halfW: number, self: P) => {
    const probes = [c, { x: c.x - halfW + 6, y: c.y }, { x: c.x + halfW - 6, y: c.y }];
    let r = Infinity;
    for (const [a, b] of segs) for (const q of probes) r = Math.min(r, segDist(q, a, b) - 9);
    for (const q of points) r = Math.min(r, Math.hypot(q.x - c.x, q.y - c.y) - halfW - 14);
    for (const q of centres) if (q !== self) r = Math.min(r, Math.hypot(q.x - c.x, q.y - c.y) - halfW - 20);
    return r;
  };

  const sub = new Map<string, number>();
  const note = new Map<string, P>();
  for (const n of spec.nodes) {
    const p = at.get(n.id)!;
    const h = boxes.get(n.id)!.h;
    if (n.sub) {
      const halfW = textWidth(n.sub, 11) / 2;
      const down = room({ x: p.x, y: p.y + h + 11 }, halfW, p);
      const up = room({ x: p.x, y: p.y - h - 11 }, halfW, p);
      sub.set(n.id, up > down + 6 && down < 4 ? -1 : 1);
      // The small line is in the way too.
      points.push({ x: p.x, y: p.y + sub.get(n.id)! * (h + 11) });
    }
  }
  for (const n of spec.nodes) {
    const texts = spec.frames.map((f) => f.note[n.id]).filter(Boolean);
    if (!texts.length) continue;
    const p = at.get(n.id)!;
    const halfW = Math.max(...texts.map((x) => textWidth(x, 12))) / 2;
    let best: P | undefined;
    let bestRoom = -Infinity;
    for (const a of SIDES) {
      if (n.sub && Math.sign(Math.sin(a)) === sub.get(n.id) && Math.abs(Math.sin(a)) > 0.1) continue;
      const off = besideNode(boxes.get(n.id)!, a, halfW, 10);
      const r = room({ x: p.x + off.x, y: p.y + off.y }, halfW, p);
      if (r > bestRoom + 3) { best = off; bestRoom = r; }
    }
    note.set(n.id, best!);
  }
  return { sub, note };
}

const cls = (base: string, tone?: Tone, changed?: boolean) =>
  base + (tone ? ' t-' + tone : '') + (changed ? ' changed' : '');

function Picture({ spec, frame, before, label }: { spec: GraphSpec; frame: Frame; before?: Frame; label: string }) {
  const boxes = useMemo(() => new Map(spec.nodes.map((n) => [n.id, box(n)])), [spec]);
  const at = useMemo(() => place(spec.nodes), [spec]);
  const drawn = useMemo(() => drawEdges(spec, at, boxes), [spec, at, boxes]);
  // The start arrow comes in from the side with the most room, left first.
  const starts = useMemo(() => {
    const m = new Map<string, [P, P]>();
    const startAt = startSides(spec, at);
    for (const n of spec.nodes.filter((x) => x.start)) {
      const p = at.get(n.id)!;
      const a = startAt.get(n.id)!;
      const dir = { x: p.x + Math.cos(a), y: p.y + Math.sin(a) };
      const tip = towards(p, dir, rim(boxes.get(n.id)!, Math.cos(a), Math.sin(a), 3));
      m.set(n.id, [towards(p, dir, rim(boxes.get(n.id)!, Math.cos(a), Math.sin(a), 34)), tip]);
    }
    return m;
  }, [spec, at, boxes]);
  const labels = useMemo(() => layoutLabels(spec, at, drawn, boxes, starts), [spec, at, drawn, boxes, starts]);
  const badges = portBadges(spec, drawn, frame);

  // What changed since the step before gets the highlighter, so the eye goes there first.
  // Only what was added or changed gets the highlighter; a mark that goes away does not.
  const moved = (key: string) =>
    !!before &&
    ((frame.tone[key] !== undefined && before.tone[key] !== frame.tone[key]) ||
      (frame.note[key] !== undefined && before.note[key] !== frame.note[key]));
  const portMoved = (key: string) =>
    !!before && frame.port[key] !== undefined && before.port[key]?.text !== frame.port[key]?.text;

  // The drawing is cut to what is in it: vertices, their notes and small lines, and loops.
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const grow = (x: number, y: number, w = 0, h = 0) => {
    minX = Math.min(minX, x - w); maxX = Math.max(maxX, x + w); minY = Math.min(minY, y - h); maxY = Math.max(maxY, y + h);
  };
  for (const n of spec.nodes) {
    const p = at.get(n.id)!;
    const { w, h, ring } = boxes.get(n.id)!;
    grow(p.x, p.y, w + ring + 6, h + ring + 6);
    if (n.sub) grow(p.x, p.y + labels.sub.get(n.id)! * (h + 11), textWidth(n.sub, 11) / 2, 9);
    const off = labels.note.get(n.id);
    if (off) {
      const widest = Math.max(...spec.frames.map((f) => (f.note[n.id] ? textWidth(f.note[n.id], 12) : 0)));
      grow(p.x + off.x, p.y + off.y, widest / 2, 11);
    }
  }
  for (const d of drawn) grow(d.mid.x, d.mid.y, 16, 14);
  for (const [s] of starts.values()) grow(s.x, s.y, 4, 4);
  minX -= 8; maxX += 8; minY -= 8; maxY += 8;
  const width = maxX - minX;

  return (
    <svg
      className="graph-svg"
      viewBox={`${minX} ${minY} ${width} ${maxY - minY}`}
      style={{ maxWidth: Math.round(width * 1.25) }}
      role="img"
      aria-label={label}
    >
      {drawn.map((d, i) => {
        const e = spec.edges[i];
        const key = edgeKey(e.a, e.b);
        const tone = frame.tone[key];
        const changed = moved(key) || tone === 'focus';
        return (
          <g key={d.key} className={cls('g-edge', tone, changed)}>
            {changed && <path className="g-mark" d={d.d} />}
            <path className="g-line" d={d.d} />
            {d.arrow && <path className="g-arrow" d={d.arrow} />}
          </g>
        );
      })}
      {drawn.map((d, i) => {
        const e = spec.edges[i];
        const key = edgeKey(e.a, e.b);
        const text = frame.note[key] ?? e.label;
        return text ? <Pill key={d.key} x={d.mid.x} y={d.mid.y} text={text} className={cls('g-weight', frame.tone[key], frame.note[key] !== undefined && moved(key))} /> : null;
      })}
      {[...starts].map(([id, [s, t]]) => (
        <g key={'start-' + id} className="g-start">
          <path className="g-line" d={`M ${s.x} ${s.y} L ${t.x} ${t.y}`} />
          <path className="g-arrow" d={arrowHead(s, t)} />
        </g>
      ))}
      {badges.map((b) => (
        <Pill key={b.key} x={b.x} y={b.y} size={11} text={b.text} className={cls('g-port', frame.port[b.port]?.tone, portMoved(b.port))} />
      ))}
      {spec.nodes.map((n) => {
        const p = at.get(n.id)!;
        const tone = frame.tone[n.id];
        const changed = moved(n.id) || tone === 'focus';
        const b = boxes.get(n.id)!;
        const { w, h } = b;
        const name = nodeName(n);
        const note = frame.note[n.id];
        const np = labels.note.get(n.id);
        return (
          <g key={n.id} className={cls('g-node g-' + n.kind, tone, changed)} transform={`translate(${p.x} ${p.y})`}>
            {changed && <ellipse className="g-mark" rx={w + b.ring + 9} ry={h + b.ring + 9} />}
            {n.final && <Ring b={b} />}
            <Shape b={b} />
            <text className="g-id" y={n.kind === 'pc' ? 1 : 5} fontSize={idSize(name)} textAnchor="middle">{name}</text>
            {n.sub && <text className="g-sub" y={labels.sub.get(n.id)! * (h + 11) + 4} fontSize={11} textAnchor="middle">{n.sub}</text>}
            {note && np && <Pill x={np.x} y={np.y} text={note} size={12} className={'g-note' + (before && before.note[n.id] !== note ? ' changed' : '')} />}
          </g>
        );
      })}
    </svg>
  );
}

/** A ```graph block: a still drawing, or a step-by-step one when the block has "step:" lines. */
export function GraphFigure({ source, renderText }: { source: string; renderText: (md: string) => ReactNode }) {
  const t = useT();
  const spec = useMemo(() => parseGraph(source), [source]);
  const label = t('Graph with {n} vertices and {m} edges', { n: spec.nodes.length, m: spec.edges.length });
  if (spec.errors.length) return <pre className="diagram-error">{t('Graph lines not understood:')}{'\n' + spec.errors.join('\n')}</pre>;
  if (spec.frames.length === 1) {
    return (
      <figure className="visual graph-still">
        <Picture spec={spec} frame={spec.frames[0]} label={label} />
        {spec.frames[0].caption && <figcaption className="stepper-caption">{renderText(spec.frames[0].caption)}</figcaption>}
      </figure>
    );
  }
  return (
    <StepThrough
      count={spec.frames.length}
      label={label}
      render={(i) => ({
        picture: <Picture spec={spec} frame={spec.frames[i]} before={i > 0 ? spec.frames[i - 1] : undefined} label={label} />,
        caption: <div className="stepper-text">{renderText(spec.frames[i].caption)}</div>,
      })}
    />
  );
}
