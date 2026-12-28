// 2419467
// Feature: Allergen and halal info
// Vendor-only form to edit halal status, allergens, and notes for one menu item

import { useState, useEffect } from 'react';
import { saveDishInfo } from './dishInfoService';

export default function DishInfoEditor({ shopId, itemId, initialInfo }) {
    const [halal, setHalal] = useState(initialInfo?.halal ?? true);
    const [allergensText, setAllergensText] = useState(
        Array.isArray(initialInfo?.allergens) ? initialInfo.allergens.join(', ') : ''
    );
    const [notes, setNotes] = useState(initialInfo?.notes ?? '');
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        setHalal(initialInfo?.halal ?? true);
        setAllergensText(
        Array.isArray(initialInfo?.allergens) ? initialInfo.allergens.join(', ') : ''
        );
        setNotes(initialInfo?.notes ?? '');
    }, [initialInfo]);

    async function handleSubmit(e) {
        e.preventDefault();
        setSaving(true);
        setError('');

        const allergens = allergensText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

        try {
        await saveDishInfo(shopId, itemId, { halal, allergens, notes });
        } catch (err) {
        setError(err.message || 'Could not save dish info.');
        } finally {
        setSaving(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="card" style={{ marginTop: '8px', padding: '10px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <input
                type="checkbox"
                checked={halal}
                onChange={(e) => setHalal(e.target.checked)}
            />
            Halal
            </label>

            <input
            type="text"
            placeholder="Allergens (comma-separated, e.g. nuts, dairy)"
            value={allergensText}
            onChange={(e) => setAllergensText(e.target.value)}
            />

            <input
            type="text"
            placeholder="Notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            />

            {error && <div className="field-error">{error}</div>}

            <button type="submit" className="btn" disabled={saving}>
            {saving ? 'Saving...' : 'Save info'}
            </button>
        </div>
        </form>
    );
}