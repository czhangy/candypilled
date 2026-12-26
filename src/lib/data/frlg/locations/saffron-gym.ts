import { saffronGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SAFFRON_GYM: Location = {
    name: 'Saffron Gym',
    map: saffronGym,
    mapAnchor: MapAnchor.Center,
    items: [{ battleKey: 'leader-sabrina', count: 1, slug: 'calm-mind' }],
    battles: [
        { battleKey: 'psychic-cameron', x: 84.48, y: 75.26 },
        { battleKey: 'psychic-tyron', x: 84.48, y: 42.27 },
        { battleKey: 'channeler-stacy', x: 15.52, y: 42.27 },
        { battleKey: 'psychic-preston', x: 15.52, y: 9.28 },
        { battleKey: 'channeler-amanda', x: 50.0, y: 9.28 },
        { battleKey: 'channeler-tasha', x: 15.52, y: 75.26 },
        { battleKey: 'psychic-johan', x: 84.48, y: 9.28 },
        { battleKey: 'leader-sabrina', x: 50.0, y: 46.39 },
    ],
    transitions: [
        {
            height: 32,
            location: 'Saffron City',
            subarea: 'City',
            width: 32,
            x: 50.0,
            y: 96.91,
        },
    ],
};

export default SAFFRON_GYM;
