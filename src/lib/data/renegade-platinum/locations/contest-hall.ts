import { contestHall } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CONTEST_HALL: Location = {
    name: 'Contest Hall',
    map: contestHall,
    mapAnchor: MapAnchor.Center,
    items: [{ count: 1, npc: true, slug: 'shiny-stone', x: 55.2, y: 64.71 }],
    transitions: [
        {
            height: 32,
            location: 'Hearthome City',
            subarea: 'City',
            width: 32,
            x: 51.56,
            y: 96.25,
        },
    ],
};

export default CONTEST_HALL;
