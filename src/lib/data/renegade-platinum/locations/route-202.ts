import { route202Dawn, route202Lucas } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_202: Location = {
    name: 'Route 202',
    map: { male: route202Dawn, female: route202Lucas },
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 1, hidden: false, slug: 'potion', x: 7.81, y: 20.31 },
        { battleKey: 'pkmn-trainer-dawn', count: 30, slug: 'poke-ball' },
        { battleKey: 'pkmn-trainer-lucas', count: 30, slug: 'poke-ball' },
    ],
    encountersKey: 'sinnoh-route-202',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Roark' },
        { method: EncounterMethod.PokeRadar, split: 'Roark' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-dawn',
            gender: 'male',
            x: 61.04,
            y: 84.57,
        },
        {
            battleKey: 'pkmn-trainer-lucas',
            gender: 'female',
            x: 61.04,
            y: 84.57,
        },
        {
            battleKey: 'lass-natalie',
            x: 20.41,
            y: 40.82,
        },
        {
            battleKey: 'youngster-tristan',
            x: 67.29,
            y: 56.45,
        },
        {
            battleKey: 'youngster-logan',
            x: 79.79,
            y: 12.7,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Jubilife City',
            subarea: 'City',
            width: 512,
            x: 50,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Sandgem Town',
            subarea: 'Town',
            width: 512,
            x: 50.0,
            y: 101.95,
        },
    ],
};

export default ROUTE_202;
