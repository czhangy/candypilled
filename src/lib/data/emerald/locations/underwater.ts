import {
    underwaterRoute124,
    underwaterRoute126,
    underwaterRoute127,
    underwaterRoute128,
} from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const GRASS_JUAN = [{ method: EncounterMethod.Grass, split: 'Juan' }];

const UNDERWATER: Location = {
    name: 'Underwater',
    subareas: [
        {
            name: 'Route 124',
            map: underwaterRoute124,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: true, slug: 'carbos', x: 53.13, y: 64.38 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'green-shard',
                    x: 18.13,
                    y: 50.63,
                },
                { count: 1, hidden: true, slug: 'pearl', x: 83.13, y: 43.13 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'big-pearl',
                    x: 80.63,
                    y: 68.13,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 88.13,
                    y: 80.63,
                },
                { count: 1, hidden: true, slug: 'calcium', x: 53.13, y: 6.88 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 56.88,
                    y: 45.63,
                },
            ],
            encountersKey: 'hoenn-route-124-underwater',
            methodSplits: GRASS_JUAN,
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Underwater',
                    subarea: 'Route 126',
                    width: 1280,
                    x: 50,
                    y: 100.78,
                },
            ],
        },
        {
            name: 'Route 126',
            map: underwaterRoute126,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 38.13,
                    y: 21.88,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'ultra-ball',
                    x: 51.88,
                    y: 24.38,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'stardust',
                    x: 79.38,
                    y: 24.38,
                },
                { count: 1, hidden: true, slug: 'pearl', x: 13.13, y: 45.63 },
                { count: 1, hidden: true, slug: 'iron', x: 14.38, y: 49.38 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'yellow-shard',
                    x: 15.63,
                    y: 44.38,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'big-pearl',
                    x: 81.88,
                    y: 75.63,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'blue-shard',
                    x: 11.88,
                    y: 96.88,
                },
            ],
            encountersKey: 'hoenn-route-126-underwater',
            methodSplits: GRASS_JUAN,
            transitions: [
                {
                    height: 32,
                    location: 'Sootopolis City',
                    width: 32,
                    x: 56.88,
                    y: 81.56,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Underwater',
                    subarea: 'Route 124',
                    width: 1280,
                    x: 50,
                    y: -0.78,
                },
                {
                    direction: 'right',
                    height: 1280,
                    location: 'Underwater',
                    subarea: 'Route 127',
                    width: 20,
                    x: 100.78,
                    y: 50,
                },
            ],
        },
        {
            name: 'Route 127',
            map: underwaterRoute127,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'star-piece',
                    x: 15.63,
                    y: 53.13,
                },
                { count: 1, hidden: true, slug: 'hp-up', x: 63.13, y: 45.63 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'heart-scale',
                    x: 43.13,
                    y: 90.63,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'red-shard',
                    x: 90.63,
                    y: 25.63,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 1280,
                    location: 'Underwater',
                    subarea: 'Route 126',
                    width: 20,
                    x: -0.78,
                    y: 50,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Underwater',
                    subarea: 'Route 128',
                    width: 1280,
                    x: 50,
                    y: 100.78,
                },
            ],
        },
        {
            name: 'Route 128',
            map: underwaterRoute128,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: true, slug: 'protein', x: 32.08, y: 48.75 },
                { count: 1, hidden: true, slug: 'pearl', x: 57.92, y: 46.25 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Seafloor Cavern',
                    subarea: 'Entrance',
                    width: 32,
                    x: 32.08,
                    y: 65.62,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Underwater',
                    subarea: 'Route 127',
                    width: 1920,
                    x: 50,
                    y: -1.56,
                },
            ],
        },
    ],
};

export default UNDERWATER;
