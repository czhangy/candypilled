import { aaronsRoom } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const AARONS_ROOM: Location = {
    name: "Aaron's Room",
    map: aaronsRoom,
    mapAnchor: MapAnchor.Center,
    battles: [
        {
            battleKey: 'elite-four-aaron',
            x: 50.1,
            y: 28.49,
        },
    ],
    transitions: [
        { height: 32, location: "Bertha's Room", width: 32, x: 49.81, y: 5.23 },
        {
            height: 32,
            location: 'Pokémon League',
            subarea: 'Lobby',
            width: 32,
            x: 49.81,
            y: 96.51,
        },
    ],
};

export default AARONS_ROOM;
