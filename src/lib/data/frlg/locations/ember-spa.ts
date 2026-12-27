import { emberSpa } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const EMBER_SPA: Location = {
    name: 'Ember Spa',
    map: emberSpa,
    mapAnchor: MapAnchor.Bottom,
    items: [{ count: 1, npc: true, slug: 'rock-smash', x: 38.89, y: 13.46 }],
    transitions: [
        { height: 32, location: 'Kindle Road', width: 32, x: 50.0, y: 94.87 },
    ],
};

export default EMBER_SPA;
