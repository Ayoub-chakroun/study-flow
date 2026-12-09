export function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <main>
      <h1>{title}</h1>
      <p className="meta">{note}</p>
    </main>
  );
}
