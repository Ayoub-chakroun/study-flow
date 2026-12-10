export function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <main className="page">
      <h1 className="page-title">{title}</h1>
      <div className="empty">
        <p>{note}</p>
      </div>
    </main>
  );
}
