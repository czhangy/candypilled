import { lavaridgeTown } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LAVARIDGE_TOWN: Location = {
    name: 'Lavaridge Town',
    map: lavaridgeTown,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'lavaridge-town',
    methodSplits: [{ method: EncounterMethod.Egg, split: 'Flannery' }],
    transitions: [
        {
            height: 32,
            location: 'Lavaridge Gym',
            subarea: '1F',
            width: 32,
            x: 27.5,
            y: 75.63,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 112',
            subarea: 'South',
            width: 20,
            x: 103.12,
            y: 50,
        },
    ],
};

export default LAVARIDGE_TOWN;
