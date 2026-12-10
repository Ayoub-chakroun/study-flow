import Markdown, { type Components } from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import 'katex/dist/katex.min.css';
import { visuals } from '../visuals';
import { Diagram } from './Diagram';

// ```mermaid blocks become diagrams; everything else renders as normal Markdown.
const components: Components = {
  pre({ children, ...rest }) {
    const child = Array.isArray(children) ? children[0] : children;
    const props = (child as { props?: { className?: string; children?: unknown } })?.props;
    if (props?.className === 'language-mermaid') return <Diagram code={String(props.children).trim()} />;
    return <pre {...rest}>{children}</pre>;
  },
  // <visual name="paper-race"></visual> embeds an interactive visual from src/visuals/.
  ...({
    visual({ name }: { name?: string }) {
      const Visual = name ? visuals[name] : undefined;
      return Visual ? <Visual /> : <p className="diagram-error">Unknown visual "{name}".</p>;
    },
  } as Components),
};

/** Renders content Markdown everywhere in the app: tables, $maths$, diagrams, visuals and <details> blocks. */
export function RichText({ children }: { children: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeRaw, rehypeKatex]} components={components}>
      {children}
    </Markdown>
  );
}
