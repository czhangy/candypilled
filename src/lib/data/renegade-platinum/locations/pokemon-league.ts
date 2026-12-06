import {
    pokemonLeagueExterior,
    pokemonLeagueLobby,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POKEMON_LEAGUE: Location = {
    name: 'Pokémon League',
    subareas: [
        {
            name: 'Exterior',
            map: pokemonLeagueExterior,
            mapAnchor: MapAnchor.Bottom,
            encountersKey: 'pokemon-league',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Volkner' },
                { method: EncounterMethod.OldRod, split: 'Volkner' },
                { method: EncounterMethod.GoodRod, split: 'Volkner' },
                { method: EncounterMethod.SuperRod, split: 'Volkner' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Pokémon League',
                    subarea: 'Lobby',
                    width: 32,
                    x: 48.43,
                    y: 23.85,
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
                    x: 50.0,
                    y: 100.98,
                },
            ],
        },
        {
            name: 'Lobby',
            map: pokemonLeagueLobby,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'pkmn-trainer-barry-pokemon-league',
                    x: 53.01,
                    y: 31.64,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: "Aaron's Room",
                    width: 32,
                    x: 53.09,
                    y: 17.46,
                },
                {
                    height: 32,
                    location: 'Pokémon League',
                    subarea: 'Exterior',
                    width: 32,
                    x: 53.09,
                    y: 73.71,
                },
            ],
        },
    ],
};

export default POKEMON_LEAGUE;
