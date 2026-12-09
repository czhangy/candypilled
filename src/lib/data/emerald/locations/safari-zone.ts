import {
    safariZoneNortheast,
    safariZoneNorthwest,
    safariZoneSoutheast,
    safariZoneSouthwest,
} from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SAFARI_ZONE: Location = {
    name: 'Safari Zone',
    subareas: [
        {
            name: 'Area 1',
            map: safariZoneSoutheast,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'hoenn-safari-zone-se',
            methodSplits: [{ method: EncounterMethod.Grass, split: 'Winona' }],
            transitions: [
                {
                    direction: 'left',
                    height: 640,
                    location: 'Safari Zone',
                    subarea: 'Area 2',
                    width: 20,
                    x: -1.56,
                    y: 50,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Safari Zone',
                    subarea: 'Area 4',
                    width: 640,
                    x: 50,
                    y: -1.56,
                },
                {
                    height: 32,
                    location: 'Route 121',
                    width: 32,
                    x: 81.25,
                    y: 83.75,
                },
            ],
        },
        {
            name: 'Area 2',
            map: safariZoneSouthwest,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'max-revive',
                    x: 1.25,
                    y: 93.75,
                },
            ],
            encountersKey: 'hoenn-safari-zone-sw',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Winona' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            transitions: [
                {
                    direction: 'right',
                    height: 640,
                    location: 'Safari Zone',
                    subarea: 'Area 1',
                    width: 20,
                    x: 101.56,
                    y: 50,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Safari Zone',
                    subarea: 'Area 3',
                    width: 640,
                    x: 50,
                    y: -1.56,
                },
            ],
        },
        {
            name: 'Area 3',
            map: safariZoneNorthwest,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'solar-beam',
                    x: 83.75,
                    y: 18.75,
                },
            ],
            encountersKey: 'hoenn-safari-zone-nwmach-bike-area',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Winona' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Safari Zone',
                    subarea: 'Area 2',
                    width: 640,
                    x: 50,
                    y: 101.56,
                },
            ],
        },
        {
            name: 'Area 4',
            map: safariZoneNortheast,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'calcium',
                    x: 18.75,
                    y: 16.25,
                },
            ],
            encountersKey: 'hoenn-safari-zone-neacro-bike-area',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Winona' },
                { method: EncounterMethod.RockSmash, split: 'Winona' },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Safari Zone',
                    subarea: 'Area 1',
                    width: 640,
                    x: 50,
                    y: 101.56,
                },
            ],
        },
    ],
};

export default SAFARI_ZONE;
