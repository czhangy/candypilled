import { route131 } from '@/lib/data/ruby-sapphire/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_131: Location = {
    name: 'Route 131',
    map: route131,
    mapAnchor: MapAnchor.Right,
    encountersKey: 'hoenn-route-131',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        { battleKey: 'swimmer-f-kara', x: 75.83, y: 58.36 },
        { battleKey: 'swimmer-m-herman', x: 60.83, y: 65.86 },
        { battleKey: 'swimmer-f-susie', x: 55.83, y: 70.86 },
        { battleKey: 'swimmer-m-richard', x: 29.17, y: 63.36 },
        {
            battleKey: 'sis-and-bro-reli-and-ian',
            x: 14.9,
            y: 40.93,
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 640,
            location: 'Pacifidlog Town',
            width: 20,
            x: -1.04,
            y: 50,
        },
        {
            direction: 'right',
            height: 640,
            location: 'Route 130',
            width: 20,
            x: 101.04,
            y: 50,
        },
    ],
};

export default ROUTE_131;
