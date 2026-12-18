import Markdown, { type Components } from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import 'katex/dist/katex.min.css';
import { visuals } from '../visuals';
import { Diagram } from './Diagram';
import { GraphFigure } from './GraphFigure';
import { MarkdownSteps } from './StepThrough';
import { rehypeLessonParts } from './lessonParts';

const renderText = (md: string) => <RichText>{md}</RichText>;

// ```mermaid blocks become diagrams, ```graph blocks become drawn graphs and networks,
// ```steps blocks become Markdown shown one step at a time; everything else renders as normal Markdown.
const components: Components = {
  pre({ children, ...rest }) {
    const child = Array.isArray(children) ? children[0] : children;
    const props = (child as { props?: { className?: string; children?: unknown } })?.props;
    if (props?.className === 'language-mermaid') return <Diagram code={String(props.children).trim()} />;
    if (props?.className === 'language-graph') return <GraphFigure source={String(props.children)} renderText={renderText} />;
    if (props?.className === 'language-steps') return <MarkdownSteps source={String(props.children)} render={renderText} />;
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

// A one-line <details><summary>Solution</summary>text</details> is read as raw HTML, so `code` would show its
// backticks and Vec<T> would become a tag. Putting the text on its own lines lets Markdown format it.
const ONE_LINE_DETAILS = /^([ \t]*)<details><summary>(.*?)<\/summary>(.+?)<\/details>[ \t]*$/gm;
const openDetails = (md: string) =>
  md.replace(ONE_LINE_DETAILS, (_m, pad: string, summary: string, body: string) =>
    `${pad}<details><summary>${summary}</summary>\n\n${pad}${body.trim()}\n\n${pad}</details>`);

/** Renders content Markdown everywhere in the app: tables, $maths$, diagrams, visuals and <details> blocks. */
export function RichText({ children }: { children: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeRaw, rehypeLessonParts, rehypeKatex]} components={components}>
      {openDetails(children)}
    </Markdown>
  );
}
