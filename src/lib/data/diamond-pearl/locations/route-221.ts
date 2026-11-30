import { route221 } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_221: Location = {
    name: 'Route 221',
    map: route221,
    mapAnchor: MapAnchor.Left,
    encountersKey: 'sinnoh-route-221',
    methodSplits: [
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.OldRod, split: 'Byron' },
        { method: EncounterMethod.GoodRod, split: 'Byron' },
        { method: EncounterMethod.HoneyTree, split: 'Byron' },
        { method: EncounterMethod.Grass, split: 'Byron' },
    ],
    battles: [
        {
            battleKey: 'swimmer-m-dillon',
            x: 12.02,
            y: 50.64,
        },
        {
            battleKey: 'swimmer-f-vanessa',
            x: 14.1,
            y: 81.89,
        },
        {
            battleKey: 'fisherman-cory',
            x: 27.65,
            y: 72.07,
        },
        {
            battleKey: 'ace-trainer-f-shannon',
            x: 55.8,
            y: 84.57,
        },
        {
            battleKey: 'collector-ivan',
            x: 67.26,
            y: 59.57,
        },
        {
            battleKey: 'ace-trainer-m-jake',
            x: 84.98,
            y: 65.82,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Route 220',
            width: 20,
            x: -0.65,
            y: 50,
        },
    ],
};

export default ROUTE_221;
