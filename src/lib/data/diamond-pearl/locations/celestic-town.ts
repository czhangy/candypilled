import { celesticRuins, celesticTown } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELESTIC_TOWN: Location = {
    name: 'Celestic Town',
    subareas: [
        {
            name: 'Town',
            map: celesticTown,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'celestic-town',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Fantina' },
                { method: EncounterMethod.GoodRod, split: 'Fantina' },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-m-celestic-town',
                    x: 48.54,
                    y: 31.45,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celestic Town',
                    subarea: 'Ruins',
                    width: 32,
                    x: 48.44,
                    y: 29.69,
                },
                {
                    direction: 'left',
                    height: 512,
                    location: 'Route 211',
                    subarea: 'East',
                    width: 20,
                    x: -1.95,
                    y: 50,
                },
                {
                    direction: 'right',
                    height: 512,
                    location: 'Route 210',
                    subarea: 'North',
                    width: 20,
                    x: 101.95,
                    y: 50,
                },
            ],
        },
        {
            name: 'Ruins',
            map: celesticRuins,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Celestic Town',
                    subarea: 'Town',
                    width: 32,
                    x: 55.88,
                    y: 92.1,
                },
            ],
        },
    ],
};

export default CELESTIC_TOWN;
