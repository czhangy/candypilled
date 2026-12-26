import { route19 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_19: Location = {
    name: 'Route 19',
    encountersKey: 'route-19',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Lt. Surge' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
    ],
    map: route19,
    mapAnchor: MapAnchor.Top,
    battles: [
        { battleKey: 'swimmer-m-richard', x: 43.75, y: 15.42 },
        { battleKey: 'swimmer-m-reece', x: 64.58, y: 17.08 },
        { battleKey: 'swimmer-m-tony', x: 52.08, y: 28.75 },
        { battleKey: 'swimmer-m-david', x: 68.75, y: 37.08 },
        { battleKey: 'swimmer-m-douglas', x: 35.42, y: 45.42 },
        { battleKey: 'swimmer-m-matthew', x: 77.08, y: 55.42 },
        {
            battleKey: 'sis-and-bro-lia-and-luc',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 37.5,
            y: 68.75,
        },
        { battleKey: 'swimmer-m-axle', x: 47.92, y: 78.75 },
        { battleKey: 'swimmer-f-alice', x: 60.42, y: 80.42 },
        { battleKey: 'swimmer-f-anya', x: 39.58, y: 80.42 },
        { battleKey: 'swimmer-f-connie', x: 52.08, y: 82.08 },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Fuchsia City',
            width: 384,
            x: 50.0,
            y: -1.04,
        },
        {
            direction: 'left',
            height: 960,
            location: 'Route 20',
            width: 20,
            x: -2.6,
            y: 50.0,
        },
    ],
};

export default ROUTE_19;
