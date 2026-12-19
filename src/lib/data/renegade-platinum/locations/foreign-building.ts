import { foreignBuilding } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FOREIGN_BUILDING: Location = {
    name: 'Foreign Building',
    map: foreignBuilding,
    mapAnchor: MapAnchor.Center,
    items: [{ count: 99, npc: true, slug: 'rest', x: 29.84, y: 55.66 }],
    transitions: [
        {
            height: 32,
            location: 'Hearthome City',
            subarea: 'City',
            width: 32,
            x: 49.38,
            y: 95.93,
        },
    ],
};

export default FOREIGN_BUILDING;
