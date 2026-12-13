import { useEffect, useState } from 'react';
import { api } from './api.js';
import ApplicationForm from './ApplicationForm.jsx';
import ApplicationList, { STATUSES } from './ApplicationList.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.list().then(setItems).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  // Runs an API action and shows any failure. Returns true on success.
  async function run(action) {
    setError('');
    try { await action(); return true; }
    catch (e) { setError(e.message); return false; }
  }

  const save = (data) => run(async () => {
    if (editing) {
      const updated = await api.update(editing._id, data);
      setItems((list) => list.map((i) => (i._id === updated._id ? updated : i)));
      setEditing(null);
    } else {
      const created = await api.create(data);
      setItems((list) => [created, ...list]);
    }
  });

  const changeStatus = (id, status) => run(async () => {
    const updated = await api.update(id, { status });
    setItems((list) => list.map((i) => (i._id === id ? updated : i)));
  });

  const remove = (item) => {
    if (!window.confirm(`Delete ${item.company}?`)) return;
    run(async () => {
      await api.remove(item._id);
      setItems((list) => list.filter((i) => i._id !== item._id));
      if (editing?._id === item._id) setEditing(null);
    });
  };

  const q = search.trim().toLowerCase();
  const visible = items.filter(
    (i) => (filter === 'All' || i.status === filter) && `${i.company} ${i.role}`.toLowerCase().includes(q)
  );

  return (
    <main>
      <h1>PlaceTrack</h1>
      <p>Keep every application, deadline and next step in one place.</p>
      {error && <p className="error" role="alert">{error}</p>}
      <ApplicationForm key={editing?._id ?? 'new'} initial={editing} onSave={save} onCancel={() => setEditing(null)} />
      <nav aria-label="Filter by status">
        {['All', ...STATUSES].map((s) => (
          <button key={s} aria-pressed={filter === s} onClick={() => setFilter(s)}>
            {s} {s === 'All' ? items.length : items.filter((i) => i.status === s).length}
          </button>
        ))}
      </nav>
      <input aria-label="Search" placeholder="Search company or role" value={search} onChange={(e) => setSearch(e.target.value)} />
      {loading ? <p>Loading…</p> : (
        <ApplicationList items={visible} onStatus={changeStatus} onEdit={setEditing} onDelete={remove} />
      )}
    </main>
  );
}
