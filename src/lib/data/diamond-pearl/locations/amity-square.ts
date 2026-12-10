import { amitySquare } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const AMITY_SQUARE: Location = {
    name: 'Amity Square',
    map: amitySquare,
    mapAnchor: MapAnchor.BottomLeft,
    items: [
        { count: 1, hidden: false, slug: 'attract', x: 50.78, y: 28.91 },
        { count: 1, hidden: false, slug: 'secret-power', x: 39.84, y: 71.09 },
        { count: 1, hidden: false, slug: 'spooky-plate', x: 83.59, y: 14.84 },
        { count: 1, hidden: false, slug: 'amulet-coin', x: 64.84, y: 14.84 },
    ],
    transitions: [
        {
            direction: 'down',
            height: 20,
            location: 'Hearthome City',
            width: 1024,
            x: 50,
            y: 100.98,
        },
    ],
};

export default AMITY_SQUARE;
