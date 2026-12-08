import {
    floaromaTownPokemonCenter,
    floaromaTownTown,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FLOAROMA_TOWN: Location = {
    name: 'Floaroma Town',
    subareas: [
        {
            name: 'Town',
            map: floaromaTownTown,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 50, slug: 'poke-ball' },
                        { cost: 300, slug: 'potion' },
                        { cost: 700, slug: 'super-potion' },
                        { cost: 100, slug: 'antidote' },
                        { cost: 200, slug: 'paralyze-heal' },
                        { cost: 250, slug: 'awakening' },
                        { cost: 250, slug: 'burn-heal' },
                        { cost: 250, slug: 'ice-heal' },
                        { cost: 550, slug: 'escape-rope' },
                        { cost: 350, slug: 'repel' },
                        { cost: 50, slug: 'bloom-mail' },
                        { cost: 300, slug: 'heal-ball' },
                        { cost: 1000, slug: 'net-ball' },
                    ],
                    name: 'Poké Mart',
                },
            ],
            encountersKey: 'floaroma-town-trade',
            methodSplits: [
                { method: EncounterMethod.Trade, split: 'Gardenia' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Flower Shop',
                    width: 32,
                    x: 64.39,
                    y: 35.55,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Floaroma Meadow',
                    width: 512,
                    x: 50,
                    y: -1.95,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 204',
                    subarea: 'North',
                    width: 512,
                    x: 50,
                    y: 101.95,
                },
                {
                    direction: 'right',
                    height: 512,
                    location: 'Route 205',
                    subarea: 'South',
                    width: 20,
                    x: 101.95,
                    y: 50,
                },
                {
                    height: 32,
                    location: 'Floaroma Town',
                    subarea: 'Pokémon Center',
                    width: 32,
                    x: 51.56,
                    y: 83.2,
                },
            ],
        },
        {
            name: 'Pokémon Center',
            map: floaromaTownPokemonCenter,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'floaroma-town',
            methodSplits: [{ method: EncounterMethod.Gift, split: 'Gardenia' }],
            battles: [
                {
                    battleKey: 'reporter-jenny',
                    x: 16.88,
                    y: 18.44,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Floaroma Town',
                    subarea: 'Town',
                    width: 32,
                    x: 50,
                    y: 95.81,
                },
            ],
        },
    ],
};

export default FLOAROMA_TOWN;
