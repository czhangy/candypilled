import { pokemonLeagueSidneysRoom } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SIDNEYS_ROOM: Location = {
    name: "Sidney's Room",
    map: pokemonLeagueSidneysRoom,
    mapAnchor: MapAnchor.Center,
    battles: [{ battleKey: 'elite-four-sidney', x: 50, y: 38.17 }],
    transitions: [
        { height: 32, location: "Phoebe's Room", width: 32, x: 50, y: 16.07 },
        {
            height: 32,
            location: 'Ever Grande City',
            subarea: 'Lobby',
            width: 32,
            x: 50,
            y: 92.86,
        },
    ],
};

export default SIDNEYS_ROOM;
