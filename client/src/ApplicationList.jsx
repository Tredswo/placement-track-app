export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

// Deadlines are stored as UTC midnight, so format in UTC to avoid date shifts.
const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });

export default function ApplicationList({ items, onStatus, onEdit, onDelete }) {
  if (!items.length) return <p>No applications to show. Add one above or change the filter.</p>;
  return (
    <ul>
      {items.map((i) => (
        <li key={i._id} data-status={i.status}>
          <div>
            <strong>{i.company}</strong> <span>{i.role}</span>
            {i.deadline && <small>Deadline {formatDate(i.deadline)}</small>}
            {i.notes && <small>{i.notes}</small>}
          </div>
          <select aria-label={`Status for ${i.company}`} value={i.status} onChange={(e) => onStatus(i._id, e.target.value)}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <button onClick={() => onEdit(i)}>Edit</button>
          <button onClick={() => onDelete(i)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
