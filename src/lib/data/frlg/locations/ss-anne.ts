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
        },
        {
            name: '2F',
            map: ssAnne2f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'B1F',
            map: ssAnneB1f,
            mapAnchor: MapAnchor.Center,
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
        },
        {
            name: "Captain's Office",
            map: ssAnneCaptainsOffice,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default SS_ANNE;
