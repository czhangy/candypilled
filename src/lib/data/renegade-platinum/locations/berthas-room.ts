import { berthasRoom } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const BERTHAS_ROOM: Location = {
    name: "Bertha's Room",
    map: berthasRoom,
    mapAnchor: MapAnchor.Center,
    battles: [
        {
            battleKey: 'elite-four-bertha',
            x: 50.1,
            y: 28.49,
        },
    ],
    transitions: [
        { height: 32, location: "Flint's Room", width: 32, x: 49.81, y: 5.23 },
        { height: 32, location: "Aaron's Room", width: 32, x: 49.81, y: 96.51 },
    ],
};

export default BERTHAS_ROOM;
