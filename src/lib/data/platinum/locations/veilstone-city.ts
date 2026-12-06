import { veilstoneCity } from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VEILSTONE_CITY: Location = {
    name: 'Veilstone City',
    map: veilstoneCity,
    mapAnchor: MapAnchor.TopLeft,
    shops: [
        {
            currency: 'coins',
            items: [
                { cost: 1000, slug: 'silk-scarf' },
                { cost: 1000, slug: 'wide-lens' },
                { cost: 1000, slug: 'zoom-lens' },
                { cost: 1000, slug: 'metronome' },
                { cost: 2000, slug: 'substitute' },
                { cost: 2000, slug: 'endure' },
                { cost: 4000, slug: 'swords-dance' },
                { cost: 4000, slug: 'double-team' },
                { cost: 6000, slug: 'rest' },
                { cost: 6000, slug: 'u-turn' },
                { cost: 6000, slug: 'hidden-power' },
                { cost: 8000, slug: 'return' },
                { cost: 8000, slug: 'frustration' },
                { cost: 10000, slug: 'flamethrower' },
                { cost: 10000, slug: 'thunderbolt' },
                { cost: 10000, slug: 'ice-beam' },
                { cost: 10000, slug: 'psychic' },
                { cost: 15000, slug: 'gyro-ball' },
                { cost: 20000, slug: 'giga-impact' },
            ],
            name: 'Prize Exchange',
        },
    ],
    encountersKey: 'veilstone-city',
    methodSplits: [{ method: EncounterMethod.Gift, split: 'Maylene' }],
    tagPartner: [
        {
            battleKey: 'pkmn-trainer-dawn-veilstone-city-tag',
            gender: 'male',
        },
        {
            battleKey: 'pkmn-trainer-lucas-veilstone-city-tag',
            gender: 'female',
        },
    ],
    battles: [
        {
            customHeight: 60,
            battleKey: 'galactic-grunt-m-veilstone-city',
            x: 39.89,
            y: 31.35,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Galactic HQ',
            subarea: 'Warehouse',
            width: 32,
            x: 46.19,
            y: 24.41,
        },
        {
            height: 32,
            location: 'Galactic HQ',
            subarea: '1F',
            width: 32,
            x: 66.41,
            y: 21.09,
        },
        {
            height: 32,
            location: 'Galactic HQ',
            subarea: '1F',
            width: 32,
            x: 71.09,
            y: 21.09,
        },
        {
            height: 32,
            location: 'Galactic HQ',
            subarea: '1F',
            width: 32,
            x: 75.78,
            y: 21.09,
        },
        { height: 32, location: 'Game Corner', width: 32, x: 53.91, y: 74.22 },
        {
            height: 32,
            location: 'Veilstone Gym',
            width: 32,
            x: 19.53,
            y: 55.27,
        },
        {
            height: 32,
            location: 'Veilstone Store',
            subarea: '1F',
            width: 32,
            x: 46.09,
            y: 42.77,
        },
        {
            direction: 'left',
            height: 1024,
            location: 'Route 215',
            width: 20,
            x: -0.98,
            y: 50.0,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 214',
            width: 1024,
            x: 50.0,
            y: 100.98,
        },
    ],
};

export default VEILSTONE_CITY;
