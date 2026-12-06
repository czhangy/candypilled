import { contestHall } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CONTEST_HALL: Location = {
    name: 'Contest Hall',
    map: contestHall,
    mapAnchor: MapAnchor.Center,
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
