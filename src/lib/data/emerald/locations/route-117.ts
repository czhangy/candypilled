import { route117 } from '@/lib/data/emerald/maps';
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
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.OldRod, split: 'Brawly' },
        { method: EncounterMethod.Surf, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'sr-and-jr-anna-and-meg',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 71.67,
            y: 31.72,
        },
        {
            battleKey: 'triathlete-runner-m-dylan',
            x: 64.17,
            y: 81.72,
        },
        {
            battleKey: 'pkmn-breeder-m-isaac',
            x: 55.83,
            y: 56.72,
        },
        {
            battleKey: 'triathlete-runner-f-maria',
            x: 44.17,
            y: 66.72,
        },
        {
            battleKey: 'battle-girl-aisha',
            x: 35.83,
            y: 21.72,
        },
        {
            battleKey: 'triathlete-runner-f-melina',
            x: 27.5,
            y: 21.72,
        },
        {
            battleKey: 'psychic-f-brandi',
            x: 25.83,
            y: 21.72,
        },
        {
            battleKey: 'bug-maniac-derek',
            x: 29.17,
            y: 61.72,
        },
        {
            battleKey: 'pkmn-breeder-f-lydia',
            x: 14.17,
            y: 51.72,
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
