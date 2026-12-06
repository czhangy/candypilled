import {
    everGrandeCity,
    everGrandeCityLobby,
} from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const EVER_GRANDE_CITY: Location = {
    name: 'Ever Grande City',
    subareas: [
        {
            name: 'City',
            map: everGrandeCity,
            mapAnchor: MapAnchor.Bottom,
            encountersKey: 'ever-grande-city',
            methodSplits: [
                { method: EncounterMethod.OldRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Ever Grande City',
                    subarea: 'Lobby',
                    width: 32,
                    x: 46.25,
                    y: 6.88,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 46.25,
                    y: 34.14,
                },
                {
                    height: 32,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 46.25,
                    y: 51.64,
                },
                {
                    direction: 'left',
                    height: 1280,
                    location: 'Route 128',
                    width: 20,
                    x: -1.56,
                    y: 50,
                },
            ],
        },
        {
            name: 'Lobby',
            map: everGrandeCityLobby,
            mapAnchor: MapAnchor.Center,
            shops: [
                {
                    currency: 'money',
                    items: [
                        { cost: 1200, slug: 'ultra-ball' },
                        { cost: 1200, slug: 'hyper-potion' },
                        { cost: 2500, slug: 'max-potion' },
                        { cost: 3000, slug: 'full-restore' },
                        { cost: 600, slug: 'full-heal' },
                        { cost: 1500, slug: 'revive' },
                        { cost: 700, slug: 'max-repel' },
                    ],
                    name: 'Poké Mart',
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: "Sidney's Room",
                    width: 32,
                    x: 52.63,
                    y: 11.46,
                },
                {
                    height: 32,
                    location: 'Ever Grande City',
                    subarea: 'City',
                    width: 32,
                    x: 52.63,
                    y: 95.83,
                },
            ],
        },
    ],
};

export default EVER_GRANDE_CITY;
