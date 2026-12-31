// 2411639
// Feature: Opening Hours — Vendor-only form to edit and save shop opening hours

import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth.js'; // adjust path to match your repo
import { useOpeningHours } from './useOpeningHours';
import { saveHours } from './openingHoursService';

export default function HoursEditor({ shopId, ownerUid }) {
  const { user } = useAuth();
  const { hours } = useOpeningHours(shopId);

  const [openFrom, setOpenFrom] = useState('07:30');
  const [openTo, setOpenTo] = useState('19:00');
  const [isOpen, setIsOpen] = useState(true);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (hours) {
      setOpenFrom(hours.openFrom || '07:30');
      setOpenTo(hours.openTo || '19:00');
      setIsOpen(hours.isOpen ?? true);
      setNote(hours.note || '');
    }
  }, [hours]);

  if (!user || user.uid !== ownerUid) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSaved(false);
    try {
      await saveHours(shopId, { openFrom, openTo, isOpen, note });
      setSaved(true);
    } catch (err) {
      setError(err.message || 'Could not save opening hours.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit} style={{ marginTop: '0.75rem' }}>
      <h3>Edit opening hours</h3>

      <label>
        Open from
        <input
          type="time"
          value={openFrom}
          onChange={(e) => setOpenFrom(e.target.value)}
          required
        />
      </label>

      <label>
        Open to
        <input
          type="time"
          value={openTo}
          onChange={(e) => setOpenTo(e.target.value)}
          required
        />
      </label>

      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <input
          type="checkbox"
          checked={isOpen}
          onChange={(e) => setIsOpen(e.target.checked)}
        />
        Shop is open today
      </label>

      <label>
        Note (optional)
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Closed on Fridays"
        />
      </label>

      {error && <p className="field-error">{error}</p>}
      {saved && <p className="muted">Hours saved.</p>}

      <button className="btn" type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Save hours'}
      </button>
    </form>
  );
}