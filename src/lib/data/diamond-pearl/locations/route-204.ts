import { route204North, route204South } from '@/lib/data/diamond-pearl/maps';
import { GEN_4_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_204: Location = {
    name: 'Route 204',
    subareas: [
        {
            name: 'South',
            map: route204South,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-route-204-south-towards-jubilife-city',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Roark' },
                { method: EncounterMethod.OldRod, split: 'Roark' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.Surf, split: 'Byron' },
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
            encountersKey: 'sinnoh-route-204-north-towards-floaroma-town',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Gardenia' },
                { method: EncounterMethod.OldRod, split: 'Gardenia' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.Surf, split: 'Byron' },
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
                    customWidth: GEN_4_TRUE_DOUBLE_WIDTH,
                    battleKey: 'twins-liv-and-liz',
                    x: 50.1,
                    y: 22.07,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Floaroma Town',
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
