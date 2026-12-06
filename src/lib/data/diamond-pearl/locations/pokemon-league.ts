import {
    pokemonLeague,
    pokemonLeagueLobby,
} from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_LEAGUE: Location = {
    name: 'Pokémon League',
    subareas: [
        {
            name: 'Exterior',
            map: pokemonLeague,
            mapAnchor: MapAnchor.Bottom,
            transitions: [
                {
                    height: 32,
                    location: 'Pokémon League',
                    subarea: 'Lobby',
                    width: 32,
                    x: 48.53,
                    y: 23.46,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 60.86,
                    y: 83.28,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 70.84,
                    y: 59.63,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 223',
                    width: 511,
                    x: 50,
                    y: 100.98,
                },
            ],
            encountersKey: 'sinnoh-pokemon-league',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Volkner' },
                { method: EncounterMethod.OldRod, split: 'Volkner' },
                { method: EncounterMethod.GoodRod, split: 'Volkner' },
            ],
        },
        {
            name: 'Lobby',
            map: pokemonLeagueLobby,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'pkmn-trainer-barry-pokemon-league-lobby',
                    x: 52.66,
                    y: 29.7,
                },
            ],
            transitions: [
                {
                    direction: 'up',
                    height: 20,
                    location: "Aaron's Room",
                    width: 320,
                    x: 50,
                    y: -6.06,
                },
                {
                    height: 32,
                    location: 'Pokémon League',
                    subarea: 'Exterior',
                    width: 32,
                    x: 52.5,
                    y: 94.55,
                },
            ],
        },
    ],
};

export default POKEMON_LEAGUE;
