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
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'ultra-ball',
                    x: 85.94,
                    y: 57.81,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'max-potion',
                    x: 54.69,
                    y: 17.19,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'sitrus-berry',
                    x: 26.56,
                    y: 57.81,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'wepear-berry',
                    x: 29.69,
                    y: 57.81,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'wepear-berry',
                    x: 32.81,
                    y: 57.81,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'kelpsy-berry',
                    x: 35.94,
                    y: 57.81,
                },
            ],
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
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'burn-heal',
                    x: 20.59,
                    y: 20.36,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'flamethrower',
                    x: 40.2,
                    y: 77.35,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'rock-incense',
                    x: 89.22,
                    y: 73.28,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'fire-stone',
                    x: 99.02,
                    y: 16.28,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'hyper-potion',
                    x: 85.29,
                    y: 52.93,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'full-heal',
                    x: 42.16,
                    y: 4.07,
                },
                { count: 1, npc: true, slug: 'fire-stone', x: 48.1, y: 67.43 },
            ],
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
