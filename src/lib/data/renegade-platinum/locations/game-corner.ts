import { gameCorner } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const GAME_CORNER: Location = {
    name: 'Game Corner',
    map: gameCorner,
    mapAnchor: MapAnchor.Center,
    items: [{ count: 99, npc: true, slug: 'explosion', x: 10.21, y: 17.61 }],
    transitions: [
        {
            height: 32,
            location: 'Veilstone City',
            subarea: 'City',
            width: 32,
            x: 30,
            y: 94.34,
        },
    ],
};

export default GAME_CORNER;
