import { persistentStore } from '$lib/utils/persistentStore';

export const layoutAdjustmentsEnabled = persistentStore('layoutAdjustmentsEnabled', true);
export const scrollbarsVisible = persistentStore('scrollbarsVisible', true);
