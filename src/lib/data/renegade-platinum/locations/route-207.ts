import { route207Dawn, route207Lucas } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_207: Location = {
    name: 'Route 207',
    map: { male: route207Dawn, female: route207Lucas },
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'hard-stone', x: 5.47, y: 23.44 },
        { count: 1, hidden: false, slug: 'metal-coat', x: 55.47, y: 82.81 },
        { count: 1, hidden: false, slug: 'iron', x: 74.22, y: 67.19 },
        { count: 1, hidden: false, slug: 'super-potion', x: 61.72, y: 35.94 },
        { count: 1, hidden: false, slug: 'timer-ball', x: 94.53, y: 73.44 },
        { count: 1, hidden: true, slug: 'rare-candy', x: 39.84, y: 48.44 },
        { count: 1, hidden: true, slug: 'red-shard', x: 96.09, y: 67.19 },
        { count: 1, hidden: true, slug: 'poke-ball', x: 17.97, y: 23.44 },
        { count: 1, hidden: true, slug: 'great-ball', x: 77.34, y: 26.56 },
        { count: 1, hidden: true, slug: 'revive', x: 78.91, y: 45.31 },
        { count: 5, hidden: false, slug: 'oran-berry', x: 3.91, y: 7.81 },
        { count: 5, hidden: false, slug: 'cheri-berry', x: 5.47, y: 7.81 },
        { count: 5, hidden: false, slug: 'bluk-berry', x: 7.03, y: 7.81 },
        { count: 5, hidden: false, slug: 'oran-berry', x: 8.59, y: 7.81 },
        {
            battleKey: 'pkmn-trainer-dawn-route-207',
            count: 1,
            slug: 'vs-seeker',
        },
        {
            battleKey: 'pkmn-trainer-lucas-route-207',
            count: 1,
            slug: 'vs-seeker',
        },
    ],
    encountersKey: 'sinnoh-route-207',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Roark' },
        { method: EncounterMethod.PokeRadar, split: 'Roark' },
        { method: EncounterMethod.HoneyTree, split: 'Fantina' },
    ],
    battles: [
        {
            battleKey: 'hiker-kevin',
            x: 49.27,
            y: 53.32,
        },
        {
            battleKey: 'picnicker-lauren',
            x: 50.83,
            y: 18.95,
        },
        {
            battleKey: 'camper-anthony',
            x: 50.83,
            y: 37.7,
        },
        {
            battleKey: 'youngster-austin',
            x: 58.64,
            y: 65.82,
        },
        {
            battleKey: 'hiker-justin',
            x: 64.89,
            y: 34.57,
        },
        {
            battleKey: 'battle-girl-helen',
            x: 75.83,
            y: 56.45,
        },
        {
            battleKey: 'pkmn-trainer-dawn-route-207',
            gender: 'male',
            x: 80.52,
            y: 25.2,
        },
        {
            battleKey: 'pkmn-trainer-lucas-route-207',
            gender: 'female',
            x: 80.52,
            y: 25.2,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 206',
            width: 1024,
            x: 50.0,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Oreburgh City',
            subarea: 'City',
            width: 1024,
            x: 50.0,
            y: 101.95,
        },
        {
            height: 32,
            location: 'Mt. Coronet',
            subarea: '1F (207)',
            width: 32,
            x: 85.06,
            y: 26.37,
        },
        {
            height: 32,
            location: 'Mt. Coronet',
            subarea: '2F',
            width: 32,
            x: 96.68,
            y: 41.99,
        },
    ],
};

export default ROUTE_207;
