import { saffronCity, saffronCityDojo } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SAFFRON_CITY: Location = {
    name: 'Saffron City',
    subareas: [
        {
            name: 'City',
            map: saffronCity,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: true, slug: 'nugget', x: 34.09, y: 26.36 },
                { count: 1, hidden: false, slug: 'psychic', x: 65.91, y: 70.0 },
            ],
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 600, slug: 'great-ball' },
                        { cost: 1200, slug: 'hyper-potion' },
                        { cost: 1500, slug: 'revive' },
                        { cost: 600, slug: 'full-heal' },
                        { cost: 550, slug: 'escape-rope' },
                        { cost: 700, slug: 'max-repel' },
                    ],
                    name: 'Poké Mart',
                },
            ],
            tutorMoves: [
                {
                    shards: { blue: 0, green: 0, red: 0, yellow: 0 },
                    slug: 'mimic',
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 5',
                    width: 1056,
                    x: 50.0,
                    y: -1.14,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 6',
                    width: 1056,
                    x: 50.0,
                    y: 101.14,
                },
                {
                    direction: 'left',
                    height: 880,
                    location: 'Route 7',
                    width: 20,
                    x: -0.95,
                    y: 50.0,
                },
                {
                    direction: 'right',
                    height: 880,
                    location: 'Route 8',
                    width: 20,
                    x: 100.95,
                    y: 50.0,
                },
                {
                    height: 32,
                    location: 'Silph Co.',
                    subarea: '1F',
                    width: 32,
                    x: 50.76,
                    y: 55.45,
                },
                {
                    height: 32,
                    location: 'Saffron City',
                    subarea: 'Dojo',
                    width: 32,
                    x: 61.36,
                    y: 22.73,
                },
                {
                    height: 32,
                    location: 'Saffron Gym',
                    width: 32,
                    x: 70.45,
                    y: 22.73,
                },
            ],
        },
        {
            name: 'Dojo',
            encountersKey: 'saffron-city-dojo',
            methodSplits: [
                { method: EncounterMethod.Gift, split: 'Lt. Surge' },
            ],
            map: saffronCityDojo,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'black-belt-hitoshi', x: 95.45, y: 65.35 },
                { battleKey: 'black-belt-hideki', x: 4.55, y: 65.35 },
                { battleKey: 'black-belt-aaron', x: 95.45, y: 51.32 },
                { battleKey: 'black-belt-mike', x: 4.55, y: 51.32 },
                { battleKey: 'black-belt-koichi', x: 50.0, y: 30.26 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Saffron City',
                    subarea: 'City',
                    width: 32,
                    x: 50.0,
                    y: 94.74,
                },
            ],
        },
    ],
};

export default SAFFRON_CITY;
