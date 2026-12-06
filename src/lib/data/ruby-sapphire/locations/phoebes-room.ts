import { pokemonLeaguePhoebesRoom } from '@/lib/data/ruby-sapphire/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const PHOEBES_ROOM: Location = {
    name: "Phoebe's Room",
    map: pokemonLeaguePhoebesRoom,
    mapAnchor: MapAnchor.Center,
    battles: [{ battleKey: 'elite-four-phoebe', x: 50, y: 38.17 }],
    transitions: [
        { height: 32, location: "Glacia's Room", width: 32, x: 50, y: 16.07 },
        { height: 32, location: "Sidney's Room", width: 32, x: 50, y: 92.86 },
    ],
};

export default PHOEBES_ROOM;
