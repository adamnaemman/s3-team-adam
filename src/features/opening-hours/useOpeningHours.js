// 2411639
// Feature: Opening Hours — React hook wrapping subscribeToHours

import { useEffect, useState } from 'react';
import { subscribeToHours } from './openingHoursService';

export function useOpeningHours(shopId) {
  const [hours, setHours] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!shopId) {
      setHours(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeToHours(
      shopId,
      (data) => {
        setHours(data);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [shopId]);

  return { hours, loading, error };
}