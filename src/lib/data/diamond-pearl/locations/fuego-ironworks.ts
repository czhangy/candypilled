import {
    fuegoIronworksExterior,
    fuegoIronworksInterior,
} from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FUEGO_IRONWORKS: Location = {
    name: 'Fuego Ironworks',
    subareas: [
        {
            name: 'Exterior',
            map: fuegoIronworksExterior,
            mapAnchor: MapAnchor.BottomLeft,
            encountersKey: 'fuego-ironworks',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Byron' },
                { method: EncounterMethod.GoodRod, split: 'Byron' },
                { method: EncounterMethod.HoneyTree, split: 'Byron' },
                { method: EncounterMethod.Grass, split: 'Byron' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Fuego Ironworks',
                    subarea: 'Interior',
                    width: 64,
                    x: 29.69,
                    y: 35.94,
                },
                {
                    direction: 'right',
                    height: 512,
                    location: 'Route 205',
                    subarea: 'South',
                    width: 20,
                    x: 101.95,
                    y: 50,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Floaroma Meadow',
                    width: 512,
                    x: 50,
                    y: 101.95,
                },
            ],
        },
        {
            name: 'Interior',
            map: fuegoIronworksInterior,
            mapAnchor: MapAnchor.BottomLeft,
            battles: [
                {
                    battleKey: 'worker-dillan',
                    x: 4.96,
                    y: 18.07,
                },
                {
                    battleKey: 'worker-holden',
                    x: 50.06,
                    y: 14,
                },
                {
                    battleKey: 'worker-conrad',
                    x: 67.71,
                    y: 91.35,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Fuego Ironworks',
                    subarea: 'Exterior',
                    width: 32,
                    x: 49.88,
                    y: 97.96,
                },
            ],
        },
    ],
};

export default FUEGO_IRONWORKS;
