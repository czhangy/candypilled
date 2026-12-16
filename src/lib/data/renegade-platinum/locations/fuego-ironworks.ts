import {
    fuegoIronworksExterior,
    fuegoIronworksInterior,
} from '@/lib/data/renegade-platinum/maps';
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
                    x: 60.94,
                    y: 57.81,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'big-mushroom',
                    x: 54.69,
                    y: 7.81,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'sitrus-berry',
                    x: 26.56,
                    y: 57.81,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'wepear-berry',
                    x: 29.69,
                    y: 57.81,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'wepear-berry',
                    x: 32.81,
                    y: 57.81,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'kelpsy-berry',
                    x: 35.94,
                    y: 57.81,
                },
            ],
            encountersKey: 'fuego-ironworks',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Byron' },
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Byron' },
                { method: EncounterMethod.GoodRod, split: 'Byron' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
                { method: EncounterMethod.PokeRadar, split: 'Byron' },
                { method: EncounterMethod.HoneyTree, split: 'Byron' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Fuego Ironworks',
                    subarea: 'Interior',
                    width: 32,
                    x: 29.59,
                    y: 36.33,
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
                    count: 99,
                    hidden: false,
                    slug: 'flamethrower',
                    x: 40.2,
                    y: 77.35,
                },
                {
                    count: 99,
                    hidden: false,
                    slug: 'sunny-day',
                    x: 44.12,
                    y: 77.35,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'calcium',
                    x: 20.59,
                    y: 20.36,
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
                    hidden: false,
                    slug: 'blue-shard',
                    x: 77.45,
                    y: 65.14,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'red-shard',
                    x: 51.96,
                    y: 57.0,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'green-shard',
                    x: 85.29,
                    y: 16.28,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'yellow-shard',
                    x: 20.59,
                    y: 65.14,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'star-piece',
                    x: 85.29,
                    y: 52.93,
                },
                { count: 1, hidden: true, slug: 'protein', x: 42.16, y: 4.07 },
                { count: 1, npc: true, slug: 'star-piece', x: 48.1, y: 66.78 },
            ],
            battles: [
                {
                    battleKey: 'worker-dillan',
                    x: 4.96,
                    y: 18.1,
                },
                {
                    battleKey: 'worker-holden',
                    x: 50.06,
                    y: 14.03,
                },
                {
                    battleKey: 'worker-conrad',
                    x: 67.71,
                    y: 91.38,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Fuego Ironworks',
                    subarea: 'Exterior',
                    width: 32,
                    x: 50,
                    y: 98.22,
                },
            ],
        },
    ],
};

export default FUEGO_IRONWORKS;
