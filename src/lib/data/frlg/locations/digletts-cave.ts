import {
    diglettsCaveB1f,
    diglettsCaveNorthEntrance,
    diglettsCaveSouthEntrance,
} from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const DIGLETTS_CAVE: Location = {
    name: "Diglett's Cave",
    subareas: [
        {
            name: 'B1F',
            encountersKey: 'digletts-cave-b1f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Misty' }],
            map: diglettsCaveB1f,
            mapAnchor: MapAnchor.BottomRight,
            transitions: [
                {
                    height: 32,
                    location: "Diglett's Cave",
                    subarea: 'North Entrance',
                    width: 32,
                    x: 4.12,
                    y: 3.75,
                },
                {
                    height: 32,
                    location: "Diglett's Cave",
                    subarea: 'South Entrance',
                    width: 32,
                    x: 97.06,
                    y: 88.75,
                },
            ],
        },
        {
            name: 'North Entrance',
            map: diglettsCaveNorthEntrance,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: "Diglett's Cave",
                    subarea: 'B1F',
                    width: 32,
                    x: 65.0,
                    y: 56.25,
                },
                {
                    height: 32,
                    location: 'Route 2',
                    width: 32,
                    x: 45.0,
                    y: 89.06,
                },
            ],
        },
        {
            name: 'South Entrance',
            map: diglettsCaveSouthEntrance,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Route 11',
                    width: 32,
                    x: 45.0,
                    y: 89.06,
                },
                {
                    height: 32,
                    location: "Diglett's Cave",
                    subarea: 'B1F',
                    width: 32,
                    x: 65.0,
                    y: 56.25,
                },
            ],
        },
    ],
};

export default DIGLETTS_CAVE;
