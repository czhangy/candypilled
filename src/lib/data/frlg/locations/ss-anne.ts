import {
    ssAnne1f,
    ssAnne2f,
    ssAnneB1f,
    ssAnneCaptainsOffice,
    ssAnneDeck,
    ssAnneExterior,
    ssAnneKitchen,
} from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SS_ANNE: Location = {
    name: 'S.S. Anne',
    subareas: [
        {
            name: 'Exterior',
            encountersKey: 'ss-anne-exterior',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Sabrina' },
                { method: EncounterMethod.OldRod, split: 'Misty' },
                { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
                { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
            ],
            map: ssAnneExterior,
            mapAnchor: MapAnchor.Top,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'lava-cookie',
                    x: 83.57,
                    y: 89.06,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Vermilion City',
                    width: 1120,
                    x: 50.0,
                    y: -1.95,
                },
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: '1F',
                    width: 32,
                    x: 46.43,
                    y: 45.31,
                },
            ],
        },
        {
            name: '1F',
            map: ssAnne1f,
            mapAnchor: MapAnchor.Top,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'brick-break',
                    x: 28.33,
                    y: 98.28,
                },
            ],
            battles: [
                { battleKey: 'gentleman-thomas', x: 85.0, y: 83.62 },
                { battleKey: 'gentleman-arthur', x: 48.33, y: 93.97 },
                { battleKey: 'lass-ann', x: 28.33, y: 83.62 },
                { battleKey: 'youngster-tyler', x: 11.67, y: 87.07 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: '2F',
                    width: 32,
                    x: 5.0,
                    y: 28.45,
                },
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: 'Exterior',
                    width: 32,
                    x: 63.33,
                    y: 5.17,
                },
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: 'B1F',
                    width: 32,
                    x: 88.75,
                    y: 61.42,
                },
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: 'Kitchen',
                    width: 32,
                    x: 6.46,
                    y: 65.52,
                },
            ],
        },
        {
            name: '2F',
            map: ssAnne2f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'stardust',
                    x: 27.27,
                    y: 13.86,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'x-attack',
                    x: 48.48,
                    y: 17.82,
                },
            ],
            battles: [
                { battleKey: 'fisherman-dale', x: 33.33, y: 21.04 },
                { battleKey: 'gentleman-brooks', x: 21.21, y: 17.08 },
                { battleKey: 'lass-dawn', x: 51.52, y: 13.12 },
                { battleKey: 'gentleman-lamar', x: 42.42, y: 21.04 },
                { battleKey: 'rival-blue-ss-anne', x: 93.94, y: 57.67 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: '1F',
                    width: 32,
                    x: 10.61,
                    y: 48.27,
                },
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: 'Deck',
                    width: 32,
                    x: 4.55,
                    y: 84.65,
                },
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: "Captain's Office",
                    width: 32,
                    x: 95.27,
                    y: 45.79,
                },
            ],
        },
        {
            name: 'B1F',
            map: ssAnneB1f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'rest', x: 39.58, y: 16.39 },
                { count: 1, hidden: false, slug: 'ether', x: 56.25, y: 36.07 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'hyper-potion',
                    x: 87.5,
                    y: 90.16,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'super-potion',
                    x: 75.0,
                    y: 70.49,
                },
            ],
            battles: [
                { battleKey: 'fisherman-barny', x: 22.92, y: 15.16 },
                { battleKey: 'sailor-phillip', x: 14.58, y: 15.16 },
                { battleKey: 'sailor-huey', x: 39.58, y: 34.84 },
                { battleKey: 'sailor-dylan', x: 68.75, y: 28.28 },
                { battleKey: 'sailor-duncan', x: 89.58, y: 21.72 },
                { battleKey: 'sailor-leonard', x: 85.42, y: 41.39 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: '1F',
                    width: 32,
                    x: 85.42,
                    y: 75.41,
                },
            ],
        },
        {
            name: 'Kitchen',
            map: ssAnneKitchen,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'great-ball',
                    x: 6.67,
                    y: 77.78,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'pecha-berry',
                    x: 93.33,
                    y: 33.33,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'cheri-berry',
                    x: 93.33,
                    y: 48.15,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'chesto-berry',
                    x: 93.33,
                    y: 62.96,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: '1F',
                    width: 32,
                    x: 46.67,
                    y: 8.33,
                },
            ],
        },
        {
            name: 'Deck',
            map: ssAnneDeck,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'sailor-trevor', x: 52.08, y: 53.95 },
                { battleKey: 'sailor-edmond', x: 27.08, y: 48.68 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: '2F',
                    width: 32,
                    x: 68.75,
                    y: 47.37,
                },
            ],
        },
        {
            name: "Captain's Office",
            map: ssAnneCaptainsOffice,
            mapAnchor: MapAnchor.Center,
            items: [{ count: 1, npc: true, slug: 'cut', x: 62.5, y: 42.5 }],
            transitions: [
                {
                    height: 32,
                    location: 'S.S. Anne',
                    subarea: '2F',
                    width: 32,
                    x: 20.31,
                    y: 77.5,
                },
            ],
        },
    ],
};

export default SS_ANNE;
