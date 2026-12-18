/**
 * A rehype step for lesson Markdown. It gives the page a visible shape without changing any lesson file:
 * - every `###` heading and what follows it becomes a <section class="part part-KIND">, so worked examples,
 *   exam recipes, common mistakes and one-line summaries can each look different (see index.css);
 * - a paragraph that opens with a short bold label ("Task.", "Step 2:", "Question 1.", "Check the result.")
 *   marks that label, so the steps of a solution are easy to find.
 * Headings are matched in English and French, as WRITING.md names them.
 */

type Node = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: Node[] };

const kinds: [string, RegExp][] = [
  ['worked', /^(worked example|exemple (résolu|corrigé)|exam-style exercise|exercice type examen)/i],
  ['recipe', /^(exam recipe|méthode pour l'examen)/i],
  ['mistakes', /^(common mistakes|mistakes students make|erreurs (fréquentes|des étudiants))/i],
  ['summary', /^(in one sentence|en une phrase|remember this|à retenir)/i],
  ['goals', /^(what you will be able to do|ce que tu sauras faire)/i],
  ['step', /^(step|étape)\s*\d+/i],
];

const text = (n: Node): string => n.value ?? (n.children ?? []).map(text).join('');

function addClass(n: Node, ...names: string[]) {
  const p = (n.properties ??= {});
  const now = Array.isArray(p.className) ? (p.className as string[]) : typeof p.className === 'string' ? [p.className] : [];
  p.className = [...now, ...names];
}

/** Marks the bold label that opens a paragraph, if it is short and ends like a label. */
function markLead(p: Node) {
  const first = (p.children ?? []).find((c) => !(c.type === 'text' && !c.value?.trim()));
  if (first?.type !== 'element' || first.tagName !== 'strong') return;
  const label = text(first).trim();
  const named = /^(step|étape|question|q\d|task|énoncé|exercise|exercice|check|vérif|answer|réponse|solution)\b/i.test(label);
  // French puts the colon after the bold word: "**Question** : ...".
  const kids = p.children ?? [];
  const after = kids[kids.indexOf(first) + 1];
  const endsLikeLabel = /[.:]$/.test(label) || (after?.type === 'text' && /^\s*:/.test(after.value ?? ''));
  if (label.length > (named ? 110 : 48) || !endsLikeLabel) return;
  const kind = /^(check|vérif|answer|réponse|result|résultat)/i.test(label) ? 'lead-check'
    : /^(question|q\d|task|énoncé|exercise|exercice|text\b|texte)/i.test(label) ? 'lead-q' : '';
  addClass(first, 'lead', ...(kind ? [kind] : []));
  if (kind === 'lead-q') addClass(p, 'lead-q-para');
}

function walk(n: Node) {
  for (const c of n.children ?? []) {
    if (c.type !== 'element') continue;
    if (c.tagName === 'p') markLead(c);
    // Code, maths and diagrams never hold labels worth marking.
    if (c.tagName !== 'pre' && c.tagName !== 'code') walk(c);
  }
}

export function rehypeLessonParts() {
  return (tree: Node) => {
    walk(tree);
    const out: Node[] = [];
    let part: Node | undefined;
    for (const c of tree.children ?? []) {
      if (c.type === 'element' && c.tagName === 'h3') {
        const kind = kinds.find(([, re]) => re.test(text(c).trim()))?.[0];
        part = { type: 'element', tagName: 'section', properties: { className: ['part', ...(kind ? [`part-${kind}`] : [])] }, children: [c] };
        out.push(part);
      } else if (c.type === 'element' && (c.tagName === 'h2' || c.tagName === 'hr')) {
        part = undefined;
        out.push(c);
      } else if (part) part.children!.push(c);
      else out.push(c);
    }
    tree.children = out;
  };
}
