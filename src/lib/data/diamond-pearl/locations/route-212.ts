import { route212North, route212South } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, FieldCondition, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_212: Location = {
    name: 'Route 212',
    subareas: [
        {
            name: 'South',
            map: route212South,
            mapAnchor: MapAnchor.Right,
            transitions: [
                {
                    direction: 'right',
                    height: 512,
                    location: 'Pastoria City',
                    width: 20,
                    x: 100.49,
                    y: 50,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 212',
                    subarea: 'North',
                    width: 2048,
                    x: 50,
                    y: -1.95,
                },
            ],
            encountersKey: 'sinnoh-route-212-east-towards-pastoria-city',
            methodSplits: [
                { method: EncounterMethod.OldRod, split: 'Maylene' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.HoneyTree, split: 'Maylene' },
                { method: EncounterMethod.Grass, split: 'Maylene' },
                { method: EncounterMethod.Surf, split: 'Byron' },
            ],
            battles: [
                {
                    battleKey: 'pkmn-ranger-m-taylor',
                    fieldCondition: FieldCondition.Rain,
                    x: 80.88,
                    y: 72.07,
                },
                {
                    battleKey: 'scientist-shaun',
                    fieldCondition: FieldCondition.Rain,
                    x: 73.07,
                    y: 22.07,
                },
                {
                    battleKey: 'parasol-lady-sabrina',
                    fieldCondition: FieldCondition.Rain,
                    x: 62.92,
                    y: 15.82,
                },
                {
                    battleKey: 'parasol-lady-alexa',
                    fieldCondition: FieldCondition.Rain,
                    x: 56.67,
                    y: 50.2,
                },
                {
                    battleKey: 'fisherman-juan',
                    fieldCondition: FieldCondition.Rain,
                    x: 46.51,
                    y: 59.57,
                },
                {
                    battleKey: 'fisherman-cameron',
                    fieldCondition: FieldCondition.Rain,
                    x: 41.04,
                    y: 47.07,
                },
                {
                    battleKey: 'fisherman-travis',
                    fieldCondition: FieldCondition.Rain,
                    x: 40.26,
                    y: 75.2,
                },
                {
                    battleKey: 'collector-dominique',
                    fieldCondition: FieldCondition.Rain,
                    x: 34.79,
                    y: 65.82,
                },
                {
                    battleKey: 'policeman-danny',
                    fieldCondition: FieldCondition.Rain,
                    x: 20.73,
                    y: 18.95,
                },
                {
                    battleKey: 'scientist-stefano',
                    fieldCondition: FieldCondition.Rain,
                    x: 8.23,
                    y: 75.2,
                },
                {
                    battleKey: 'pkmn-ranger-f-allison',
                    fieldCondition: FieldCondition.Rain,
                    x: 7.45,
                    y: 31.45,
                },
                {
                    battleKey: 'pkmn-ranger-m-jeffrey',
                    fieldCondition: FieldCondition.Rain,
                    x: 7.45,
                    y: 40.82,
                },
            ],
        },
        {
            name: 'North',
            map: route212North,
            mapAnchor: MapAnchor.Top,
            encountersKey: 'sinnoh-route-212-north-towards-hearthome-city',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.OldRod, split: 'Maylene' },
                { method: EncounterMethod.HoneyTree, split: 'Maylene' },
                { method: EncounterMethod.Grass, split: 'Maylene' },
            ],
            battles: [
                {
                    battleKey: 'policeman-caleb',
                    x: 57.91,
                    y: 63.61,
                },
                {
                    battleKey: 'gentleman-jeremy',
                    x: 23.54,
                    y: 62.57,
                },
                {
                    battleKey: 'socialite-reina',
                    x: 32.91,
                    y: 62.57,
                },
                {
                    battleKey: 'policeman-dylan',
                    x: 39.16,
                    y: 53.19,
                },
                {
                    battleKey: 'rich-boy-jason',
                    x: 76.66,
                    y: 45.9,
                },
                {
                    battleKey: 'lady-melissa',
                    x: 82.91,
                    y: 45.9,
                },
                {
                    battleKey: 'policeman-alex',
                    x: 32.91,
                    y: 42.77,
                },
                {
                    battleKey: 'policeman-bobby',
                    x: 32.91,
                    y: 24.02,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Hearthome City',
                    width: 512,
                    x: 50,
                    y: -0.65,
                },
                {
                    height: 32,
                    location: 'Pokémon Mansion',
                    width: 32,
                    x: 70.31,
                    y: 37.63,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 212',
                    subarea: 'South',
                    width: 512,
                    x: 50,
                    y: 100.65,
                },
            ],
        },
    ],
};

export default ROUTE_212;
