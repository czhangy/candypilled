import { rotomsRoom } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROTOMS_ROOM: Location = {
    name: "Rotom's Room",
    map: rotomsRoom,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            height: 32,
            location: 'Team Galactic Eterna Building',
            subarea: '1F',
            width: 32,
            x: 49.76,
            y: 94.6,
        },
    ],
};

export default ROTOMS_ROOM;
