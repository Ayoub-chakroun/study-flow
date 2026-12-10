import { useState } from 'react';

type Area = 'working' | 'staged' | 'committed';
type File = { name: string; area: Area; dirty: boolean };

const start: File[] = [
  { name: 'index.html', area: 'committed', dirty: false },
  { name: 'style.css', area: 'committed', dirty: false },
];

/** Play with the three Git areas: working directory, staging area, repository. */
export function GitAreas() {
  const [files, setFiles] = useState<File[]>(start);
  const [log, setLog] = useState<string[]>(['Initial commit']);
  const [msg, setMsg] = useState('Two files are saved in the repository. Edit one to begin.');

  const edit = (name: string) => {
    setFiles(files.map((f) => (f.name === name ? { ...f, area: 'working', dirty: true } : f)));
    setMsg(`You edited ${name}. It is now "modified": the change lives only in the working directory.`);
  };
  const add = (name: string) => {
    setFiles(files.map((f) => (f.name === name ? { ...f, area: 'staged' } : f)));
    setMsg(`git add ${name}: a snapshot of ${name} is placed in the staging area.`);
  };
  const reset = (name: string) => {
    setFiles(files.map((f) => (f.name === name ? { ...f, area: 'working' } : f)));
    setMsg(`git reset ${name}: the file leaves the staging area but your edit is kept.`);
  };
  const commit = () => {
    const staged = files.filter((f) => f.area === 'staged');
    if (!staged.length) {
      setMsg('git commit does nothing: nothing is staged. Only staged files are committed.');
      return;
    }
    setFiles(files.map((f) => (f.area === 'staged' ? { ...f, area: 'committed', dirty: false } : f)));
    setLog([`Commit ${log.length + 1}: ${staged.map((f) => f.name).join(', ')}`, ...log]);
    setMsg(`git commit: the staged snapshot is saved in the repository as commit ${log.length + 1}.`);
  };
  const restart = () => { setFiles(start); setLog(['Initial commit']); setMsg('Back to the start.'); };

  const col = (title: string, area: Area) => (
    <div className="bucket">
      <strong>{title}</strong>
      {files.filter((f) => f.area === area && (area !== 'committed' || !f.dirty)).map((f) => (
        <span key={f.name}>{f.name}</span>
      ))}
    </div>
  );

  return (
    <div className="visual">
      <div className="visual-controls">
        {files.map((f) => (
          <span key={f.name} className="visual-controls">
            <button type="button" className="chip" onClick={() => edit(f.name)}>edit {f.name}</button>
            <button type="button" className="chip" disabled={f.area !== 'working'} onClick={() => add(f.name)}>git add {f.name}</button>
            <button type="button" className="chip" disabled={f.area !== 'staged'} onClick={() => reset(f.name)}>git reset {f.name}</button>
          </span>
        ))}
      </div>
      <div className="visual-controls">
        <button type="button" className="chip chip-on" onClick={commit}>git commit</button>
        <button type="button" className="chip" onClick={restart}>restart</button>
      </div>
      <div className="buckets">
        {col('Working directory (modified)', 'working')}
        {col('Staging area (staged)', 'staged')}
        {col('Repository (committed, unchanged)', 'committed')}
      </div>
      <p className="visual-label">{msg}</p>
      <p className="visual-label"><strong>git log:</strong> {log.join(' | ')}</p>
    </div>
  );
}
