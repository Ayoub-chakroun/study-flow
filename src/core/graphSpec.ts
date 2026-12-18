/**
 * Reads the small text format used by ```graph blocks in lessons.
 *
 *   A at 0 0                 a vertex, placed on a grid (x to the right, y down)
 *   S1 switch at 1 0 "4096"  a device (switch, router, pc, hub, server) with a small line under it
 *   A - B 7                  an edge with the label 7
 *   A -> B 7                 an arc (one way)
 *   S1:F0/1 - S2:F0/2 19     a link with port names at both ends
 *   done A B A-B             marks: done, seen, good, bad, dim, focus, plain (plain removes a mark)
 *   note A d=0               a small note next to a vertex (or on an edge: note A-B 3/5)
 *   port S1 S2 RP            a badge on the port of S1 that faces S2 (RP, DP, BLK...)
 *   step: Fix A.             starts a step; marks after it add to the steps before
 *   q0 as "{1,2}" at 0 0     a vertex shown with another name (two vertices can show the same name)
 *   start q0                 an arrow coming into q0, for the start state of an automaton
 *   final q2 q3              a double circle, for final (accepting) states
 *
 * Lines starting with # are comments.
 */

export type Tone = 'done' | 'seen' | 'good' | 'bad' | 'dim' | 'focus';
export type Kind = 'vertex' | 'switch' | 'router' | 'pc' | 'hub' | 'server';

export interface GNode { id: string; kind: Kind; x?: number; y?: number; sub?: string; text?: string; start?: boolean; final?: boolean }
export interface GEdge { a: string; b: string; arc: boolean; label: string; portA?: string; portB?: string }

export interface Frame {
  caption: string;
  tone: Record<string, Tone>; // key: node id, or edge key from edgeKey()
  note: Record<string, string>;
  port: Record<string, { text: string; tone?: Tone }>; // key: "S1>S2"
}

export interface GraphSpec { nodes: GNode[]; edges: GEdge[]; frames: Frame[]; errors: string[] }

const KINDS: Kind[] = ['switch', 'router', 'pc', 'hub', 'server'];
const TONES = ['done', 'seen', 'good', 'bad', 'dim', 'focus', 'plain'] as const;
const ID = String.raw`[\p{L}\p{N}_']+`;
const END = String.raw`(${ID})(?::(\S+))?`;
const EDGE_RE = new RegExp(String.raw`^${END}\s*(->|<-|--|-)\s*${END}(?:\s+(.*))?$`, 'u');
const NODE_RE = new RegExp(String.raw`^(${ID})(?:\s+(${KINDS.join('|')}))?(?:\s+as\s+"([^"]*)")?(?:\s+at\s+(-?[\d.]+)[\s,]+(-?[\d.]+))?(?:\s+"([^"]*)")?$`, 'u');

/** One key per pair of vertices, so "A-B" and "B-A" mean the same edge. */
export const edgeKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);

const unquote = (s: string) => s.trim().replace(/^"(.*)"$/, '$1');

/** Port roles get a colour on their own, so STP answers read at a glance. */
export function portTone(text: string): Tone | undefined {
  const t = text.toUpperCase();
  if (/\b(RP|ROOT)\b/.test(t)) return 'good';
  if (/\b(DP|DESIGNATED|DÉSIGNÉ)\b/.test(t)) return 'done';
  if (/\b(BLK|BLOCKED|BLOQUÉ|ALT|NDP|X)\b/.test(t)) return 'bad';
  return undefined;
}

export function parseGraph(source: string): GraphSpec {
  const nodes = new Map<string, GNode>();
  const edges: GEdge[] = [];
  const errors: string[] = [];
  const base: Frame = { caption: '', tone: {}, note: {}, port: {} };
  const frames: Frame[] = [];
  let cur = base;

  const node = (id: string) => {
    if (!nodes.has(id)) nodes.set(id, { id, kind: 'vertex' });
    return nodes.get(id)!;
  };
  // A target is a vertex id, or an edge written A-B, A->B or A>B.
  const target = (word: string): string | undefined => {
    const m = word.match(new RegExp(String.raw`^(${ID})(?:->|-|>)(${ID})$`, 'u'));
    if (m) return edgeKey(m[1], m[2]);
    if (nodes.has(word)) return word;
    return undefined;
  };

  source.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith('#')) return;
    const fail = () => errors.push(`line ${i + 1}: ${line}`);

    const step = line.match(/^step\s*:?\s*(.*)$/i);
    if (step) {
      const prev = frames.at(-1) ?? base;
      cur = { caption: step[1], tone: { ...prev.tone }, note: { ...prev.note }, port: { ...prev.port } };
      frames.push(cur);
      return;
    }
    const [word, ...rest] = line.split(/\s+/);
    if ((TONES as readonly string[]).includes(word)) {
      for (const w of rest) {
        const key = target(w);
        if (!key) { fail(); continue; }
        if (word === 'plain') delete cur.tone[key];
        else cur.tone[key] = word as Tone;
      }
      return;
    }
    if (word === 'start' || word === 'final') {
      if (!rest.length) return fail();
      for (const w of rest) node(w)[word] = true;
      return;
    }
    if (word === 'note') {
      const key = rest[0] && target(rest[0]);
      if (!key) return fail();
      const text = unquote(rest.slice(1).join(' '));
      if (text) cur.note[key] = text;
      else delete cur.note[key];
      return;
    }
    if (word === 'port') {
      const [from, to, ...words] = rest;
      if (!nodes.has(from) || !nodes.has(to)) return fail();
      let tone: Tone | undefined;
      if (words.length > 1 && (TONES as readonly string[]).includes(words.at(-1)!)) tone = words.pop() as Tone;
      const text = unquote(words.join(' '));
      if (text) cur.port[`${from}>${to}`] = { text, tone: tone ?? portTone(text) };
      else delete cur.port[`${from}>${to}`];
      return;
    }
    const e = line.match(EDGE_RE);
    if (e) {
      const [, a, pa, op, b, pb, label = ''] = e;
      node(a);
      node(b);
      const back = op === '<-';
      edges.push({
        a: back ? b : a, b: back ? a : b, arc: op === '->' || back, label: unquote(label),
        portA: back ? pb : pa, portB: back ? pa : pb,
      });
      return;
    }
    const n = line.match(NODE_RE);
    if (n) {
      const g = node(n[1]);
      if (n[2]) g.kind = n[2] as Kind;
      if (n[3] !== undefined) g.text = n[3];
      if (n[4] !== undefined) { g.x = Number(n[4]); g.y = Number(n[5]); }
      if (n[6] !== undefined) g.sub = n[6];
      return;
    }
    fail();
  });

  // Each step starts from the one before, so marks written before the first step hold in every step.
  if (frames.length === 0) frames.push(base);
  return { nodes: [...nodes.values()], edges, frames, errors };
}
