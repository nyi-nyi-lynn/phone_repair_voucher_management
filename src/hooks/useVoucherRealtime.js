import { useEffect, useRef } from 'react';
import { supabase } from '../supabase/supabaseClient';

export function useVoucherRealtime(onInsert, onUpdate) {
  // Use refs to store the latest callbacks so they don't trigger useEffect re-runs
  const onInsertRef = useRef(onInsert);
  const onUpdateRef = useRef(onUpdate);

  useEffect(() => {
    onInsertRef.current = onInsert;
    onUpdateRef.current = onUpdate;
  }, [onInsert, onUpdate]);

  useEffect(() => {
    console.log('[Realtime] Initializing Supabase channel...');
    
    const channel = supabase
      .channel('vouchers-realtime-channel')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'vouchers' },
        (payload) => {
          console.log('🆕 Live Voucher Inserted:', payload.new);
          if (onInsertRef.current) onInsertRef.current(payload.new);
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'vouchers' },
        (payload) => {
          console.log('🔄 Live Voucher Updated:', payload.new);
          if (onUpdateRef.current) onUpdateRef.current(payload.new);
        }
      )
      .subscribe((status, err) => {
        console.log(`[Realtime] Subscription status: ${status}`);
        if (err) console.error('[Realtime] Error:', err);
      });

    return () => {
      console.log('[Realtime] Cleaning up channel and removing subscription');
      supabase.removeChannel(channel);
    };
  }, []); // Strictly empty dependency array so connection opens ONLY ONCE
}
