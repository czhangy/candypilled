import { oreburghGate1f, oreburghGateB1f } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const OREBURGH_GATE: Location = {
    name: 'Oreburgh Gate',
    subareas: [
        {
            name: '1F',
            map: oreburghGate1f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, npc: true, slug: 'rock-smash', x: 19.71, y: 67.08 },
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
                    width: 32,
                    x: 93.54,
                    y: 75.75,
                },
                {
                    height: 48,
                    location: 'Oreburgh Gate',
                    subarea: 'B1F',
                    width: 32,
                    x: 71.71,
                    y: 12.01,
                },
            ],
            encountersKey: 'oreburgh-gate-1f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Roark' }],
            battles: [
                {
                    battleKey: 'camper-curtis',
                    x: 55.35,
                    y: 85.54,
                },
                {
                    battleKey: 'picnicker-diana',
                    x: 80.29,
                    y: 70.76,
                },
            ],
        },
        {
            name: 'B1F',
            map: oreburghGateB1f,
            mapAnchor: MapAnchor.Right,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'focus-punch',
                    x: 13.28,
                    y: 28.45,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'earth-plate',
                    x: 11.72,
                    y: 68.04,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'brick-break',
                    x: 36.72,
                    y: 31.75,
                },
                { count: 1, hidden: false, slug: 'flash', x: 89.84, y: 38.35 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'stardust',
                    x: 64.84,
                    y: 35.05,
                },
            ],
            transitions: [
                {
                    height: 48,
                    location: 'Oreburgh Gate',
                    subarea: '1F',
                    width: 32,
                    x: 73.44,
                    y: 11.75,
                },
            ],
            encountersKey: 'oreburgh-gate-b1f',
            methodSplits: [
                { method: EncounterMethod.Cave, split: 'Gardenia' },
                { method: EncounterMethod.OldRod, split: 'Gardenia' },
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
            ],
            battles: [
                {
                    battleKey: 'veteran-grant',
                    x: 21.14,
                    y: 53.4,
                },
            ],
        },
    ],
};

export default OREBURGH_GATE;
