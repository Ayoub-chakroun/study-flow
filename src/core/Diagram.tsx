import { useEffect, useId, useState } from 'react';

/**
 * A wide diagram shrunk to a phone's width has text too small to read.
 * Keep it at 60% of its natural size or more, and let it scroll sideways.
 */
function keepReadable(svg: string) {
  const m = svg.match(/max-width:\s*([\d.]+)px/);
  if (!m) return svg;
  const w = parseFloat(m[1]);
  return svg.replace(m[0], `max-width: none; width: min(${w}px, max(100%, ${Math.round(w * 0.6)}px))`);
}

/**
 * Renders a Mermaid diagram written in a lesson as a ```mermaid code block.
 * Mermaid is loaded only when a lesson has a diagram, so the app starts fast.
 */
export function Diagram({ code }: { code: string }) {
  const id = 'diagram-' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { default: mermaid } = await import('mermaid');
      const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const css = getComputedStyle(document.documentElement);
      // High contrast mixes some colours with color-mix(), which mermaid cannot read, so turn every
      // colour into plain #rrggbb by painting it on a 1-pixel canvas first.
      const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const plain = (value: string) => {
        if (!pen || !value.includes('(')) return value;
        pen.clearRect(0, 0, 1, 1);
        pen.fillStyle = value;
        pen.fillRect(0, 0, 1, 1);
        const [r, g, b] = pen.getImageData(0, 0, 1, 1).data;
        return '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('');
      };
      const v = (name: string) => (name === '--font-ui' ? css.getPropertyValue(name).trim() : plain(css.getPropertyValue(name).trim()));
      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        fontFamily: v('--font-ui'),
        themeVariables: {
          darkMode: dark,
          background: v('--surface'),
          primaryColor: v('--surface'),
          primaryBorderColor: v('--blue'),
          primaryTextColor: v('--ink'),
          lineColor: v('--muted'),
          secondaryColor: v('--highlight'),
          tertiaryColor: v('--paper'),
          mainBkg: v('--surface'),
          nodeBorder: v('--blue'),
          secondaryBorderColor: v('--blue'),
          tertiaryBorderColor: v('--rule'),
          edgeLabelBackground: v('--highlight'),
          fontSize: '16px',
          xyChart: {
            backgroundColor: v('--surface'),
            titleColor: v('--ink'),
            xAxisLabelColor: v('--muted'),
            yAxisLabelColor: v('--muted'),
            xAxisTitleColor: v('--ink'),
            yAxisTitleColor: v('--ink'),
            xAxisLineColor: v('--rule'),
            yAxisLineColor: v('--rule'),
            xAxisTickColor: v('--rule'),
            yAxisTickColor: v('--rule'),
            // series colours in order: blue, then pink
            plotColorPalette: `${v('--blue')}, ${v('--spine-stack')}`,
          },
        },
      });
      try {
        const { svg } = await mermaid.render(id, code);
        if (!cancelled) setSvg(keepReadable(svg));
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : String(e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, id]);

  if (error) return <pre className="diagram-error">Diagram error: {error}</pre>;
  return <figure className="diagram" aria-busy={!svg} dangerouslySetInnerHTML={{ __html: svg }} />;
}
