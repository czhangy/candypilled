import { oreburghGym } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const OREBURGH_GYM: Location = {
    name: 'Oreburgh Gym',
    map: oreburghGym,
    mapAnchor: MapAnchor.Center,
    items: [{ battleKey: 'leader-roark', count: 99, slug: 'stealth-rock' }],
    battles: [
        {
            battleKey: 'youngster-jonathon',
            x: 33.11,
            y: 71.53,
        },
        {
            battleKey: 'youngster-darius',
            x: 55.02,
            y: 43.81,
        },
        {
            battleKey: 'leader-roark',
            x: 40.41,
            y: 12.13,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Oreburgh City',
            subarea: 'City',
            width: 32,
            x: 40.18,
            y: 97.77,
        },
    ],
};

export default OREBURGH_GYM;
