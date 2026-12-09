import { fortreeGym } from '@/lib/data/emerald/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FORTREE_GYM: Location = {
    name: 'Fortree Gym',
    map: fortreeGym,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { battleKey: 'leader-winona-winona', count: 1, slug: 'aerial-ace' },
    ],
    battles: [
        {
            battleKey: 'bird-keeper-humberto',
            x: 22.5,
            y: 93.38,
        },
        {
            battleKey: 'picnicker-ashley',
            x: 27.5,
            y: 69.38,
        },
        {
            battleKey: 'bird-keeper-jared',
            x: 22.5,
            y: 57.38,
        },
        {
            battleKey: 'camper-flint',
            customHeight: 57,
            customWidth: 38,
            x: 50.0,
            y: 37.38,
        },
        {
            battleKey: 'bird-keeper-darius',
            x: 7.5,
            y: 41.38,
        },
        {
            battleKey: 'leader-winona-winona',
            x: 77.5,
            y: 9.38,
        },
    ],
    transitions: [
        { height: 32, location: 'Fortree City', width: 32, x: 80.0, y: 98.0 },
    ],
};

export default FORTREE_GYM;
