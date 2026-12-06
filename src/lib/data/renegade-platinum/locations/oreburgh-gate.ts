import {
    oreburghGate1f,
    oreburghGateB1f,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const OREBURGH_GATE: Location = {
    name: 'Oreburgh Gate',
    subareas: [
        {
            name: '1F',
            map: oreburghGate1f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'oreburgh-gate-1f',
            items: [
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Gift from Hiker',
                    slug: 'rock-smash',
                },
            ],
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
            encountersKey: 'oreburgh-gate-b1f',
            items: [
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'focus-punch',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'brick-break',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'flash',
                },
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'muscle-band',
                },
            ],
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
