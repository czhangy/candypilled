import { amitySquare } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const AMITY_SQUARE: Location = {
    name: 'Amity Square',
    map: amitySquare,
    mapAnchor: MapAnchor.BottomLeft,
    items: [
        { count: 99, hidden: false, slug: 'attract', x: 58.59, y: 32.03 },
        { count: 99, hidden: false, slug: 'secret-power', x: 42.97, y: 57.03 },
        { count: 1, hidden: false, slug: 'metronome', x: 71.09, y: 66.41 },
        { count: 1, hidden: false, slug: 'amulet-coin', x: 64.84, y: 14.84 },
    ],
    transitions: [
        {
            direction: 'down',
            height: 20,
            location: 'Hearthome City',
            subarea: 'City',
            width: 1024,
            x: 50,
            y: 100.98,
        },
    ],
};

export default AMITY_SQUARE;
