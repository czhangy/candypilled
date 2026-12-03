import { route222Main, route222PikachuFanClub } from '@/lib/data/platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_222: Location = {
    name: 'Route 222',
    subareas: [
        {
            name: 'Main',
            map: route222Main,
            mapAnchor: MapAnchor.Left,
            transitions: [
                {
                    direction: 'left',
                    height: 512,
                    location: 'Valor Lakefront',
                    width: 20,
                    x: -0.65,
                    y: 50.0,
                },
                {
                    direction: 'right',
                    height: 512,
                    location: 'Sunyshore City',
                    width: 20,
                    x: 100.65,
                    y: 50.0,
                },
                {
                    height: 32,
                    location: 'Route 222',
                    subarea: 'Pikachu Fan Club',
                    width: 32,
                    x: 61.98,
                    y: 51.17,
                },
            ],
            encountersKey: 'sinnoh-route-222',
            items: [
                {
                    category: ItemCategory.Berry,
                    count: 2,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'wiki-berry',
                },
                {
                    category: ItemCategory.Berry,
                    count: 2,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'mago-berry',
                },
                {
                    category: ItemCategory.Berry,
                    count: 2,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'aguav-berry',
                },
                {
                    category: ItemCategory.Berry,
                    count: 1,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'qualot-berry',
                },
            ],
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Volkner' },
                { method: EncounterMethod.Grass, split: 'Volkner' },
                { method: EncounterMethod.OldRod, split: 'Volkner' },
                { method: EncounterMethod.GoodRod, split: 'Volkner' },
                { method: EncounterMethod.HoneyTree, split: 'Volkner' },
            ],
            battles: [
                {
                    battleKey: 'rich-boy-trey',
                    x: 16.18,
                    y: 43.95,
                },
                {
                    battleKey: 'fisherman-alec',
                    x: 26.6,
                    y: 65.82,
                },
                {
                    battleKey: 'fisherman-george',
                    x: 34.93,
                    y: 65.82,
                },
                {
                    battleKey: 'beauty-nicola',
                    x: 37.01,
                    y: 28.32,
                },
                {
                    battleKey: 'fisherman-brett',
                    x: 43.26,
                    y: 68.95,
                },
                {
                    battleKey: 'fisherman-cole',
                    x: 48.47,
                    y: 68.95,
                },
                {
                    battleKey: 'tuber-f-holly',
                    x: 53.68,
                    y: 62.7,
                },
                {
                    battleKey: 'policeman-thomas',
                    x: 60.97,
                    y: 31.45,
                },
                {
                    battleKey: 'sailor-marc',
                    x: 75.55,
                    y: 40.82,
                },
                {
                    battleKey: 'tuber-m-conner',
                    x: 79.72,
                    y: 40.82,
                },
                {
                    battleKey: 'sailor-luther',
                    x: 81.8,
                    y: 53.32,
                },
            ],
        },
        {
            name: 'Pikachu Fan Club',
            map: route222PikachuFanClub,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Route 222',
                    subarea: 'Main',
                    width: 32,
                    x: 38.89,
                    y: 91.59,
                },
            ],
            battles: [
                {
                    battleKey: 'poke-kid-janet',
                    x: 39.24,
                    y: 6.54,
                },
            ],
        },
    ],
};

export default ROUTE_222;
