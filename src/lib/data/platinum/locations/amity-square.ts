import { amitySquare } from '@/lib/data/platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const AMITY_SQUARE: Location = {
    name: 'Amity Square',
    map: amitySquare,
    mapAnchor: MapAnchor.Center,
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
