import { cinnabarGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CINNABAR_GYM: Location = {
    name: 'Cinnabar Gym',
    map: cinnabarGym,
    mapAnchor: MapAnchor.Center,
    items: [{ battleKey: 'leader-blaine', count: 1, slug: 'fire-blast' }],
    battles: [
        { battleKey: 'burglar-quinn', x: 85.0, y: 46.39 },
        { battleKey: 'super-nerd-erik', x: 85.0, y: 17.53 },
        { battleKey: 'super-nerd-avery', x: 58.33, y: 21.65 },
        { battleKey: 'burglar-ramon', x: 55.0, y: 46.39 },
        { battleKey: 'super-nerd-derek', x: 55.0, y: 75.26 },
        { battleKey: 'burglar-dusty', x: 15.0, y: 79.38 },
        { battleKey: 'super-nerd-zac', x: 15.0, y: 46.39 },
        { battleKey: 'leader-blaine', x: 18.33, y: 17.53 },
    ],
    transitions: [
        {
            height: 32,
            location: 'Cinnabar Island',
            width: 32,
            x: 85.0,
            y: 97.94,
        },
    ],
};

export default CINNABAR_GYM;
