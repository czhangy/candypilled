import { celadonGym } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELADON_GYM: Location = {
    name: 'Celadon Gym',
    map: celadonGym,
    mapAnchor: MapAnchor.Center,
    items: [{ battleKey: 'leader-erika', count: 1, slug: 'giga-drain' }],
    battles: [
        { battleKey: 'lass-kay', x: 26.92, y: 58.44 },
        { battleKey: 'beauty-bridget', x: 73.08, y: 53.25 },
        { battleKey: 'ace-trainer-f-mary', x: 65.38, y: 37.66 },
        { battleKey: 'lass-lisa', x: 57.69, y: 22.08 },
        { battleKey: 'picnicker-tina', x: 80.77, y: 37.66 },
        { battleKey: 'beauty-lori', x: 42.31, y: 22.08 },
        { battleKey: 'beauty-tamia', x: 19.23, y: 32.47 },
        { battleKey: 'leader-erika', x: 50.0, y: 22.08 },
    ],
    transitions: [
        {
            height: 32,
            location: 'Celadon City',
            subarea: 'City',
            width: 32,
            x: 50.0,
            y: 97.4,
        },
    ],
};

export default CELADON_GYM;
