import { ITEMS as VANILLA_ITEMS } from '@/lib/data/items';
import { ItemData } from '@/lib/static/types';
import DataOverrideHelpers from '@/lib/utils/DataOverrideHelpers';

// The HMs whose move changes type in this hack, so their disc follows it.
export const ITEMS: Record<string, ItemData> =
    DataOverrideHelpers.applyOverrides(VANILLA_ITEMS, {
        cut: { sprite: '/items/hm-grass.png' },
        'rock-climb': { sprite: '/items/hm-rock.png' },
    });
