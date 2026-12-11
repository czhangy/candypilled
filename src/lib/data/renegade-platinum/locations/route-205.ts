import {
    route205North,
    route205South,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_205: Location = {
    name: 'Route 205',
    subareas: [
        {
            name: 'South',
            map: route205South,
            mapAnchor: MapAnchor.Bottom,
            encountersKey: 'sinnoh-route-205-south',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Gardenia' },
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Gardenia' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
                { method: EncounterMethod.PokeRadar, split: 'Gardenia' },
                { method: EncounterMethod.HoneyTree, split: 'Gardenia' },
            ],
            battles: [
                {
                    battleKey: 'camper-jacob',
                    x: 73.54,
                    y: 72.98,
                },
                {
                    battleKey: 'aroma-lady-elizabeth',
                    x: 73.54,
                    y: 59.44,
                },
                {
                    battleKey: 'hiker-daniel',
                    x: 57.91,
                    y: 58.4,
                },
                {
                    battleKey: 'camper-zackary',
                    x: 45.41,
                    y: 51.11,
                },
                {
                    battleKey: 'picnicker-siena',
                    x: 73.54,
                    y: 44.86,
                },
                {
                    battleKey: 'hiker-nicholas',
                    x: 51.66,
                    y: 35.48,
                },
                {
                    battleKey: 'battle-girl-kelsey',
                    x: 48.54,
                    y: 22.98,
                },
                {
                    battleKey: 'picnicker-karina',
                    x: 51.66,
                    y: 19.86,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Eterna Forest',
                    subarea: 'Exterior',
                    width: 512,
                    x: 50,
                    y: -0.65,
                },
                {
                    height: 32,
                    location: 'Eterna Forest',
                    subarea: 'Interior',
                    width: 32,
                    x: 46.88,
                    y: 4.56,
                },
                {
                    direction: 'left',
                    height: 512,
                    location: 'Fuego Ironworks',
                    subarea: 'Exterior',
                    width: 20,
                    x: -1.95,
                    y: 16.67,
                },
                {
                    direction: 'left',
                    height: 1024,
                    location: 'Floaroma Town',
                    subarea: 'Town',
                    width: 20,
                    x: -1.95,
                    y: 66.67,
                },
                {
                    direction: 'right',
                    height: 1536,
                    location: 'Valley Windworks',
                    subarea: 'Exterior',
                    width: 20,
                    x: 101.95,
                    y: 50.0,
                },
            ],
        },
        {
            name: 'North',
            map: route205North,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-route-205-north',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Gardenia' },
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Gardenia' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
                { method: EncounterMethod.PokeRadar, split: 'Gardenia' },
                { method: EncounterMethod.HoneyTree, split: 'Gardenia' },
            ],
            battles: [
                {
                    battleKey: 'fisherman-joseph',
                    x: 45.41,
                    y: 62.7,
                },
                {
                    battleKey: 'fisherman-andrew',
                    x: 57.91,
                    y: 59.57,
                },
                {
                    battleKey: 'fisherman-zachary',
                    x: 67.29,
                    y: 72.07,
                },
            ],
            transitions: [
                {
                    direction: 'right',
                    height: 512,
                    location: 'Eterna City',
                    width: 20,
                    x: 101.95,
                    y: 50,
                },
                {
                    height: 32,
                    location: 'Eterna Forest',
                    subarea: 'Interior',
                    width: 32,
                    x: 8.59,
                    y: 40.63,
                },
                {
                    direction: 'left',
                    height: 512,
                    location: 'Eterna Forest',
                    subarea: 'Exterior',
                    width: 20,
                    x: -1.95,
                    y: 50,
                },
            ],
        },
    ],
};

export default ROUTE_205;
