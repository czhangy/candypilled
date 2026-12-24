import {
    ssAnne1f,
    ssAnne2f,
    ssAnneB1f,
    ssAnneCaptainsOffice,
    ssAnneDeck,
    ssAnneExterior,
    ssAnneKitchen,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SS_ANNE: Location = {
    name: 'S.S. Anne',
    subareas: [
        {
            name: 'Exterior',
            encountersKey: 'ss-anne-exterior',
            map: ssAnneExterior,
            mapAnchor: MapAnchor.Top,
        },
        {
            name: '1F',
            map: ssAnne1f,
            mapAnchor: MapAnchor.Top,
            battles: [
                { battleKey: 'gentleman-thomas', x: 85.0, y: 83.62 },
                { battleKey: 'gentleman-arthur', x: 48.33, y: 93.97 },
                { battleKey: 'lass-ann', x: 28.33, y: 83.62 },
                { battleKey: 'youngster-tyler', x: 11.67, y: 87.07 },
            ],
        },
        {
            name: '2F',
            map: ssAnne2f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'fisherman-dale', x: 33.33, y: 21.04 },
                { battleKey: 'gentleman-brooks', x: 21.21, y: 17.08 },
                { battleKey: 'lass-dawn', x: 51.52, y: 13.12 },
                { battleKey: 'gentleman-lamar', x: 42.42, y: 21.04 },
                { battleKey: 'rival-blue-ss-anne', x: 93.94, y: 57.67 },
            ],
        },
        {
            name: 'B1F',
            map: ssAnneB1f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'fisherman-barny', x: 22.92, y: 15.16 },
                { battleKey: 'sailor-phillip', x: 14.58, y: 15.16 },
                { battleKey: 'sailor-huey', x: 39.58, y: 34.84 },
                { battleKey: 'sailor-dylan', x: 68.75, y: 28.28 },
                { battleKey: 'sailor-duncan', x: 89.58, y: 21.72 },
                { battleKey: 'sailor-leonard', x: 85.42, y: 41.39 },
            ],
        },
        {
            name: 'Kitchen',
            map: ssAnneKitchen,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'Deck',
            map: ssAnneDeck,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'sailor-trevor', x: 52.08, y: 53.95 },
                { battleKey: 'sailor-edmond', x: 27.08, y: 48.68 },
            ],
        },
        {
            name: "Captain's Office",
            map: ssAnneCaptainsOffice,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default SS_ANNE;
