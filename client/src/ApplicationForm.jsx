import { useState } from 'react';

const EMPTY = { company: '', role: '', deadline: '', notes: '' };

export default function ApplicationForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? { company: initial.company, role: initial.role, notes: initial.notes, deadline: initial.deadline?.slice(0, 10) ?? '' }
      : EMPTY
  );
  const [busy, setBusy] = useState(false);
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const ok = await onSave({ ...form, deadline: form.deadline || null });
    setBusy(false);
    if (ok && !initial) setForm(EMPTY);
  }

  return (
    <form onSubmit={submit}>
      <label>Company<input name="company" value={form.company} onChange={set} required maxLength={80} /></label>
      <label>Role<input name="role" value={form.role} onChange={set} required maxLength={80} /></label>
      <label>Deadline<input type="date" name="deadline" value={form.deadline} onChange={set} /></label>
      <label>Notes<input name="notes" value={form.notes} onChange={set} maxLength={500} /></label>
      <button className="primary" disabled={busy}>{initial ? 'Save changes' : 'Add application'}</button>
      {initial && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
