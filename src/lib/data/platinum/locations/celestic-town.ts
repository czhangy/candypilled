import { celesticRuins, celesticTown } from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELESTIC_TOWN: Location = {
    name: 'Celestic Town',
    subareas: [
        {
            name: 'Town',
            map: celesticTown,
            mapAnchor: MapAnchor.Center,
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
            encountersKey: 'celestic-town',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.GoodRod, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Byron' },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-m-celestic-town',
                    x: 48.54,
                    y: 31.45,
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
            battles: [
                {
                    battleKey: 'galactic-boss-cyrus-celestic-ruins',
                    x: 50.18,
                    y: 9.35,
                },
            ],
        },
    ],
};

export default CELESTIC_TOWN;
