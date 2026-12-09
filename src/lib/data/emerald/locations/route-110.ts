import { route110Brendan, route110May } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_110: Location = {
    name: 'Route 110',
    map: { male: route110May, female: route110Brendan },
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 3, hidden: false, slug: 'nanab-berry', x: 13.75, y: 11.5 },
        { count: 3, hidden: false, slug: 'nanab-berry', x: 16.25, y: 11.5 },
        { count: 3, hidden: false, slug: 'nanab-berry', x: 18.75, y: 11.5 },
        { count: 1, hidden: false, slug: 'dire-hit', x: 76.25, y: 69.5 },
        { count: 1, hidden: false, slug: 'rare-candy', x: 66.25, y: 47.5 },
        { count: 1, hidden: false, slug: 'elixir', x: 16.25, y: 38.5 },
        { count: 1, hidden: true, slug: 'revive', x: 88.75, y: 39.5 },
        { count: 1, hidden: true, slug: 'great-ball', x: 83.75, y: 45.5 },
        { count: 1, hidden: true, slug: 'poke-ball', x: 11.25, y: 35.5 },
        { count: 1, hidden: true, slug: 'full-heal', x: 93.75, y: 67.5 },
        {
            battleKey: 'pkmn-trainer-may-route-110',
            count: 1,
            gender: 'male',
            slug: 'itemfinder',
        },
        {
            battleKey: 'pkmn-trainer-brendan-route-110',
            count: 1,
            gender: 'female',
            slug: 'itemfinder',
        },
    ],
    encountersKey: 'hoenn-route-110',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Brawly' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.OldRod, split: 'Brawly' },
        { method: EncounterMethod.Surf, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'pokefan-f-isabel',
            x: 26.25,
            y: 76.34,
        },
        {
            battleKey: 'pokefan-m-kaleb',
            x: 18.75,
            y: 76.34,
        },
        {
            battleKey: 'youngster-timmy',
            x: 83.75,
            y: 69.34,
        },
        {
            battleKey: 'pkmn-trainer-may-route-110',
            gender: 'male',
            x: 86.25,
            y: 54.28,
        },
        {
            battleKey: 'pkmn-trainer-brendan-route-110',
            gender: 'female',
            x: 86.25,
            y: 54.28,
        },
        {
            battleKey: 'collector-edwin',
            x: 86.25,
            y: 40.34,
        },
        {
            battleKey: 'guitarist-joseph',
            x: 91.25,
            y: 40.34,
        },
        {
            battleKey: 'psychic-m-edward',
            x: 8.75,
            y: 39.34,
        },
        {
            battleKey: 'triathlete-biker-f-alyssa',
            x: 26.25,
            y: 39.34,
        },
        {
            battleKey: 'fisherman-dale',
            x: 26.25,
            y: 19.34,
        },
        {
            battleKey: 'psychic-f-jaclyn',
            x: 83.75,
            y: 15.34,
        },
        {
            battleKey: 'triathlete-biker-f-abigail',
            x: 76.25,
            y: 31.34,
        },
        {
            battleKey: 'triathlete-biker-m-anthony',
            x: 48.75,
            y: 31.34,
        },
        {
            battleKey: 'triathlete-biker-m-benjamin',
            x: 41.25,
            y: 55.34,
        },
        {
            battleKey: 'triathlete-biker-f-jasmine',
            x: 41.25,
            y: 73.34,
        },
        {
            battleKey: 'triathlete-biker-m-jacob',
            x: 53.75,
            y: 78.34,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Mauville City',
            width: 640,
            x: 50,
            y: -0.62,
        },
        {
            height: 32,
            location: 'New Mauville',
            subarea: 'Entrance',
            width: 32,
            x: 88.75,
            y: 24.13,
        },
        {
            direction: 'left',
            height: 1600,
            location: 'Route 103',
            subarea: 'East',
            width: 20,
            x: -1.56,
            y: 50,
        },
        {
            height: 32,
            location: 'Trick House',
            subarea: 'Puzzle 1',
            width: 32,
            x: 28.75,
            y: 66.5,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Slateport City',
            subarea: 'City',
            width: 640,
            x: 50,
            y: 100.62,
        },
    ],
};

export default ROUTE_110;
