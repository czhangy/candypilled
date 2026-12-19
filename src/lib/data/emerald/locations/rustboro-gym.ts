import { rustboroGym } from '@/lib/data/emerald/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const RUSTBORO_GYM: Location = {
    name: 'Rustboro Gym',
    map: rustboroGym,
    mapAnchor: MapAnchor.Center,
    items: [{ battleKey: 'leader-roxanne', count: 1, slug: 'rock-tomb' }],
    battles: [
        {
            battleKey: 'youngster-josh',
            x: 50,
            y: 66.72,
        },
        {
            battleKey: 'youngster-tommy',
            x: 31.82,
            y: 46.72,
        },
        {
            battleKey: 'hiker-marc',
            x: 13.64,
            y: 31.72,
        },
        {
            battleKey: 'leader-roxanne',
            x: 50,
            y: 11.72,
        },
    ],
    transitions: [
        { height: 32, location: 'Rustboro City', width: 32, x: 54.55, y: 97.5 },
    ],
};

export default RUSTBORO_GYM;
