import { fortreeCity } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FORTREE_CITY: Location = {
    name: 'Fortree City',
    map: fortreeCity,
    mapAnchor: MapAnchor.Left,
    encountersKey: 'fortree-city',
    methodSplits: [{ method: EncounterMethod.Trade, split: 'Winona' }],
    transitions: [
        {
            direction: 'left',
            height: 320,
            location: 'Route 119',
            subarea: 'Main',
            width: 20,
            x: -1.56,
            y: 50,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 120',
            width: 20,
            x: 101.56,
            y: 50,
        },
        { height: 32, location: 'Fortree Gym', width: 32, x: 56.25, y: 55.94 },
    ],
};

export default FORTREE_CITY;
