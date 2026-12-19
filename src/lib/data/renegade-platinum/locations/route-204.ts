import {
    route204North,
    route204South,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_204: Location = {
    name: 'Route 204',
    subareas: [
        {
            name: 'South',
            map: route204South,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'sea-incense',
                    x: 7.81,
                    y: 89.06,
                },
                { count: 1, hidden: false, slug: 'hp-up', x: 92.19, y: 39.06 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'paralyze-heal',
                    x: 54.69,
                    y: 57.81,
                },
            ],
            encountersKey: 'sinnoh-route-204-south-towards-jubilife-city',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Roark' },
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Roark' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
                { method: EncounterMethod.PokeRadar, split: 'Roark' },
            ],
            battles: [
                {
                    battleKey: 'lass-sarah',
                    x: 39.16,
                    y: 65.82,
                },
                {
                    battleKey: 'youngster-tyler',
                    x: 23.54,
                    y: 56.45,
                },
                {
                    battleKey: 'lass-samantha',
                    x: 36.04,
                    y: 25.2,
                },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Jubilife City',
                    subarea: 'City',
                    width: 512,
                    x: 50,
                    y: 101.95,
                },
                {
                    height: 32,
                    location: 'Ravaged Path',
                    width: 32,
                    x: 35.94,
                    y: 4.49,
                },
            ],
        },
        {
            name: 'North',
            map: route204North,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 99,
                    hidden: false,
                    slug: 'bullet-seed',
                    x: 7.81,
                    y: 32.81,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'miracle-seed',
                    x: 64.06,
                    y: 73.44,
                },
                { count: 99, npc: true, slug: 'captivate', x: 98.54, y: 12.7 },
            ],
            encountersKey: 'sinnoh-route-204-north-towards-floaroma-town',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Gardenia' },
                { method: EncounterMethod.PokeRadar, split: 'Gardenia' },
            ],
            battles: [
                {
                    battleKey: 'aroma-lady-taylor',
                    x: 54.79,
                    y: 62.7,
                },
                {
                    battleKey: 'bug-catcher-brandon',
                    x: 70.41,
                    y: 40.82,
                },
                {
                    battleKey: 'twins-liv-and-liz',
                    customWidth: 36,
                    x: 50.1,
                    y: 22.07,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Floaroma Town',
                    subarea: 'Town',
                    width: 512,
                    x: 50,
                    y: -1.95,
                },
                {
                    height: 32,
                    location: 'Ravaged Path',
                    width: 32,
                    x: 64.06,
                    y: 82.62,
                },
            ],
        },
    ],
};

export default ROUTE_204;
