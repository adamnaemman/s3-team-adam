// 2411639
// Feature: Opening Hours — Display live Open now / Closed badge and shop hours

import { useOpeningHours } from './useOpeningHours';

function isOpenNow(openFrom, openTo, isOpenFlag = true) {
  if (!isOpenFlag || !openFrom || !openTo) return false;
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const [fromH, fromM] = openFrom.split(':').map(Number);
  const [toH, toM] = openTo.split(':').map(Number);
  const fromMinutes = fromH * 60 + fromM;
  const toMinutes = toH * 60 + toM;

  if (toMinutes >= fromMinutes) {
    return currentMinutes >= fromMinutes && currentMinutes < toMinutes;
  }
  // Handles overnight hours (e.g. 20:00 to 02:00)
  return currentMinutes >= fromMinutes || currentMinutes < toMinutes;
}

export default function OpeningHours({ shopId }) {
  const { hours, loading, error } = useOpeningHours(shopId);

  if (loading) return <p className="muted">Loading opening hours...</p>;
  if (error) return <p className="field-error">Failed to load opening hours.</p>;
  if (!hours) return <p className="muted">Opening hours not set yet.</p>;

  const open = isOpenNow(hours.openFrom, hours.openTo, hours.isOpen);

  return (
    <div className="card" style={{ marginTop: '0.75rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span className="badge">{open ? 'Open now' : 'Closed'}</span>
        <span>
          {hours.openFrom} – {hours.openTo}
        </span>
      </div>
      {hours.note && <p className="muted" style={{ marginTop: '0.25rem' }}>{hours.note}</p>}
    </div>
  );
}