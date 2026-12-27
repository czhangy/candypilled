import { celadonCity, celadonCityGameCorner } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CELADON_CITY: Location = {
    name: 'Celadon City',
    subareas: [
        {
            name: 'City',
            encountersKey: 'celadon-city',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Sabrina' },
                { method: EncounterMethod.OldRod, split: 'Lt. Surge' },
                { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
                { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
                { method: EncounterMethod.Gift, split: 'Lt. Surge' },
            ],
            map: celadonCity,
            mapAnchor: MapAnchor.TopRight,
            items: [
                { count: 1, hidden: false, slug: 'ether', x: 9.17, y: 8.75 },
                { count: 1, hidden: true, slug: 'pp-up', x: 92.5, y: 51.25 },
                { count: 1, hidden: false, slug: 'tea', x: 50.83, y: 28.75 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'coin-case',
                    x: 62.5,
                    y: 73.75,
                },
            ],
            tutorMoves: [
                {
                    shards: { blue: 0, green: 0, red: 0, yellow: 0 },
                    slug: 'soft-boiled',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celadon City',
                    subarea: 'Game Corner',
                    width: 32,
                    x: 57.5,
                    y: 53.75,
                },
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '1F',
                    width: 32,
                    x: 19.17,
                    y: 36.25,
                },
                {
                    height: 32,
                    location: 'Celadon Dept.',
                    subarea: '1F',
                    width: 32,
                    x: 25.83,
                    y: 36.25,
                },
                {
                    height: 32,
                    location: 'Celadon Gym',
                    width: 32,
                    x: 19.17,
                    y: 76.25,
                },
                {
                    direction: 'left',
                    height: 640,
                    location: 'Route 16',
                    width: 20,
                    x: -1.04,
                    y: 50.0,
                },
                {
                    direction: 'right',
                    height: 640,
                    location: 'Route 7',
                    width: 20,
                    x: 101.04,
                    y: 50.0,
                },
            ],
        },
        {
            name: 'Game Corner',
            encountersKey: 'celadon-city-game-corner',
            methodSplits: [
                { method: EncounterMethod.Gift, split: 'Lt. Surge' },
            ],
            map: celadonCityGameCorner,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'coins',
                    items: [
                        { cost: 4000, slug: 'ice-beam' },
                        { cost: 3500, slug: 'iron-tail' },
                        { cost: 4000, slug: 'thunderbolt' },
                        { cost: 4500, slug: 'shadow-ball' },
                        { cost: 4000, slug: 'flamethrower' },
                        { cost: 800, slug: 'smoke-ball' },
                        { cost: 1000, slug: 'miracle-seed' },
                        { cost: 1000, slug: 'charcoal' },
                        { cost: 1000, slug: 'mystic-water' },
                        { cost: 1600, slug: 'yellow-flute' },
                    ],
                    name: 'Prizes',
                },
            ],
            battles: [
                {
                    battleKey: 'team-rocket-grunt-m-game-corner',
                    x: 63.89,
                    y: 15.79,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Celadon City',
                    subarea: 'City',
                    width: 32,
                    x: 52.78,
                    y: 96.49,
                },
                {
                    height: 32,
                    location: 'Rocket Hideout',
                    subarea: 'B1F',
                    width: 32,
                    x: 94.44,
                    y: 17.98,
                },
            ],
        },
    ],
};

export default CELADON_CITY;
