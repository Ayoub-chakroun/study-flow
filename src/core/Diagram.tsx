import { useEffect, useId, useState } from 'react';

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
      const v = (name: string) => css.getPropertyValue(name).trim();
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
        if (!cancelled) setSvg(svg);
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
