import {
    indigoPlateauExterior,
    indigoPlateauPokemonCenter,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const INDIGO_PLATEAU: Location = {
    name: 'Indigo Plateau',
    subareas: [
        {
            name: 'Exterior',
            map: indigoPlateauExterior,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Indigo Plateau',
                    subarea: 'Pokémon Center',
                    width: 32,
                    x: 47.92,
                    y: 30.63,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 23',
                    width: 384,
                    x: 50.0,
                    y: 103.13,
                },
            ],
        },
        {
            name: 'Pokémon Center',
            map: indigoPlateauPokemonCenter,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 1200, slug: 'ultra-ball' },
                        { cost: 600, slug: 'great-ball' },
                        { cost: 3000, slug: 'full-restore' },
                        { cost: 2500, slug: 'max-potion' },
                        { cost: 1500, slug: 'revive' },
                        { cost: 600, slug: 'full-heal' },
                        { cost: 700, slug: 'max-repel' },
                    ],
                    name: 'Poké Mart',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: "Lorelei's Room",
                    width: 32,
                    x: 18.0,
                    y: 7.25,
                },
                {
                    height: 32,
                    location: 'Indigo Plateau',
                    subarea: 'Exterior',
                    width: 32,
                    x: 46.0,
                    y: 97.1,
                },
            ],
        },
    ],
};

export default INDIGO_PLATEAU;
