import { route4East, route4West } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_4: Location = {
    name: 'Route 4',
    subareas: [
        {
            name: 'West',
            encountersKey: 'route-4-west',
            methodSplits: [{ method: EncounterMethod.Gift, split: 'Misty' }],
            map: route4West,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'persim-berry',
                    x: 21.15,
                    y: 22.5,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Mt. Moon',
                    subarea: '1F',
                    width: 32,
                    x: 75.0,
                    y: 27.5,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 3',
                    width: 416,
                    x: 50.0,
                    y: 103.13,
                },
            ],
        },
        {
            name: 'East',
            encountersKey: 'route-4-east',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Misty' },
                { method: EncounterMethod.Surf, split: 'Sabrina' },
                { method: EncounterMethod.OldRod, split: 'Misty' },
                { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
                { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
            ],
            map: route4East,
            mapAnchor: MapAnchor.Left,
            items: [
                { count: 1, hidden: false, slug: 'roar', x: 50.61, y: 27.5 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'great-ball',
                    x: 21.34,
                    y: 12.5,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'razz-berry',
                    x: 50.61,
                    y: 87.5,
                },
            ],
            tutorMoves: [
                {
                    shards: { blue: 0, green: 0, red: 0, yellow: 0 },
                    slug: 'mega-punch',
                },
                {
                    shards: { blue: 0, green: 0, red: 0, yellow: 0 },
                    slug: 'mega-kick',
                },
            ],
            battles: [{ battleKey: 'lass-crissy', x: 60.37, y: 16.25 }],
            transitions: [
                {
                    direction: 'right',
                    height: 320,
                    location: 'Cerulean City',
                    width: 20,
                    x: 100.76,
                    y: 50.0,
                },
                {
                    height: 32,
                    location: 'Mt. Moon',
                    subarea: 'B1F',
                    width: 32,
                    x: 7.93,
                    y: 27.5,
                },
            ],
        },
    ],
};

export default ROUTE_4;
