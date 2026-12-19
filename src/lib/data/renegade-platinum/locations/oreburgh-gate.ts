import {
    oreburghGate1f,
    oreburghGateB1f,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const OREBURGH_GATE: Location = {
    name: 'Oreburgh Gate',
    subareas: [
        {
            name: '1F',
            map: oreburghGate1f,
            items: [
                { count: 1, npc: true, slug: 'rock-smash', x: 19.71, y: 66.74 },
            ],
            mapAnchor: MapAnchor.Center,
            encountersKey: 'oreburgh-gate-1f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Roark' }],
            battles: [
                {
                    battleKey: 'camper-curtis',
                    x: 55.35,
                    y: 88.91,
                },
                {
                    battleKey: 'picnicker-diana',
                    x: 80.29,
                    y: 66.74,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 203',
                    width: 32,
                    x: 5.57,
                    y: 75.75,
                },
                {
                    height: 32,
                    location: 'Oreburgh City',
                    subarea: 'City',
                    width: 32,
                    x: 93.54,
                    y: 75.75,
                },
                {
                    height: 32,
                    location: 'Oreburgh Gate',
                    subarea: 'B1F',
                    width: 32,
                    x: 71.71,
                    y: 12.01,
                },
            ],
        },
        {
            name: 'B1F',
            map: oreburghGateB1f,
            mapAnchor: MapAnchor.Right,
            items: [
                {
                    count: 99,
                    hidden: false,
                    slug: 'focus-punch',
                    x: 11.72,
                    y: 37.94,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'light-clay',
                    x: 11.72,
                    y: 67.63,
                },
                {
                    count: 99,
                    hidden: false,
                    slug: 'brick-break',
                    x: 36.72,
                    y: 31.34,
                },
                { count: 99, hidden: false, slug: 'flash', x: 89.84, y: 37.94 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'big-pearl',
                    x: 64.84,
                    y: 34.64,
                },
            ],
            encountersKey: 'oreburgh-gate-b1f',
            methodSplits: [
                { method: EncounterMethod.Cave, split: 'Roark' },
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Roark' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
            ],
            battles: [
                {
                    battleKey: 'veteran-grant',
                    x: 21.17,
                    y: 53.4,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Oreburgh Gate',
                    subarea: '1F',
                    width: 32,
                    x: 73.44,
                    y: 11.75,
                },
            ],
        },
    ],
};

export default OREBURGH_GATE;
