import {
    pokemonMansionGalactic,
    pokemonMansionPostGalactic,
} from '@/lib/data/renegade-platinum/maps';
import { GEN_4_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_MANSION: Location = {
    name: 'Pokémon Mansion',
    subareas: [
        {
            name: 'Galactic',
            map: pokemonMansionGalactic,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, npc: true, slug: 'lucky-egg', x: 56.21, y: 17.95 },
            ],
            tagPartner: [
                { battleKey: 'pkmn-trainer-barry-pokemon-mansion-tag' },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-m-pokemon-mansion-1',
                    x: 84.56,
                    y: 23.4,
                },
                {
                    battleKey: 'galactic-grunt-m-pokemon-mansion-2',
                    x: 36.67,
                    y: 23.4,
                },
                {
                    battleKey: 'galactic-grunt-f-pokemon-mansion-1',
                    x: 22.48,
                    y: 23.4,
                },
                {
                    battleKey: 'galactic-grunt-f-pokemon-mansion-2',
                    x: 8.29,
                    y: 23.4,
                },
                {
                    battleKey: 'galactic-grunt-m-pokemon-mansion-3',
                    x: 1.19,
                    y: 30.24,
                },
                {
                    battleKey: 'commander-saturn-and-gentleman-backlot',
                    customWidth: GEN_4_TRUE_DOUBLE_WIDTH,
                    x: 58.84,
                    y: 23.4,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 212',
                    subarea: 'North (Galactic)',
                    width: 32,
                    x: 57.98,
                    y: 96.15,
                },
            ],
        },
        {
            name: 'Post-Galactic',
            map: pokemonMansionPostGalactic,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'soothe-bell',
                    x: 22.39,
                    y: 21.2,
                },
                { count: 1, hidden: false, slug: 'protein', x: 36.59, y: 21.2 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'luxury-ball',
                    x: 84.48,
                    y: 24.15,
                },
                {
                    count: 99,
                    hidden: false,
                    slug: 'swagger',
                    x: 84.48,
                    y: 24.15,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Trophy Garden',
                    width: 32,
                    x: 57.98,
                    y: 5.13,
                },
                {
                    height: 32,
                    location: 'Route 212',
                    subarea: 'North (Post-Galactic)',
                    width: 32,
                    x: 57.98,
                    y: 96.15,
                },
            ],
        },
    ],
};

export default POKEMON_MANSION;
