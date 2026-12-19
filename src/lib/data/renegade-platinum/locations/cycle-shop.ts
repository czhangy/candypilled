import { cycleShop } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CYCLE_SHOP: Location = {
    name: 'Cycle Shop',
    map: cycleShop,
    mapAnchor: MapAnchor.Center,
    items: [{ count: 1, npc: true, slug: 'dawn-stone', x: 16.98, y: 25.16 }],
    transitions: [
        { height: 32, location: 'Eterna City', width: 32, x: 42.92, y: 94.84 },
    ],
};

export default CYCLE_SHOP;
