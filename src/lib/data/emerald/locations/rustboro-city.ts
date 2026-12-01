import { rustboroCityBrendan, rustboroCityMay } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const RUSTBORO_CITY: Location = {
    name: 'Rustboro City',
    map: { male: rustboroCityMay, female: rustboroCityBrendan },
    mapAnchor: MapAnchor.Bottom,
    encountersKey: 'rustboro-city',
    methodSplits: [
        { method: EncounterMethod.Trade, split: 'Roxanne' },
        { method: EncounterMethod.Gift, split: 'Norman' },
    ],
    battles: [
        {
            battleKey: 'pkmn-trainer-may-rustboro',
            gender: 'male',
            x: 41.25,
            y: 83.91,
        },
        {
            battleKey: 'pkmn-trainer-brendan-rustboro',
            gender: 'female',
            x: 41.25,
            y: 83.91,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 115',
            subarea: 'South',
            width: 640,
            x: 50,
            y: -1.04,
        },
        {
            direction: 'right',
            height: 960,
            location: 'Route 116',
            width: 20,
            x: 101.56,
            y: 50,
        },
        { height: 32, location: 'Rustboro Gym', width: 32, x: 68.75, y: 31.98 },
        {
            direction: 'down',
            height: 20,
            location: 'Route 104',
            subarea: 'North',
            width: 640,
            x: 50,
            y: 101.04,
        },
        ,
    ],
};

export default RUSTBORO_CITY;
