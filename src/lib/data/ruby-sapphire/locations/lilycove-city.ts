import {
    lilycoveCityBrendan,
    lilycoveCityMay,
} from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LILYCOVE_CITY: Location = {
    name: 'Lilycove City',
    map: { male: lilycoveCityMay, female: lilycoveCityBrendan },
    mapAnchor: MapAnchor.TopLeft,
    encountersKey: 'lilycove-city-area',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-may-lilycove',
            gender: 'male',
            x: 34.38,
            y: 18.36,
        },
        {
            battleKey: 'pkmn-trainer-brendan-lilycove',
            gender: 'female',
            x: 34.38,
            y: 18.36,
        },
    ],
    transitions: [
        {
            game: 'Sapphire',
            height: 32,
            location: 'Aqua Hideout',
            subarea: 'Entrance',
            width: 32,
            x: 88.13,
            y: 12.81,
        },
        {
            game: 'Ruby',
            height: 32,
            location: 'Magma Hideout',
            subarea: 'Entrance',
            width: 32,
            x: 88.13,
            y: 12.81,
        },
        {
            direction: 'right',
            height: 640,
            location: 'Route 124',
            width: 20,
            x: 100.78,
            y: 50,
        },
        {
            direction: 'left',
            height: 640,
            location: 'Route 121',
            width: 20,
            x: -0.78,
            y: 50,
        },
    ],
};

export default LILYCOVE_CITY;
