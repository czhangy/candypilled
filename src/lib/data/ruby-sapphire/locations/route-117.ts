import { route117 } from '@/lib/data/ruby-sapphire/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_117: Location = {
    name: 'Route 117',
    map: route117,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 3, hidden: false, slug: 'wepear-berry', x: 69.17, y: 67.5 },
        { count: 3, hidden: false, slug: 'wepear-berry', x: 70.83, y: 67.5 },
        { count: 3, hidden: false, slug: 'wepear-berry', x: 72.5, y: 67.5 },
        { count: 1, hidden: false, slug: 'great-ball', x: 27.5, y: 92.5 },
        { count: 1, hidden: false, slug: 'revive', x: 15.83, y: 7.5 },
        { count: 1, hidden: true, slug: 'repel', x: 5.83, y: 92.5 },
    ],
    encountersKey: 'hoenn-route-117',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Brawly' },
        { method: EncounterMethod.OldRod, split: 'Brawly' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'sr-and-jr-anna-and-meg',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 76.56,
            y: 76.5,
        },
        {
            battleKey: 'triathlete-runner-m-dylan',
            x: 59.17,
            y: 36.72,
        },
        {
            battleKey: 'pkmn-breeder-f-lydia',
            x: 52.5,
            y: 56.72,
        },
        {
            battleKey: 'triathlete-runner-f-maria',
            x: 35.83,
            y: 6.72,
        },
        {
            battleKey: 'bug-maniac-derek',
            x: 29.17,
            y: 61.72,
        },
        {
            battleKey: 'pkmn-breeder-m-isaac',
            x: 17.5,
            y: 46.72,
        },
    ],
    transitions: [
        {
            direction: 'right',
            height: 320,
            location: 'Mauville City',
            width: 20,
            x: 101.04,
            y: 50,
        },
        {
            direction: 'left',
            height: 320,
            location: 'Verdanturf Town',
            width: 20,
            x: -1.04,
            y: 50,
        },
    ],
};

export default ROUTE_117;
