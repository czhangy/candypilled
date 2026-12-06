import { flintsRoom } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FLINTS_ROOM: Location = {
    name: "Flint's Room",
    map: flintsRoom,
    mapAnchor: MapAnchor.Center,
    battles: [
        {
            battleKey: 'elite-four-flint',
            x: 50.1,
            y: 28.49,
        },
    ],
    transitions: [
        { height: 32, location: "Lucian's Room", width: 32, x: 49.81, y: 5.23 },
        {
            height: 32,
            location: "Bertha's Room",
            width: 32,
            x: 49.81,
            y: 96.51,
        },
    ],
};

export default FLINTS_ROOM;
